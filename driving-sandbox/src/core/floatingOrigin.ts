import type { Vec3 } from './vec';

/**
 * Floating-origin coordinate manager.
 *
 * World positions are kept in float64 (JS numbers). Anything handed to the GPU
 * or to the physics engine is "local": world minus the current origin. Because
 * the origin follows the player, local coordinates stay within a few kilometres,
 * where float32 keeps sub-millimetre precision.
 *
 * When the tracked point drifts further than `thresholdMeters` (horizontal), the
 * origin is moved onto it and a shift is recorded. Snapshots that were computed
 * against an older origin version can be corrected with `localAt`, so in-flight
 * physics or network data never has to be dropped.
 */
export interface OriginShift {
  /** Origin version after this shift was applied. */
  version: number;
  /** Delta subtracted from every local coordinate (the old local position of the anchor). */
  delta: Vec3;
}

export class FloatingOrigin {
  /** World position (float64) of local (0,0,0). */
  readonly origin: Vec3 = { x: 0, y: 0, z: 0 };
  version = 0;
  private shifts: OriginShift[] = [];

  constructor(
    readonly thresholdMeters = 1000,
    private readonly maxHistory = 512,
  ) {
    if (!(thresholdMeters > 0)) throw new Error('thresholdMeters must be > 0');
  }

  /** World (float64) -> local (relative to the current origin). */
  toLocal(world: Vec3): Vec3 {
    return {
      x: world.x - this.origin.x,
      y: world.y - this.origin.y,
      z: world.z - this.origin.z,
    };
  }

  /** Local (relative to the current origin) -> world (float64). */
  toWorld(local: Vec3): Vec3 {
    return {
      x: local.x + this.origin.x,
      y: local.y + this.origin.y,
      z: local.z + this.origin.z,
    };
  }

  /**
   * Convert a local position that was valid at `fromVersion` into the current
   * origin's local frame, by applying every shift recorded since then.
   */
  localAt(local: Vec3, fromVersion: number): Vec3 {
    if (fromVersion > this.version) throw new Error(`future origin version ${fromVersion}`);
    if (fromVersion === this.version) return { ...local };
    const oldest = this.shifts.length ? this.shifts[0].version : this.version + 1;
    if (fromVersion + 1 < oldest) throw new Error(`origin history too old (v${fromVersion})`);
    let { x, y, z } = local;
    for (const s of this.shifts) {
      if (s.version > fromVersion) {
        x -= s.delta.x;
        y -= s.delta.y;
        z -= s.delta.z;
      }
    }
    return { x, y, z };
  }

  /**
   * Call with the tracked point's current local position. If it has drifted past
   * the threshold, moves the origin onto it and returns the shift to forward to
   * consumers (physics worker, renderer). Otherwise returns null.
   */
  maybeRebase(localAnchor: Vec3): OriginShift | null {
    const dx = localAnchor.x;
    const dz = localAnchor.z;
    if (Math.hypot(dx, dz) <= this.thresholdMeters) return null;
    return this.shiftBy({ x: dx, y: localAnchor.y, z: dz });
  }

  /** Unconditionally move the origin by `delta` (in local units). */
  shiftBy(delta: Vec3): OriginShift {
    this.origin.x += delta.x;
    this.origin.y += delta.y;
    this.origin.z += delta.z;
    this.version += 1;
    const shift = { version: this.version, delta: { ...delta } };
    this.shifts.push(shift);
    if (this.shifts.length > this.maxHistory) this.shifts.shift();
    return shift;
  }
}
