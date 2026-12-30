/**
 * Vehicle tuning. Units are metres, kilograms, seconds, newtons.
 *
 * The reference client (Bullet via Ammo.js) used: mass 1200, engine 2500,
 * frictionSlip 1.1. Those are carried over as the starting point. Bullet and
 * Rapier express suspension in different units (Bullet uses centimetres for
 * travel), so the suspension values here are re-derived, not copied. Feel must
 * be checked by driving the car.
 */
export interface VehicleTuning {
  mass: number;
  /** Chassis cuboid half-extents. Forward is +Z, up is +Y. */
  halfExtents: { x: number; y: number; z: number };
  /** Half wheelbase (front/rear axle offset from centre along Z). */
  halfWheelbase: number;
  /** Half track width (left/right wheel offset along X). */
  halfTrack: number;
  /** Chassis-local height of the wheel hub connection point. */
  hardpointY: number;
  wheelRadius: number;
  suspensionRestLength: number;
  maxSuspensionTravel: number;
  suspensionStiffness: number;
  suspensionCompression: number;
  suspensionRelaxation: number;
  maxSuspensionForce: number;
  /** Longitudinal tyre grip multiplier (reference: Bullet m_frictionSlip = 1.1). */
  frictionSlip: number;
  /** Lateral tyre grip multiplier. Lower lets the rear step out (drift feel). */
  sideFrictionStiffness: number;
  /** Total drive force, split across the rear axle. */
  engineForce: number;
  /** Brake force per wheel when the brake input is fully applied. */
  brakeForce: number;
  /** Maximum front-wheel steering angle in radians at full input. */
  maxSteer: number;
}

export const DEFAULT_TUNING: VehicleTuning = {
  mass: 1200,
  halfExtents: { x: 0.85, y: 0.35, z: 2.1 },
  halfWheelbase: 1.35,
  halfTrack: 0.8,
  hardpointY: -0.1,
  wheelRadius: 0.36,
  suspensionRestLength: 0.3,
  maxSuspensionTravel: 0.25,
  suspensionStiffness: 28,
  suspensionCompression: 4.4,
  suspensionRelaxation: 5.0,
  maxSuspensionForce: 30000,
  frictionSlip: 1.1,
  sideFrictionStiffness: 1.0,
  engineForce: 2500,
  brakeForce: 1500,
  maxSteer: 0.5,
};
