import { beforeAll, describe, expect, it } from 'vitest';
import type { PhysicsCommand, PhysicsEvent } from '../src/physics/protocol';
import { SNAPSHOT_STRIDE } from '../src/physics/protocol';

/**
 * Runs the real physics.worker.ts module with a fake DedicatedWorkerGlobalScope,
 * so the message contract is exercised end to end (no browser needed).
 */
const events: PhysicsEvent[] = [];
// A real worker has self === globalThis. A bare stand-in object breaks Rapier's WASM setup,
// so mirror the real global instead of faking a separate `self`.
const g = globalThis as unknown as {
  self: unknown;
  postMessage: (ev: PhysicsEvent) => void;
  onmessage: ((ev: MessageEvent<PhysicsCommand>) => void) | null;
};
g.self = globalThis;
g.postMessage = (ev: PhysicsEvent) => events.push(ev);
const send = (cmd: PhysicsCommand) => g.onmessage!({ data: cmd } as MessageEvent<PhysicsCommand>);

async function waitFor<T>(pred: () => T | undefined, timeoutMs = 4000): Promise<T> {
  const t0 = Date.now();
  for (;;) {
    const v = pred();
    if (v !== undefined) return v;
    if (Date.now() - t0 > timeoutMs) throw new Error('timed out waiting for worker event');
    await new Promise((r) => setTimeout(r, 10));
  }
}

const lastSnap = (carId: number, minVersion = 0) =>
  [...events].reverse().find((e): e is Extract<PhysicsEvent, { type: 'snapshot' }> => {
    if (e.type !== 'snapshot' || e.originVersion < minVersion) return false;
    for (let o = 0; o < e.data.length; o += SNAPSHOT_STRIDE) if (e.data[o] === carId) return true;
    return false;
  });

function row(e: Extract<PhysicsEvent, { type: 'snapshot' }>, carId: number) {
  for (let o = 0; o < e.data.length; o += SNAPSHOT_STRIDE) {
    if (e.data[o] === carId) {
      return { seq: e.data[o + 1], x: e.data[o + 2], y: e.data[o + 3], z: e.data[o + 4], speed: e.data[o + 12], grounded: e.data[o + 13] === 1 };
    }
  }
  throw new Error('car not in snapshot');
}

beforeAll(async () => {
  await import('../src/physics/physics.worker');
  await waitFor(() => events.find((e) => e.type === 'ready'));
});

describe('physics worker message contract', () => {
  it('reports ready after Rapier WASM init', () => {
    expect(events.some((e) => e.type === 'ready')).toBe(true);
  });

  it('builds a heightfield, spawns a car, and streams snapshots', async () => {
    send({ type: 'init', gravity: 9.81, fixedDt: 1 / 60 });
    const n = 33;
    const heights = new Float32Array(n * n); // flat plateau at 0
    send({ type: 'addHeightfield', id: 1, rows: n, cols: n, heights, center: { x: 0, y: 0, z: 0 }, size: { x: 128, z: 128 } });
    send({ type: 'spawn', id: 7, position: { x: 0, y: 2, z: 0 }, yaw: 0 });
    await new Promise((r) => setTimeout(r, 1500)); // let the car drop onto its suspension
    const s = await waitFor(() => lastSnap(7));
    expect(s.originVersion).toBe(0);
    expect(s.data.length % SNAPSHOT_STRIDE).toBe(0);
    const r = row(s, 7);
    expect(r.y).toBeGreaterThan(0.2);
    expect(r.y).toBeLessThan(1.2);
    expect(r.grounded).toBe(true);
  });

  it('drives on input (drops stale seq) and reports forward speed', async () => {
    send({ type: 'input', id: 7, seq: 5, input: { throttle: 1, brake: 0, steer: 0, handbrake: false } });
    send({ type: 'input', id: 7, seq: 3, input: { throttle: 0, brake: 1, steer: 0, handbrake: false } }); // stale, ignored
    await new Promise((r) => setTimeout(r, 2500));
    const r = row(lastSnap(7)!, 7);
    expect(r.seq).toBe(5);
    // Full throttle from rest gives roughly 1.6 m/s^2 initially (about 16 m/s at 10 s in the
    // headless drive check), so 2.5 s should be well above 2 m/s and well below 10.
    expect(r.speed).toBeGreaterThan(2);
    expect(r.speed).toBeLessThan(10);
  });

  it('applies a floating-origin rebase to every body and bumps the version', async () => {
    send({ type: 'input', id: 7, seq: 6, input: { throttle: 0, brake: 0, steer: 0, handbrake: false } });
    const before = row(await waitFor(() => lastSnap(7)), 7);
    const delta = { x: 100, y: 0, z: -60 };
    send({ type: 'rebase', version: 1, delta });
    const after = row(await waitFor(() => lastSnap(7, 1)), 7);
    // Coasting for a few ticks moves the car slightly, so allow the speed * elapsed margin.
    expect(Math.abs(after.x - (before.x - delta.x))).toBeLessThan(10);
    expect(Math.abs(after.z - (before.z - delta.z))).toBeLessThan(10);
    expect(Math.abs(after.y - before.y)).toBeLessThan(0.5);
  });

  it('never posted an error event', () => {
    expect(events.filter((e) => e.type === 'error')).toEqual([]);
  });
});
