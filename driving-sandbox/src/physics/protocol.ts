import type { DriveInput } from './vehicleSim';
import type { VehicleTuning } from './vehicleTuning';

/**
 * Typed messages between the main thread and the physics worker.
 * Positions are physics-local: world minus the floating origin (float32-safe).
 */
export type PhysicsCommand =
  | { type: 'init'; gravity: number; fixedDt: number }
  | { type: 'spawn'; id: number; position: Vec3; yaw: number; tuning?: Partial<VehicleTuning> }
  | { type: 'despawn'; id: number }
  | { type: 'input'; id: number; seq: number; input: DriveInput }
  | { type: 'teleport'; id: number; position: Vec3; yaw: number }
  /**
   * Shift every body by subtracting `delta` from its position. `delta` is the
   * origin shift in local units, so it matches `FloatingOrigin.shiftBy(delta)`.
   */
  | { type: 'rebase'; version: number; delta: Vec3 }
  /**
   * Heightfield patch. `heights` is row-major (row = z, col = x) with rows x cols
   * samples, metres. `center` is the patch centre in physics-local space.
   * `size` is the full extent in metres along x and z.
   */
  | { type: 'addHeightfield'; id: number; rows: number; cols: number; heights: Float32Array; center: Vec3; size: { x: number; z: number } }
  | { type: 'removeHeightfield'; id: number }
  | { type: 'addFlatGround'; id: number; halfSize: number; y: number };

export type PhysicsEvent =
  | { type: 'ready' }
  | { type: 'error'; message: string }
  | {
      type: 'snapshot';
      /** Floating-origin version the positions were computed against. */
      originVersion: number;
      tick: number;
      /** Per vehicle: id, lastAppliedInputSeq, px,py,pz, qx,qy,qz,qw, vx,vy,vz, forwardSpeed, grounded(0|1). */
      stride: number;
      data: Float64Array;
    };

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

/** Number of fields per vehicle in a snapshot row. */
export const SNAPSHOT_STRIDE = 16;
