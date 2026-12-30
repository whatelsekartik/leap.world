import { describe, expect, it } from 'vitest';
import { FloatingOrigin } from '../src/core/floatingOrigin';

describe('FloatingOrigin', () => {
  it('keeps float64 precision at Web Mercator scale', () => {
    const o = new FloatingOrigin(1000);
    // ~ 12,000 km from the Mercator origin: as a float32 this is quantised to ~1 m.
    const world = { x: 1.2345678e7 + 0.123456789, y: 350.25, z: -1.1e7 - 0.000321 };
    expect(Math.abs(Math.fround(world.x) - world.x)).toBeGreaterThan(0.1); // why we need this
    // Put the origin near the player (within the rebase threshold), then go local.
    o.shiftBy({ x: 1.2345678e7, y: 0, z: -1.1e7 });
    const local = o.toLocal(world);
    expect(o.toWorld(local).x).toBeCloseTo(world.x, 6);
    expect(o.toWorld(local).z).toBeCloseTo(world.z, 6);
    // Local values are small, so float32 keeps sub-millimetre precision.
    expect(Math.abs(Math.fround(local.x) - local.x)).toBeLessThan(1e-4);
    expect(Math.abs(Math.fround(local.z) - local.z)).toBeLessThan(1e-4);
  });

  it('does not rebase inside the threshold', () => {
    const o = new FloatingOrigin(1000);
    expect(o.maybeRebase({ x: 600, y: 0, z: 700 })).toBeNull(); // hypot = 922 m
    expect(o.version).toBe(0);
  });

  it('rebases past the threshold and keeps world positions stable', () => {
    const o = new FloatingOrigin(1000);
    const carWorld = { x: 5_000_000 + 1500, y: 40, z: 2_000_000 - 2500 };
    o.shiftBy({ x: 5_000_000, y: 0, z: 2_000_000 }); // origin starts far away
    const before = o.toWorld(o.toLocal(carWorld));
    const local = o.toLocal(carWorld);
    const shift = o.maybeRebase(local);
    expect(shift).not.toBeNull();
    expect(o.version).toBe(2);
    // The car is now at local ~ (0,40,0): origin moved onto it.
    const after = o.toLocal(carWorld);
    expect(Math.hypot(after.x, after.z)).toBeLessThan(1e-6);
    expect(o.toWorld(after)).toEqual(before);
  });

  it('corrects a snapshot taken against an older origin version', () => {
    const o = new FloatingOrigin(100);
    const carWorld = { x: 1000, y: 5, z: -800 };
    o.shiftBy({ x: 900, y: 0, z: -700 }); // version 1
    const localV1 = o.toLocal(carWorld); // what a worker would report at v1
    o.maybeRebase(o.toLocal(carWorld)); // version 2, moves onto the car
    o.shiftBy({ x: 3, y: 0, z: 4 }); // version 3, unrelated move
    const corrected = o.localAt(localV1, 1);
    const expected = o.toLocal(carWorld);
    expect(corrected.x).toBeCloseTo(expected.x, 9);
    expect(corrected.y).toBeCloseTo(expected.y, 9);
    expect(corrected.z).toBeCloseTo(expected.z, 9);
  });

  it('refuses snapshots from origin versions it has forgotten', () => {
    const o = new FloatingOrigin(10, 2);
    for (let i = 0; i < 5; i++) o.shiftBy({ x: 1, y: 0, z: 0 });
    expect(() => o.localAt({ x: 0, y: 0, z: 0 }, 0)).toThrow(/too old/);
  });
});
