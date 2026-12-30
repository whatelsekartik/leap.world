/// <reference lib="webworker" />
import RAPIER from '@dimforge/rapier3d-compat';
import { VehicleSim, stepWorld, type DriveInput } from './vehicleSim';
import { DEFAULT_TUNING, type VehicleTuning } from './vehicleTuning';
import { SNAPSHOT_STRIDE, type PhysicsCommand, type PhysicsEvent } from './protocol';

/**
 * Physics Web Worker. Owns the Rapier world and runs a fixed-timestep loop
 * (accumulator, fixed dt) independent of render frame rate. Emits a snapshot of
 * every vehicle after each step as a transferable Float64Array.
 */
const ctx = self as unknown as DedicatedWorkerGlobalScope;

let world: RAPIER.World | null = null;
let fixedDt = 1 / 60;
let originVersion = 0;
let tick = 0;
let accumulator = 0;
let lastTime = 0;
let loopHandle: ReturnType<typeof setInterval> | null = null;
const vehicles = new Map<number, { sim: VehicleSim; seq: number; input: DriveInput }>();
const heightfields = new Map<number, RAPIER.RigidBody>();

const post = (event: PhysicsEvent, transfer: Transferable[] = []) => ctx.postMessage(event, transfer);

function ensure(): RAPIER.World {
  if (!world) throw new Error('physics not initialised');
  return world;
}

function handle(cmd: PhysicsCommand): void {
  switch (cmd.type) {
    case 'init': {
      world = new RAPIER.World({ x: 0, y: -cmd.gravity, z: 0 });
      fixedDt = cmd.fixedDt;
      return;
    }
    case 'addFlatGround': {
      const w = ensure();
      const body = w.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(0, cmd.y - 0.5, 0));
      w.createCollider(RAPIER.ColliderDesc.cuboid(cmd.halfSize, 0.5, cmd.halfSize), body);
      heightfields.set(cmd.id, body);
      w.step();
      return;
    }
    case 'addHeightfield': {
      const w = ensure();
      // Input heights are row-major (row = z, col = x) with `rows` x `cols` samples.
      // Rapier wants column-major samples and the *cell* count (samples - 1).
      const rows = cmd.rows;
      const cols = cmd.cols;
      const colMajor = new Float32Array(rows * cols);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) colMajor[c * rows + r] = cmd.heights[r * cols + c];
      }
      // The heightfield is centred on the body's translation.
      const body = w.createRigidBody(
        RAPIER.RigidBodyDesc.fixed().setTranslation(cmd.center.x, cmd.center.y, cmd.center.z),
      );
      w.createCollider(
        RAPIER.ColliderDesc.heightfield(rows - 1, cols - 1, colMajor, { x: cmd.size.x, y: 1, z: cmd.size.z }),
        body,
      );
      heightfields.set(cmd.id, body);
      w.step();
      return;
    }
    case 'removeHeightfield': {
      const w = ensure();
      const body = heightfields.get(cmd.id);
      if (body) w.removeRigidBody(body);
      heightfields.delete(cmd.id);
      return;
    }
    case 'spawn': {
      const w = ensure();
      const sim = new VehicleSim(RAPIER, w, cmd.position, { ...DEFAULT_TUNING, ...cmd.tuning } as VehicleTuning);
      sim.teleport(cmd.position, cmd.yaw);
      vehicles.set(cmd.id, { sim, seq: 0, input: { throttle: 0, brake: 0, steer: 0, handbrake: false } });
      return;
    }
    case 'despawn': {
      const v = vehicles.get(cmd.id);
      if (v) v.sim.dispose();
      vehicles.delete(cmd.id);
      return;
    }
    case 'input': {
      const v = vehicles.get(cmd.id);
      if (!v || cmd.seq <= v.seq) return; // drop stale/duplicate inputs
      v.seq = cmd.seq;
      v.input = cmd.input;
      return;
    }
    case 'teleport': {
      const v = vehicles.get(cmd.id);
      if (v) v.sim.teleport(cmd.position, cmd.yaw);
      return;
    }
    case 'rebase': {
      // Every body moves by the same delta so relative geometry is preserved.
      const w = ensure();
      const d = cmd.delta;
      w.forEachRigidBody((body) => {
        const p = body.translation();
        body.setTranslation({ x: p.x - d.x, y: p.y - d.y, z: p.z - d.z }, false);
      });
      originVersion = cmd.version;
      return;
    }
  }
}

function stepOnce(): void {
  const w = ensure();
  for (const v of vehicles.values()) {
    v.sim.applyInput(v.input);
    v.sim.updateController(fixedDt);
  }
  stepWorld(w, fixedDt);
  tick++;
}

function publish(): void {
  const ids = [...vehicles.keys()];
  const data = new Float64Array(ids.length * SNAPSHOT_STRIDE);
  ids.forEach((id, i) => {
    const v = vehicles.get(id)!;
    const s = v.sim.state();
    const o = i * SNAPSHOT_STRIDE;
    data[o] = id;
    data[o + 1] = v.seq;
    data[o + 2] = s.position.x;
    data[o + 3] = s.position.y;
    data[o + 4] = s.position.z;
    data[o + 5] = s.rotation.x;
    data[o + 6] = s.rotation.y;
    data[o + 7] = s.rotation.z;
    data[o + 8] = s.rotation.w;
    data[o + 9] = s.velocity.x;
    data[o + 10] = s.velocity.y;
    data[o + 11] = s.velocity.z;
    data[o + 12] = s.forwardSpeed;
    data[o + 13] = s.grounded ? 1 : 0;
  });
  post({ type: 'snapshot', originVersion, tick, stride: SNAPSHOT_STRIDE, data }, [data.buffer]);
}

function startLoop(): void {
  if (loopHandle) return;
  lastTime = performance.now();
  loopHandle = setInterval(() => {
    const now = performance.now();
    // Clamp so a background tab does not trigger a spiral of catch-up steps.
    accumulator = Math.min(accumulator + (now - lastTime) / 1000, 0.1);
    lastTime = now;
    let stepped = false;
    while (accumulator >= fixedDt) {
      stepOnce();
      accumulator -= fixedDt;
      stepped = true;
    }
    if (stepped) publish();
  }, 4);
}

ctx.onmessage = (ev: MessageEvent<PhysicsCommand>) => {
  try {
    handle(ev.data);
    if (ev.data.type === 'init') startLoop();
  } catch (err) {
    post({ type: 'error', message: err instanceof Error ? `${err.message}\n${err.stack ?? ''}` : String(err) });
  }
};

async function boot(): Promise<void> {
  await RAPIER.init();
  post({ type: 'ready' });
}

void boot().catch((err) => post({ type: 'error', message: `rapier init failed: ${String(err)}` }));

