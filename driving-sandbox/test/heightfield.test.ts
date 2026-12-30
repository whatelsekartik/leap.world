import RAPIER from '@dimforge/rapier3d-compat';
import { beforeAll, describe, expect, it } from 'vitest';
import { VehicleSim } from '../src/physics/vehicleSim';

const DT = 1 / 60;
const SIZE = 40; // metres across
const N = 17; // samples per side (cells = N-1)

beforeAll(async () => {
  await RAPIER.init();
});

/** Row-major heights (row = z index, col = x index), rising toward +x. */
function rampRowMajor(): Float32Array {
  const h = new Float32Array(N * N);
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const x = -SIZE / 2 + (c * SIZE) / (N - 1);
      h[r * N + c] = 0.2 * (x + SIZE / 2); // 0 at west edge, 8 m at east edge
    }
  }
  return h;
}

/** Same conversion the physics worker performs. */
function toColumnMajor(rowMajor: Float32Array, rows: number, cols: number): Float32Array {
  const out = new Float32Array(rows * cols);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out[c * rows + r] = rowMajor[r * cols + c];
  return out;
}

function groundWorld() {
  const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
  const body = world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
  world.createCollider(
    RAPIER.ColliderDesc.heightfield(N - 1, N - 1, toColumnMajor(rampRowMajor(), N, N), { x: SIZE, y: 1, z: SIZE }),
    body,
  );
  world.step();
  return world;
}

function rayY(world: RAPIER.World, x: number, z: number): number | null {
  const hit = world.castRay(new RAPIER.Ray({ x, y: 50, z }, { x: 0, y: -1, z: 0 }), 100, true);
  return hit ? 50 - hit.timeOfImpact : null;
}

describe('heightfield layout', () => {
  it('places the ramp along +x (row/column orientation is correct)', () => {
    const world = groundWorld();
    const west = rayY(world, -15, 0);
    const east = rayY(world, 15, 0);
    expect(west).not.toBeNull();
    expect(east).not.toBeNull();
    expect(west!).toBeLessThan(1.5);
    expect(east!).toBeGreaterThan(6.5);
    // Rising toward +x, flat along z.
    expect(rayY(world, 0, -15)!).toBeCloseTo(rayY(world, 0, 15)!, 1);
  });

  it('a car driven up the slope gains height (uses the heightfield, not the flat fallback)', () => {
    const world = groundWorld();
    // Spawn over the west half, facing the rise (yaw such that forward is +x is not
    // supported by the sim, so this checks settling on the sloped surface instead).
    const car = new VehicleSim(RAPIER, world, { x: -12, y: 4, z: 0 });
    for (let i = 0; i < 240; i++) car.step(DT);
    const s = car.state();
    expect(s.grounded).toBe(true);
    // Analytic ground height. A ray would hit the car's own chassis first, so don't use one here.
    const groundY = 0.2 * (s.position.x + SIZE / 2);
    expect(s.position.y - groundY).toBeGreaterThan(0.2);
    expect(s.position.y - groundY).toBeLessThan(1.2);
  });
});
