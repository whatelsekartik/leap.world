import * as THREE from 'three';
import { PhysicsClient, type VehicleSnapshot } from './physics/PhysicsClient';
import type { DriveInput } from './physics/vehicleSim';
import { FloatingOrigin } from './core/floatingOrigin';
import { lonLatToMerc } from './terrain/webMercator';
import { makeSyntheticPatch } from './app/terrainPatch';
import { makeTerrainMesh } from './app/terrainMesh';
import { makeCarMesh } from './app/vehicleMesh';

const CAR_ID = 1;
const PATCH_ID = 1;
const hud = document.getElementById('hud')!;
const status = document.getElementById('status')!;
const setStatus = (s: string) => (status.textContent = s);

async function main() {
  // Start the origin at a Pune Mercator point: world coordinates are ~1e7 m, so the
  // float64 bookkeeping is exercised for real.
  const m = lonLatToMerc(73.8567, 18.5204);
  const origin = new FloatingOrigin(200); // rebase when the car is 200 m from the origin
  origin.shiftBy({ x: m.x, y: 0, z: m.y });

  // ---- renderer ---------------------------------------------------------
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  document.body.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b1020);
  scene.add(new THREE.HemisphereLight(0xbfd7ff, 0x3a2f20, 1.1));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(80, 120, 40);
  scene.add(sun);
  const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 2000);
  scene.add(new THREE.GridHelper(256, 32, 0x44557a, 0x2a3450).translateY(0.02));

  // Terrain: built once, positioned each frame relative to the origin.
  const patch = makeSyntheticPatch({ x: origin.origin.x, y: 0, z: origin.origin.z });
  const terrain = makeTerrainMesh(patch);
  scene.add(terrain);
  const car = makeCarMesh();
  scene.add(car);

  // ---- physics ----------------------------------------------------------
  const physics = new PhysicsClient();
  physics.onError((msg) => setStatus(`physics error: ${msg}`));
  setStatus('waiting for physics worker…');
  await physics.ready(); // RAPIER.init() must finish before any world command
  physics.init(9.81, 1 / 60);
  // Heightfield patch in physics-local coordinates (center = patch centre - origin).
  const patchLocal = origin.toLocal(patch.centerWorld);
  physics.send({
    type: 'addHeightfield',
    id: PATCH_ID,
    rows: patch.n,
    cols: patch.n,
    heights: patch.heights,
    center: { x: patchLocal.x, y: 0, z: patchLocal.z },
    size: { x: patch.size, z: patch.size },
  });
  physics.spawnVehicle(CAR_ID, { x: 0, y: 2, z: 0 }, 0);
  setStatus('');

  // ---- input ------------------------------------------------------------
  const keys = new Set<string>();
  addEventListener('keydown', (e: KeyboardEvent) => keys.add(e.code));
  addEventListener('keyup', (e: KeyboardEvent) => keys.delete(e.code));
  let seq = 0;
  const readInput = (): DriveInput => ({
    throttle: keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0,
    brake: keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0,
    steer: (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0),
    handbrake: keys.has('Space'),
  });

  // ---- snapshot state ---------------------------------------------------
  let snap: VehicleSnapshot | undefined;
  let lastRebaseAt = 0;
  physics.subscribe((snaps) => {
    for (const s of snaps) if (s.id === CAR_ID) snap = s;
  });

  // ---- frame loop -------------------------------------------------------
  const fwd = new THREE.Vector3();
  const quat = new THREE.Quaternion();
  const camTarget = new THREE.Vector3();
  let frames = 0;
  let fpsT = performance.now();
  let fps = 0;

  function frame() {
    const now = performance.now();
    physics.sendInput(CAR_ID, ++seq, readInput());

    if (snap) {
      // Bring the snapshot up to the current origin version before using it.
      const local = origin.localAt(snap.position, snap.originVersion);
      // Threshold rebase: move the origin onto the car, then forward the same delta to the worker.
      const shift = origin.maybeRebase(local);
      if (shift) {
        physics.rebase(shift.version, shift.delta);
        lastRebaseAt = now;
      }
      const cur = origin.localAt(snap.position, snap.originVersion);
      car.position.set(cur.x, cur.y, cur.z);
      quat.set(snap.rotation.x, snap.rotation.y, snap.rotation.z, snap.rotation.w);
      car.quaternion.copy(quat);

      // Terrain sits at patch centre minus origin.
      const tl = origin.toLocal(patch.centerWorld);
      terrain.position.set(tl.x, tl.y, tl.z);

      // Chase camera behind the car.
      fwd.set(0, 0, 1).applyQuaternion(quat);
      camTarget.set(cur.x, cur.y, cur.z);
      camera.position.copy(camTarget).addScaledVector(fwd, -9).add(new THREE.Vector3(0, 3.5, 0));
      camera.lookAt(camTarget.x, camTarget.y + 1, camTarget.z);

      const world = origin.toWorld(cur);
      hud.textContent =
        `originVersion  ${origin.version}\n` +
        `world (f64)    ${world.x.toFixed(3)}, ${world.y.toFixed(2)}, ${world.z.toFixed(3)}\n` +
        `local (f32)    ${Math.fround(cur.x).toFixed(3)}, ${Math.fround(cur.y).toFixed(2)}, ${Math.fround(cur.z).toFixed(3)}\n` +
        `speed          ${snap.forwardSpeed.toFixed(2)} m/s  (${(snap.forwardSpeed * 3.6).toFixed(1)} km/h)\n` +
        `grounded       ${snap.grounded}\n` +
        `snapshots      ${physics.snapshotCount}   fps ${fps}\n` +
        `last rebase    ${lastRebaseAt ? `${Math.round(now - lastRebaseAt)} ms ago` : 'none yet'}\n` +
        `keys: WASD/arrows, space = handbrake`;
    }

    renderer.render(scene, camera);
    frames++;
    if (now - fpsT >= 1000) {
      fps = frames;
      frames = 0;
      fpsT = now;
    }
    requestAnimationFrame(frame);
  }

  addEventListener('resize', () => {
    renderer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  });

  requestAnimationFrame(frame);
}

main().catch((err) => {
  setStatus(`startup failed: ${err instanceof Error ? err.message : String(err)}`);
  console.error(err);
});
