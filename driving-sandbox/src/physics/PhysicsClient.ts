import type { DriveInput } from './vehicleSim';
import type { VehicleTuning } from './vehicleTuning';
import { SNAPSHOT_STRIDE, type PhysicsCommand, type PhysicsEvent, type Vec3 } from './protocol';
import type { HeightfieldPayload } from '../terrain/TerrainChunkBuilder';

export interface VehicleSnapshot {
  id: number;
  lastInputSeq: number;
  position: Vec3;
  rotation: { x: number; y: number; z: number; w: number };
  velocity: Vec3;
  forwardSpeed: number;
  grounded: boolean;
  /** Floating-origin version this snapshot's positions are relative to. */
  originVersion: number;
  tick: number;
}

/** Main-thread handle to the physics worker. Speaks only `protocol.ts` messages. */
export class PhysicsClient {
  private readonly worker: Worker;
  private readonly readyPromise: Promise<void>;
  private latest = new Map<number, VehicleSnapshot>();
  private listeners = new Set<(snaps: VehicleSnapshot[]) => void>();
  private errorHandler: (msg: string) => void = (m) => console.error('[physics]', m);
  /** Number of worker snapshots received (used by the HUD and tests). */
  snapshotCount = 0;

  constructor() {
    this.worker = new Worker(new URL('./physics.worker.ts', import.meta.url), { type: 'module' });
    this.readyPromise = new Promise<void>((resolve, reject) => {
      const onMsg = (ev: MessageEvent<PhysicsEvent>) => {
        if (ev.data.type === 'ready') {
          this.worker.removeEventListener('message', onMsg);
          resolve();
        } else if (ev.data.type === 'error') {
          reject(new Error(ev.data.message));
        }
      };
      this.worker.addEventListener('message', onMsg);
    });
    this.worker.onmessage = (ev: MessageEvent<PhysicsEvent>) => this.onEvent(ev.data);
    this.worker.onerror = (ev) => this.errorHandler(ev.message);
  }

  ready(): Promise<void> {
    return this.readyPromise;
  }

  onError(fn: (msg: string) => void): void {
    this.errorHandler = fn;
  }

  /** Subscribe to snapshots (called once per physics step that advanced time). */
  subscribe(fn: (snaps: VehicleSnapshot[]) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  get(id: number): VehicleSnapshot | undefined {
    return this.latest.get(id);
  }

  send(cmd: PhysicsCommand, transfer: Transferable[] = []): void {
    this.worker.postMessage(cmd, transfer);
  }

  init(gravity = 9.81, fixedDt = 1 / 60): void {
    this.send({ type: 'init', gravity, fixedDt });
  }

  spawnVehicle(id: number, position: Vec3, yaw = 0, tuning?: Partial<VehicleTuning>): void {
    this.send({ type: 'spawn', id, position, yaw, tuning });
  }

  sendInput(id: number, seq: number, input: DriveInput): void {
    this.send({ type: 'input', id, seq, input });
  }

  /** Adds a heightfield. Takes ownership of `p.heights` (transferred, not copied). */
  addHeightfield(p: HeightfieldPayload): void {
    this.send(
      { type: 'addHeightfield', id: p.id, rows: p.rows, cols: p.cols, heights: p.heights, center: p.center, size: p.size },
      [p.heights.buffer],
    );
  }

  removeHeightfield(id: number): void {
    this.send({ type: 'removeHeightfield', id });
  }

  /** Forward a floating-origin shift. `delta` must equal the shift applied to the origin. */
  rebase(version: number, delta: Vec3): void {
    this.send({ type: 'rebase', version, delta });
  }

  terminate(): void {
    this.worker.terminate();
  }

  private onEvent(ev: PhysicsEvent): void {
    if (ev.type === 'error') {
      this.errorHandler(ev.message);
      return;
    }
    if (ev.type !== 'snapshot') return;
    this.snapshotCount++;
    const out: VehicleSnapshot[] = [];
    for (let o = 0; o < ev.data.length; o += SNAPSHOT_STRIDE) {
      const snap: VehicleSnapshot = {
        id: ev.data[o],
        lastInputSeq: ev.data[o + 1],
        position: { x: ev.data[o + 2], y: ev.data[o + 3], z: ev.data[o + 4] },
        rotation: { x: ev.data[o + 5], y: ev.data[o + 6], z: ev.data[o + 7], w: ev.data[o + 8] },
        velocity: { x: ev.data[o + 9], y: ev.data[o + 10], z: ev.data[o + 11] },
        forwardSpeed: ev.data[o + 12],
        grounded: ev.data[o + 13] === 1,
        originVersion: ev.originVersion,
        tick: ev.tick,
      };
      this.latest.set(snap.id, snap);
      out.push(snap);
    }
    for (const fn of this.listeners) fn(out);
  }
}
