import type RAPIER from '@dimforge/rapier3d-compat';
import { DEFAULT_TUNING, type VehicleTuning } from './vehicleTuning';

export type RapierModule = typeof RAPIER;

export interface DriveInput {
  /** 0..1 */
  throttle: number;
  /** 0..1 */
  brake: number;
  /** -1 (left) .. 1 (right) */
  steer: number;
  handbrake: boolean;
}

export interface VehicleState {
  position: { x: number; y: number; z: number };
  /** Unit quaternion (x, y, z, w). */
  rotation: { x: number; y: number; z: number; w: number };
  velocity: { x: number; y: number; z: number };
  /** Signed forward speed in m/s (positive = driving forward). */
  forwardSpeed: number;
  /** True if at least one wheel touches the ground. */
  grounded: boolean;
}

const NO_INPUT: DriveInput = { throttle: 0, brake: 0, steer: 0, handbrake: false };

/**
 * One raycast vehicle on a Rapier world. Pure simulation: no DOM, no worker APIs,
 * so the same code runs in the physics Web Worker and in Node tests.
 */
export class VehicleSim {
  readonly world: RAPIER.World;
  readonly chassis: RAPIER.RigidBody;
  readonly controller: RAPIER.DynamicRayCastVehicleController;
  private readonly chassisCollider: RAPIER.Collider;
  /** Wheel indices: 0 front-left, 1 front-right, 2 rear-left, 3 rear-right. */
  private static readonly FRONT = [0, 1];
  private static readonly REAR = [2, 3];

  constructor(
    R: RapierModule,
    world: RAPIER.World,
    spawn: { x: number; y: number; z: number },
    readonly tuning: VehicleTuning = DEFAULT_TUNING,
  ) {
    this.world = world;
    const t = tuning;
    this.chassis = world.createRigidBody(
      R.RigidBodyDesc.dynamic()
        .setTranslation(spawn.x, spawn.y, spawn.z)
        .setCanSleep(false)
        .setLinearDamping(0.05)
        .setAngularDamping(0.5),
    );
    this.chassisCollider = world.createCollider(
      R.ColliderDesc.cuboid(t.halfExtents.x, t.halfExtents.y, t.halfExtents.z).setMass(t.mass),
      this.chassis,
    );
    this.controller = world.createVehicleController(this.chassis);
    // Chassis forward is +Z, up is +Y.
    this.controller.indexUpAxis = 1;
    this.controller.setIndexForwardAxis = 2;

    const corners: Array<{ x: number; z: number }> = [
      { x: -t.halfTrack, z: t.halfWheelbase },
      { x: t.halfTrack, z: t.halfWheelbase },
      { x: -t.halfTrack, z: -t.halfWheelbase },
      { x: t.halfTrack, z: -t.halfWheelbase },
    ];
    for (const c of corners) {
      this.controller.addWheel(
        { x: c.x, y: t.hardpointY, z: c.z },
        { x: 0, y: -1, z: 0 },
        { x: -1, y: 0, z: 0 },
        t.suspensionRestLength,
        t.wheelRadius,
      );
    }
    for (let i = 0; i < 4; i++) {
      this.controller.setWheelSuspensionStiffness(i, t.suspensionStiffness);
      this.controller.setWheelSuspensionCompression(i, t.suspensionCompression);
      this.controller.setWheelSuspensionRelaxation(i, t.suspensionRelaxation);
      this.controller.setWheelMaxSuspensionTravel(i, t.maxSuspensionTravel);
      this.controller.setWheelMaxSuspensionForce(i, t.maxSuspensionForce);
      this.controller.setWheelFrictionSlip(i, t.frictionSlip);
      this.controller.setWheelSideFrictionStiffness(i, t.sideFrictionStiffness);
    }
  }

  /** Apply one input frame. Call once per fixed physics step, before `step`. */
  applyInput(input: DriveInput = NO_INPUT): void {
    const t = this.tuning;
    const throttle = clamp(input.throttle, 0, 1);
    const brake = clamp(input.brake, 0, 1);
    const steer = clamp(input.steer, -1, 1);
    const rearForce = (throttle * t.engineForce) / VehicleSim.REAR.length;
    for (const i of VehicleSim.REAR) this.controller.setWheelEngineForce(i, rearForce);
    for (const i of VehicleSim.FRONT) this.controller.setWheelEngineForce(i, 0);

    const steerAngle = steer * t.maxSteer;
    for (const i of VehicleSim.FRONT) this.controller.setWheelSteering(i, steerAngle);

    const brakeNow = brake * t.brakeForce;
    for (let i = 0; i < 4; i++) this.controller.setWheelBrake(i, brakeNow);
    if (input.handbrake) {
      for (const i of VehicleSim.REAR) this.controller.setWheelBrake(i, t.brakeForce);
    }
  }

  /**
   * Apply suspension, tyre and engine forces for this vehicle. Call for every
   * vehicle, then step the world once (see `stepWorld`).
   */
  updateController(dt: number): void {
    this.controller.updateVehicle(dt, undefined, undefined, (c) => c.handle !== this.chassisCollider.handle);
  }

  /** Convenience for single-vehicle use: controller update plus one world step. */
  step(dt: number): void {
    this.updateController(dt);
    stepWorld(this.world, dt);
  }

  state(): VehicleState {
    const p = this.chassis.translation();
    const r = this.chassis.rotation();
    const v = this.chassis.linvel();
    let grounded = false;
    for (let i = 0; i < 4; i++) grounded = grounded || this.controller.wheelIsInContact(i);
    return {
      position: { x: p.x, y: p.y, z: p.z },
      rotation: { x: r.x, y: r.y, z: r.z, w: r.w },
      velocity: { x: v.x, y: v.y, z: v.z },
      forwardSpeed: this.controller.currentVehicleSpeed(),
      grounded,
    };
  }

  /** Teleport the chassis (used for spawn and "flip back upright"). */
  teleport(position: { x: number; y: number; z: number }, yaw = 0): void {
    const half = yaw / 2;
    this.chassis.setRotation({ x: 0, y: Math.sin(half), z: 0, w: Math.cos(half) }, true);
    this.chassis.setTranslation(position, true);
    this.chassis.setLinvel({ x: 0, y: 0, z: 0 }, true);
    this.chassis.setAngvel({ x: 0, y: 0, z: 0 }, true);
  }

  /** Shift the body by a floating-origin delta (world-local units). */
  rebase(delta: { x: number; y: number; z: number }): void {
    const p = this.chassis.translation();
    this.chassis.setTranslation({ x: p.x - delta.x, y: p.y - delta.y, z: p.z - delta.z }, true);
  }

  dispose(): void {
    this.world.removeVehicleController(this.controller);
    this.world.removeRigidBody(this.chassis);
  }
}

/** Advance a world by a fixed step. Call once per tick, after all controllers. */
export function stepWorld(world: RAPIER.World, dt: number): void {
  world.timestep = dt;
  world.step();
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, Number.isFinite(v) ? v : 0));
}
