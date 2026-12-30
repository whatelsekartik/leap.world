import * as THREE from 'three';
import { PhysicsClient, type VehicleSnapshot } from './physics/PhysicsClient';
import type { DriveInput } from './physics/vehicleSim';
import { FloatingOrigin } from './core/floatingOrigin';
import { lonLatToMerc, mercToTileFloat, mercToWorld } from './terrain/webMercator';
import { ChunkStreamer } from './terrain/ChunkStreamer';
import { HttpTileSource, SyntheticTileSource, decodePngBrowser, type TileSource } from './terrain/tileSource';
import { chunkKey } from './terrain/TerrainChunkBuilder';
import { heightAtChunkLocal } from './terrain/grid';
import type { TerrainEncoding } from './terrain/decode';
import { MeshChunkRenderer } from './app/chunkRenderer';
import { makeCarMesh } from './app/vehicleMesh';

const CAR_ID = 1;
const ZOOM = 14; // ~2.45 km chunks at the equator
const VERTICES = 65; // ~38 m between vertices

function makeSource(): TileSource {
  const url = import.meta.env.VITE_TERRAIN_URL;
  if (url) {
    const encoding = (import.meta.env.VITE_TERRAIN_ENCODING ?? 'terrarium') as TerrainEncoding;
    return new HttpTileSource(url, encoding, decodePngBrowser);
  }
  return new SyntheticTileSource(256);
}

const hud = document.getElementById('hud')!;
const status = document.getElementById('status')!;
const setStatus = (s: string) => (status.textContent = s);

async function main() {
  const source = makeSource();
  // Start at a Pune Mercator point, so world coordinates are ~1e7 m and the float64 bookkeeping is exercised.
  const m = lonLatToMerc(73.8567, 18.5204);
  const startWorld = mercToWorld(m, 0);
  const origin = new FloatingOrigin(200); // rebase once the car is 200 m from the origin
  origin.shiftBy(startWorld);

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
  const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.5, 6000);
  const terrainMaterial = new THREE.MeshStandardMaterial({ color: 0x5b7f4a, roughness: 0.95 });
  const car = makeCarMesh();
  scene.add(car);

  // ---- physics + streaming ---------------------------------------------
  const physics = new PhysicsClient();
  physics.onError((msg) => setStatus(`physics error: ${msg}`));
  setStatus('waiting for physics worker…');
  await physics.ready(); // RAPIER.init() must finish before any world command
  physics.init(9.81, 1 / 60);

  const streamer = new ChunkStreamer(origin, source, physics, new MeshChunkRenderer(scene, terrainMaterial), {
    z: ZOOM,
    vertices: VERTICES,
    encoding: source.encoding,
    loadRadius: 2,
    hysteresis: 1,
    lookaheadSeconds: 4,
    tileCacheSize: 512,
    retryMs: 2000,
  });
  setStatus('loading terrain…');
  streamer.update(startWorld);
  await streamer.flush();

  // Spawn just above the ground under the start point, once its chunk is in physics.
  const f = mercToTileFloat(ZOOM, m);
  const startChunk = streamer.chunkAt(chunkKey(ZOOM, Math.floor(f.x), Math.floor(f.y)));
  if (!startChunk) throw new Error(`start terrain chunk failed to load: ${streamer.lastError ?? 'unknown'}`);
  const ground = heightAtChunkLocal(startChunk, startWorld.x - startChunk.centerWorld.x, startWorld.z - startChunk.centerWorld.z);
  physics.spawnVehicle(CAR_ID, { x: 0, y: ground + 2 - origin.origin.y, z: 0 }, 0);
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
      // Bring the snapshot to the current origin version before using it.
      const local0 = origin.localAt(snap.position, snap.originVersion);
      const shift = origin.maybeRebase(local0);
      if (shift) {
        streamer.applyOriginShift(shift); // physics + every chunk mesh
        lastRebaseAt = now;
      }
      const cur = origin.localAt(snap.position, snap.originVersion);
      const world = origin.toWorld(cur);
      streamer.update(world, snap.velocity);

      car.position.set(cur.x, cur.y, cur.z);
      quat.set(snap.rotation.x, snap.rotation.y, snap.rotation.z, snap.rotation.w);
      car.quaternion.copy(quat);

      // Chase camera behind the car.
      fwd.set(0, 0, 1).applyQuaternion(quat);
      camTarget.set(cur.x, cur.y, cur.z);
      camera.position.copy(camTarget).addScaledVector(fwd, -9).add(new THREE.Vector3(0, 3.5, 0));
      camera.lookAt(camTarget.x, camTarget.y + 1, camTarget.z);

      hud.textContent =
        `originVersion  ${origin.version}\n` +
        `world (f64)    ${world.x.toFixed(3)}, ${world.y.toFixed(2)}, ${world.z.toFixed(3)}\n` +
        `local (f32)    ${Math.fround(cur.x).toFixed(3)}, ${Math.fround(cur.y).toFixed(2)}, ${Math.fround(cur.z).toFixed(3)}\n` +
        `speed          ${snap.forwardSpeed.toFixed(2)} m/s  (${(snap.forwardSpeed * 3.6).toFixed(1)} km/h)\n` +
        `grounded       ${snap.grounded}\n` +
        `terrain        ${streamer.loadedCount()} chunks loaded, ${streamer.pendingCount()} pending\n` +
        `tiles          ${source instanceof SyntheticTileSource ? 'synthetic' : 'http'}, z${ZOOM}, ${VERTICES}² vertices\n` +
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
