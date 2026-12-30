import RAPIER from '@dimforge/rapier3d-compat';
import { beforeAll, describe, expect, it } from 'vitest';
import { VehicleSim } from '../src/physics/vehicleSim';
import { DEFAULT_TUNING } from '../src/physics/vehicleTuning';

const DT = 1 / 60;

beforeAll(async () => {
  await RAPIER.init();
});

function flatWorld() {
  const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
  // Ground top at y = 0.
  world.createCollider(RAPIER.ColliderDesc.cuboid(500, 0.5, 500).setTranslation(0, -0.5, 0));
  return world;
}

describe('VehicleSim on flat ground', () => {
  it('settles on its suspension without falling through', () => {
    const world = flatWorld();
    const car = new VehicleSim(RAPIER, world, { x: 0, y: 1, z: 0 });
    for (let i = 0; i < 180; i++) car.step(DT);
    const s = car.state();
    expect(s.grounded).toBe(true);
    expect(s.position.y).toBeGreaterThan(0.3);
    expect(s.position.y).toBeLessThan(1.0);
    expect(Math.abs(s.velocity.y)).toBeLessThan(0.2);
  });

  it('accelerates forward along +Z, then brakes to rest', () => {
    const world = flatWorld();
    const car = new VehicleSim(RAPIER, world, { x: 0, y: 1, z: 0 });
    for (let i = 0; i < 120; i++) car.step(DT);
    for (let i = 0; i < 600; i++) {
      car.applyInput({ throttle: 1, brake: 0, steer: 0, handbrake: false });
      car.step(DT);
    }
    const driven = car.state();
    expect(driven.forwardSpeed).toBeGreaterThan(10);
    expect(driven.position.z).toBeGreaterThan(50);
    expect(Math.abs(driven.position.x)).toBeLessThan(0.5);

    for (let i = 0; i < 300; i++) {
      car.applyInput({ throttle: 0, brake: 1, steer: 0, handbrake: false });
      car.step(DT);
    }
    expect(Math.abs(car.state().forwardSpeed)).toBeLessThan(1);
  });

  it('turns when steering at speed', () => {
    const world = flatWorld();
    const car = new VehicleSim(RAPIER, world, { x: 0, y: 1, z: 0 });
    for (let i = 0; i < 60; i++) car.step(DT);
    for (let i = 0; i < 240; i++) {
      car.applyInput({ throttle: 0.6, brake: 0, steer: 0, handbrake: false });
      car.step(DT);
    }
    const before = car.state().rotation;
    for (let i = 0; i < 60; i++) {
      car.applyInput({ throttle: 0.6, brake: 0, steer: 1, handbrake: false });
      car.step(DT);
    }
    const after = car.state().rotation;
    const yaw = (r: typeof before) => Math.atan2(2 * (r.w * r.y + r.x * r.z), 1 - 2 * (r.y * r.y + r.z * r.z));
    expect(Math.abs(yaw(after) - yaw(before))).toBeGreaterThan(0.2);
  });

  it('keeps its relative pose across a floating-origin rebase', () => {
    const world = flatWorld();
    const car = new VehicleSim(RAPIER, world, { x: 0, y: 1, z: 0 });
    for (let i = 0; i < 120; i++) car.step(DT);
    const p0 = car.state().position;
    const delta = { x: 800, y: 0, z: -600 };
    car.rebase(delta);
    // Ground moves with the rebase too, in the real worker (every body is shifted).
    world.forEachRigidBody((b) => {
      if (b !== car.chassis) {
        const p = b.translation();
        b.setTranslation({ x: p.x - delta.x, y: p.y, z: p.z - delta.z }, false);
      }
    });
    world.step();
    const p1 = car.state().position;
    expect(p1.x).toBeCloseTo(p0.x - delta.x, 2);
    expect(p1.z).toBeCloseTo(p0.z - delta.z, 2);
    expect(p1.y).toBeCloseTo(p0.y, 2);
    expect(car.state().grounded).toBe(true);
  });

  it('exposes the reference-derived friction slip', () => {
    expect(DEFAULT_TUNING.mass).toBe(1200);
    expect(DEFAULT_TUNING.frictionSlip).toBe(1.1);
    expect(DEFAULT_TUNING.engineForce).toBe(2500);
  });
});
