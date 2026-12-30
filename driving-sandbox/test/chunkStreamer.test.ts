import RAPIER from '@dimforge/rapier3d-compat';
import { beforeAll, describe, expect, it } from 'vitest';
import { FloatingOrigin } from '../src/core/floatingOrigin';
import type { Vec3 } from '../src/core/vec';
import { ChunkStreamer, type ChunkRenderer, type HeightfieldPort } from '../src/terrain/ChunkStreamer';
import { chunkKey, type ChunkData, type HeightfieldPayload } from '../src/terrain/TerrainChunkBuilder';
import { SyntheticTileSource, type TileSource } from '../src/terrain/tileSource';
import { heightAtChunkLocal } from '../src/terrain/grid';
import { lonLatToMerc, mercToTileFloat, mercToWorld, tileBounds, tileSizeMeters, worldToMerc } from '../src/terrain/webMercator';
import { rowMajorToColumnMajor } from '../src/physics/heightfield';
import { VehicleSim } from '../src/physics/vehicleSim';

const Z = 17; // ~306 m chunks: small enough that a drive crosses several in a few seconds
const N = 33;
const PX = 64;
const DT = 1 / 60;

beforeAll(async () => {
  await RAPIER.init();
});

/** In-process physics with the same heightfield layout the worker uses. */
class LocalPhysics implements HeightfieldPort {
  readonly world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
  private readonly bodies = new Map<number, RAPIER.RigidBody>();

  addHeightfield(p: HeightfieldPayload): void {
    const body = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.fixed().setTranslation(p.center.x, p.center.y, p.center.z),
    );
    this.world.createCollider(
      RAPIER.ColliderDesc.heightfield(p.rows - 1, p.cols - 1, rowMajorToColumnMajor(p.rows, p.cols, p.heights), {
        x: p.size.x,
        y: 1,
        z: p.size.z,
      }),
      body,
    );
    this.bodies.set(p.id, body);
  }

  removeHeightfield(id: number): void {
    const body = this.bodies.get(id);
    if (body) this.world.removeRigidBody(body);
    this.bodies.delete(id);
  }

  rebase(_version: number, delta: Vec3): void {
    // Same as the worker: every body moves, including the car chassis.
    this.world.forEachRigidBody((b) => {
      const t = b.translation();
      b.setTranslation({ x: t.x - delta.x, y: t.y - delta.y, z: t.z - delta.z }, false);
    });
  }

  heightfieldCount(): number {
    return this.bodies.size;
  }
}

class MockRenderer implements ChunkRenderer {
  readonly chunks = new Map<string, Vec3>();
  add(chunk: ChunkData, local: Vec3): void {
    this.chunks.set(chunk.key, { ...local });
  }
  move(key: string, local: Vec3): void {
    this.chunks.set(key, { ...local });
  }
  remove(key: string): void {
    this.chunks.delete(key);
  }
}

/** Fails the first request for one tile, to exercise retry. */
class FlakySource implements TileSource {
  readonly encoding = 'terrarium' as const;
  private failed = false;
  constructor(
    private readonly inner: TileSource,
    private readonly failX: number,
    private readonly failY: number,
  ) {}
  async fetchTile(z: number, x: number, y: number): Promise<ArrayBuffer> {
    if (!this.failed && x === this.failX && y === this.failY) {
      this.failed = true;
      throw new Error('simulated 503');
    }
    return this.inner.fetchTile(z, x, y);
  }
}

function tileCentreWorld(x: number, y: number): Vec3 {
  const b = tileBounds(Z, x, y);
  return mercToWorld({ x: (b.minX + b.maxX) / 2, y: (b.minY + b.maxY) / 2 }, 0);
}

function tileOf(p: Vec3): { x: number; y: number } {
  const f = mercToTileFloat(Z, worldToMerc(p));
  return { x: Math.floor(f.x), y: Math.floor(f.y) };
}

const startTile = tileOf(mercToWorld(lonLatToMerc(73.8567, 18.5204)));

function setup(opts: { loadRadius?: number; hysteresis?: number; threshold?: number; source?: TileSource; origin?: Vec3 }) {
  const origin = new FloatingOrigin(opts.threshold ?? 1e9);
  const start = opts.origin ?? tileCentreWorld(startTile.x, startTile.y);
  origin.shiftBy({ x: start.x, y: 0, z: start.z });
  const physics = new LocalPhysics();
  const renderer = new MockRenderer();
  const streamer = new ChunkStreamer(origin, opts.source ?? new SyntheticTileSource(PX), physics, renderer, {
    z: Z,
    vertices: N,
    encoding: 'terrarium',
    loadRadius: opts.loadRadius ?? 2,
    hysteresis: opts.hysteresis ?? 1,
    lookaheadSeconds: 4,
    tileCacheSize: 256,
    retryMs: 0,
  });
  return { origin, physics, renderer, streamer, start };
}

describe('ChunkStreamer: active ring and diffs', () => {
  it('loads the full active ring, and physics and the renderer match it', async () => {
    const { streamer, physics, renderer, start } = setup({});
    streamer.update(start);
    await streamer.flush();
    const expected = (2 * 2 + 1) ** 2;
    expect(streamer.loadedCount()).toBe(expected);
    expect(physics.heightfieldCount()).toBe(expected);
    expect(renderer.chunks.size).toBe(expected);
    expect(streamer.lastError).toBeNull();
  });

  it('loads ahead of a moving car and not behind it', async () => {
    const { streamer, start } = setup({});
    streamer.update(start, { x: 16, y: 0, z: 0 }); // heading east (+x)
    await streamer.flush();
    const ahead = chunkKey(Z, startTile.x + 3, startTile.y); // radius + 1 in the direction of travel
    const behind = chunkKey(Z, startTile.x - 3, startTile.y);
    expect(streamer.isLoaded(ahead)).toBe(true);
    expect(streamer.isLoaded(behind)).toBe(false);
    expect(streamer.isLoaded(chunkKey(Z, startTile.x - 2, startTile.y))).toBe(true); // still in the ring
  });

  it('keeps chunks inside the hysteresis band and evicts them beyond it (heightfields removed too)', async () => {
    const { streamer, physics, renderer, start } = setup({});
    streamer.update(start);
    await streamer.flush();
    const farWest = chunkKey(Z, startTile.x - 2, startTile.y);

    // One tile east: the far-west chunk is now radius + 1, still inside the hysteresis band.
    streamer.update(tileCentreWorld(startTile.x + 1, startTile.y));
    await streamer.flush();
    expect(streamer.isLoaded(farWest)).toBe(true);

    // Four tiles east: far-west is now radius + 4, so it has to go.
    const r = streamer.update(tileCentreWorld(startTile.x + 4, startTile.y));
    await streamer.flush();
    expect(streamer.isLoaded(farWest)).toBe(false);
    expect(r.unloaded).toContain(farWest);
    expect(physics.heightfieldCount()).toBe(streamer.loadedCount());
    expect(renderer.chunks.size).toBe(streamer.loadedCount());
  });

  it('drops a build whose chunk left the keep set while it was in flight', async () => {
    const { streamer, physics, start } = setup({});
    streamer.update(start); // builds start, not yet committed
    streamer.update(tileCentreWorld(startTile.x + 50, startTile.y)); // far away: old keys leave keep
    await streamer.flush();
    for (const key of streamer.loadedKeys()) {
      const x = Number(key.split('/')[1]);
      expect(Math.abs(x - (startTile.x + 50))).toBeLessThanOrEqual(3);
    }
    expect(physics.heightfieldCount()).toBe(streamer.loadedCount());
  });

  it('retries a chunk whose tile fetch failed, and then loads it', async () => {
    const flaky = new FlakySource(new SyntheticTileSource(PX), startTile.x + 1, startTile.y);
    const { streamer, start } = setup({ source: flaky });
    streamer.update(start);
    await streamer.flush();
    expect(streamer.lastError).toMatch(/503/);
    expect(streamer.loadedCount()).toBeLessThan((2 * 2 + 1) ** 2);
    streamer.update(start);
    await streamer.flush();
    expect(streamer.loadedCount()).toBe((2 * 2 + 1) ** 2);
  });
});

describe('ChunkStreamer: seams', () => {
  it('shared edge vertices between neighbouring chunks have identical elevations', async () => {
    const { streamer, start } = setup({});
    streamer.update(start);
    await streamer.flush();
    let pairs = 0;
    let worst = 0;
    for (const key of streamer.loadedKeys()) {
      const a = streamer.chunkAt(key)!;
      const east = streamer.chunkAt(chunkKey(Z, a.x + 1, a.y));
      const south = streamer.chunkAt(chunkKey(Z, a.x, a.y + 1));
      if (east) {
        pairs++;
        for (let r = 0; r < N; r++) worst = Math.max(worst, Math.abs(a.heights[r * N + N - 1] - east.heights[r * N]));
      }
      if (south) {
        pairs++;
        for (let c = 0; c < N; c++) worst = Math.max(worst, Math.abs(a.heights[(N - 1) * N + c] - south.heights[c]));
      }
    }
    expect(pairs).toBeGreaterThan(0);
    expect(worst).toBeLessThan(1e-4);
  });
});

describe('ChunkStreamer: driving across seams and through a rebase', () => {
  it('drives across chunk seams and a floating-origin rebase without falling through', async () => {
    const s = tileSizeMeters(Z);
    const c0 = tileCentreWorld(startTile.x, startTile.y);
    const start: Vec3 = { x: c0.x, y: 0, z: c0.z + 0.4 * s }; // south part of the start tile
    const { origin, physics, streamer, renderer } = setup({ loadRadius: 1, hysteresis: 1, threshold: 50, origin: start });
    streamer.update(start);
    await streamer.flush();

    const startGround = heightAtChunkLocal(
      streamer.chunkAt(chunkKey(Z, startTile.x, startTile.y))!,
      start.x - c0.x,
      start.z - c0.z,
    );
    const car = new VehicleSim(RAPIER, physics.world, origin.toLocal({ x: start.x, y: startGround + 2, z: start.z }));

    let crossings = 0;
    let lastTileY = startTile.y;
    let worstSink = 0;
    let grounded = 0;
    let samples = 0;
    let rebases = 0;
    let rebaseErr = 0;
    let reachedFar = false;

    for (let step = 0; step < 4000; step++) {
      car.applyInput({ throttle: 1, brake: 0, steer: 0, handbrake: false });
      car.step(DT);
      const st = car.state();
      streamer.update(origin.toWorld(st.position), st.velocity);
      if (step % 20 === 0) await streamer.flush(); // simulate loads finishing between frames

      const shift = origin.maybeRebase(st.position);
      if (shift) {
        const before = car.state().position;
        streamer.applyOriginShift(shift);
        const after = car.state().position;
        rebases++;
        rebaseErr = Math.max(
          rebaseErr,
          Math.abs(after.x - (before.x - shift.delta.x)),
          Math.abs(after.y - (before.y - shift.delta.y)),
          Math.abs(after.z - (before.z - shift.delta.z)),
        );
      }

      const cur = car.state();
      const w = origin.toWorld(cur.position);
      const t = tileOf(w);
      if (t.y !== lastTileY) {
        crossings++;
        lastTileY = t.y;
      }
      const chunk = streamer.chunkAt(chunkKey(Z, t.x, t.y));
      if (!chunk) throw new Error(`car is over an unloaded chunk at step ${step}`);
      const groundLocal = heightAtChunkLocal(chunk, w.x - chunk.centerWorld.x, w.z - chunk.centerWorld.z) - origin.origin.y;
      if (step > 200) {
        samples++;
        if (cur.grounded) grounded++;
        worstSink = Math.min(worstSink, cur.position.y - groundLocal);
      }
      if (t.y >= startTile.y + 2) {
        reachedFar = true;
        break;
      }
    }

    expect(reachedFar).toBe(true);
    expect(crossings).toBeGreaterThanOrEqual(2);
    expect(rebases).toBeGreaterThanOrEqual(1);
    expect(rebaseErr).toBeLessThan(1e-3); // physics moved by exactly the origin delta
    expect(worstSink).toBeGreaterThan(-0.3); // never sank through a seam
    expect(grounded / samples).toBeGreaterThan(0.9);

    // After the rebases, every mesh still sits at its chunk's physics-local centre.
    for (const key of streamer.loadedKeys()) {
      const local = origin.toLocal(streamer.chunkAt(key)!.centerWorld);
      const drawn = renderer.chunks.get(key)!;
      expect(Math.abs(drawn.x - local.x) + Math.abs(drawn.y - local.y) + Math.abs(drawn.z - local.z)).toBeLessThan(1e-6);
    }
  });
});
