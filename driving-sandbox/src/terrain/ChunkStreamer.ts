import type { Vec3 } from '../core/vec';
import { FloatingOrigin, type OriginShift } from '../core/floatingOrigin';
import type { TerrainEncoding } from './decode';
import type { TileSource } from './tileSource';
import type { TileHeights } from './grid';
import {
  buildChunkData,
  chunkKey,
  neighbourhoodCoords,
  tileFromRgba,
  toHeightfieldPayload,
  type ChunkData,
  type HeightfieldPayload,
} from './TerrainChunkBuilder';
import { mercToTileFloat, tileSizeMeters, worldToMerc, wrapTileX } from './webMercator';

/** Physics side of the streamer. PhysicsClient satisfies this structurally. */
export interface HeightfieldPort {
  addHeightfield(payload: HeightfieldPayload): void;
  removeHeightfield(id: number): void;
  rebase(version: number, delta: Vec3): void;
}

/** Render side of the streamer. Positions are physics-local, so the renderer never sees world coordinates. */
export interface ChunkRenderer {
  add(chunk: ChunkData, localCenter: Vec3): void;
  move(key: string, localCenter: Vec3): void;
  remove(key: string): void;
}

export interface StreamerOptions {
  /** Zoom of the chunk grid. Chunks are Web Mercator tiles at this zoom. */
  z: number;
  /** Vertices per chunk side. */
  vertices: number;
  encoding: TerrainEncoding;
  /** Chunks within this Chebyshev distance of the player load. */
  loadRadius: number;
  /** Extra rings kept after they leave the load radius, so borders don't thrash. */
  hysteresis: number;
  /** How far ahead along the velocity to extend the ring. */
  lookaheadSeconds: number;
  /** Decoded tiles kept in memory (LRU). */
  tileCacheSize: number;
  /** After a failed build, wait this long before retrying the chunk. */
  retryMs: number;
}

export interface UpdateResult {
  started: string[];
  unloaded: string[];
}

const ZERO: Vec3 = { x: 0, y: 0, z: 0 };

interface LoadedChunk {
  id: number;
  chunk: ChunkData;
}

/**
 * Streams terrain chunks around the player. Each update computes the wanted ring
 * (plus hysteresis and a lookahead bias), starts builds for missing chunks, and
 * unloads chunks that left the keep set. Builds are async; a build whose chunk has
 * left the keep set is dropped without touching physics.
 */
export class ChunkStreamer {
  private readonly loaded = new Map<string, LoadedChunk>();
  private readonly pending = new Map<string, symbol>();
  private readonly inFlight = new Set<Promise<void>>();
  private readonly failedAt = new Map<string, number>();
  private readonly tiles = new Map<string, Promise<TileHeights>>();
  private keep = new Set<string>();
  private nextId = 1;
  /** Most recent build error, for the HUD and tests. */
  lastError: string | null = null;

  constructor(
    private readonly origin: FloatingOrigin,
    private readonly source: TileSource,
    private readonly physics: HeightfieldPort,
    private readonly renderer: ChunkRenderer,
    private readonly opts: StreamerOptions,
  ) {
    if (opts.loadRadius < 0 || opts.hysteresis < 0) throw new Error('radius and hysteresis must be >= 0');
  }

  /** Call once per tick with the player's world position and world velocity. */
  update(playerWorld: Vec3, velocityWorld: Vec3 = ZERO): UpdateResult {
    const { z, loadRadius: R, hysteresis: H } = this.opts;
    const n = 2 ** z;
    const tf = mercToTileFloat(z, worldToMerc(playerWorld));
    const cx = Math.floor(tf.x);
    const cy = Math.min(Math.max(Math.floor(tf.y), 0), n - 1);

    // Lookahead: extend the ring by up to 2 tiles in the direction of travel.
    const speed = Math.hypot(velocityWorld.x, velocityWorld.z);
    const moving = speed > 1;
    const extra = moving ? Math.min(2, Math.ceil((speed * this.opts.lookaheadSeconds) / tileSizeMeters(z))) : 0;
    // Tile space: x grows east (+x); y grows south, which is +z in world space.
    const ux = moving ? velocityWorld.x / speed : 0;
    const uy = moving ? velocityWorld.z / speed : 0;

    const desired = new Map<string, { x: number; y: number }>();
    const keep = new Set<string>();
    const reach = R + Math.max(H, extra);
    for (let dy = -reach; dy <= reach; dy++) {
      const ty = cy + dy;
      if (ty < 0 || ty >= n) continue;
      for (let dx = -reach; dx <= reach; dx++) {
        const cheb = Math.max(Math.abs(dx), Math.abs(dy));
        const forward = extra > 0 && cheb > R && cheb <= R + extra && (dx * ux + dy * uy) / cheb > 0.5;
        const want = cheb <= R || forward;
        const keepIt = cheb <= R + H || forward;
        if (!want && !keepIt) continue;
        const tx = wrapTileX(cx + dx, z);
        const key = chunkKey(z, tx, ty);
        if (want) desired.set(key, { x: tx, y: ty });
        keep.add(key);
      }
    }
    this.keep = keep;

    const unloaded: string[] = [];
    for (const [key, entry] of this.loaded) {
      if (keep.has(key)) continue;
      this.physics.removeHeightfield(entry.id);
      this.renderer.remove(key);
      this.loaded.delete(key);
      unloaded.push(key);
    }
    for (const key of [...this.pending.keys()]) {
      if (!keep.has(key)) this.pending.delete(key); // in-flight build is ignored when it lands
    }

    const started: string[] = [];
    const now = Date.now();
    for (const [key, c] of desired) {
      if (this.loaded.has(key) || this.pending.has(key)) continue;
      const failed = this.failedAt.get(key);
      if (failed !== undefined && now - failed < this.opts.retryMs) continue;
      this.startLoad(key, c.x, c.y);
      started.push(key);
    }
    return { started, unloaded };
  }

  /**
   * Call right after FloatingOrigin.maybeRebase returned a shift (the origin has
   * already moved). Forwards the shift to physics and repositions loaded meshes.
   */
  applyOriginShift(shift: OriginShift): void {
    this.physics.rebase(shift.version, shift.delta);
    for (const [key, entry] of this.loaded) {
      this.renderer.move(key, this.origin.toLocal(entry.chunk.centerWorld));
    }
  }

  /** Resolves when no builds are in flight. Used by tests and the initial load. */
  async flush(): Promise<void> {
    while (this.inFlight.size > 0) await Promise.allSettled([...this.inFlight]);
  }

  /** Remove everything from physics and the renderer. */
  dispose(): void {
    for (const [key, entry] of this.loaded) {
      this.physics.removeHeightfield(entry.id);
      this.renderer.remove(key);
    }
    this.loaded.clear();
    this.pending.clear();
    this.tiles.clear();
  }

  isLoaded(key: string): boolean {
    return this.loaded.has(key);
  }

  chunkAt(key: string): ChunkData | undefined {
    return this.loaded.get(key)?.chunk;
  }

  loadedKeys(): string[] {
    return [...this.loaded.keys()];
  }

  loadedCount(): number {
    return this.loaded.size;
  }

  pendingCount(): number {
    return this.pending.size;
  }

  private startLoad(key: string, x: number, y: number): void {
    const token = Symbol(key);
    this.pending.set(key, token);
    const job: Promise<void> = this.buildChunk(x, y)
      .then((chunk) => this.commit(key, token, chunk))
      .catch((err: unknown) => this.fail(key, token, err))
      .finally(() => this.inFlight.delete(job));
    this.inFlight.add(job);
  }

  private commit(key: string, token: symbol, chunk: ChunkData): void {
    if (this.pending.get(key) !== token) return; // superseded or cancelled
    this.pending.delete(key);
    if (!this.keep.has(key)) return; // left the active set while building
    const local = this.origin.toLocal(chunk.centerWorld);
    const id = this.nextId++;
    this.physics.addHeightfield(toHeightfieldPayload(chunk, id, local));
    this.renderer.add(chunk, local);
    this.loaded.set(key, { id, chunk });
    this.failedAt.delete(key);
  }

  private fail(key: string, token: symbol, err: unknown): void {
    if (this.pending.get(key) === token) this.pending.delete(key);
    this.failedAt.set(key, Date.now());
    this.lastError = err instanceof Error ? err.message : String(err);
  }

  private async buildChunk(x: number, y: number): Promise<ChunkData> {
    const { z, vertices } = this.opts;
    const coords = neighbourhoodCoords(z, x, y);
    const tiles = await Promise.all(coords.map((c) => this.getTile(c.x, c.y)));
    return buildChunkData(z, x, y, tiles, vertices);
  }

  /** Shared tile cache. Neighbouring chunks reuse each other's tiles, and LRU bounds memory. */
  private getTile(x: number, y: number): Promise<TileHeights> {
    const { z, encoding, tileCacheSize } = this.opts;
    const key = chunkKey(z, x, y);
    const hit = this.tiles.get(key);
    if (hit) {
      this.tiles.delete(key);
      this.tiles.set(key, hit); // refresh LRU order
      return hit;
    }
    const p = this.source.fetchTile(z, x, y).then((buf) => tileFromRgba(buf, encoding));
    this.tiles.set(key, p);
    p.catch(() => {
      if (this.tiles.get(key) === p) this.tiles.delete(key); // allow a retry
    });
    while (this.tiles.size > tileCacheSize) {
      const oldest = this.tiles.keys().next();
      if (oldest.done) break;
      this.tiles.delete(oldest.value);
    }
    return p;
  }
}

