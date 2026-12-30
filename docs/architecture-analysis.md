# leap.world: Architecture Analysis (software-engineering view)

Scope: this checkout (`whatelsekartik/leap.world`, base `104165e`). `Escartem/leap.world` `master` is byte-identical to that base commit (GitHub compare: 0 ahead / 0 behind), so the findings apply to both.

Method: static reading only. Nothing was executed. `game/bundle.js` (5.4 MB) is minified, so names below are the bundle's own mangled identifiers where noted. The `code/` tree is a partial, de-obfuscated reconstruction and is the better guide to intent.

This is a reverse-engineered dump of a live client plus a mock server. The original backend is not in the repo, so every server-side claim below is inferred from what the client expects.

---

## 0. Repository map

| Path | What it actually is |
|---|---|
| `game/index.html`, `game/front.js` | Shell page. `front.js` runs a login/"join" handshake through an iframe and posts a `join_server` message with `url: http://localhost:8003` and `hash: SDBYX`. |
| `game/bundle.js` | Entire game client (three.js, Socket.IO client glue, physics bridge, road/terrain code, UI). Minified. |
| `game/assets/scripts/` | Web workers: `ammoworker.js` (Bullet via Emscripten), `pathfinderWorker.js`, `texcoderWorker.js`, plus WASM blobs. |
| `game/assets/` | Models (`.glb`, `.tjs.sea` containers), textures (`.webp`), audio, music, `custom-config.json`, and one 1001×1001 heightmap PNG (`badassets/mapimg/710/`). |
| `game/server/main.js` | Mock Engine.IO/Socket.IO-style server on raw `ws`. About 300 lines. |
| `game/sw.js` | Service worker that caches only `assets.bad.city` and `cdnjs` responses. |
| `code/src/js/**` | Partially recovered source: `Vehicle/Car.js` (1.4k lines), `CollisionController.js`, `Audio/GranularSynthesis.js`, `Effect/`, `Indicator/`, `Inventory/`. |
| `code/src/settings.js` | Real client config: terrain/road grid constants, worker paths, quality presets, asset list. |
| `code/src/flatbuffers/` | Generated FlatBuffers bindings for a raycast request/response schema (`raycaster`, `raycast-items`). |
| `code/src/wasm/road-builder/` | Rust→WASM road builder. Only used when a feature flag is set (see §1). |
| `code/dvlp-three/` | Vendored three.js source tree (no revision string). |

The README calls the status "mostly working" with "some workers currently fail to initialize."

---

## 1. System architecture and data pipeline

### 1.1 Shape of the system

```
Browser (main thread)                       Workers                         Remote
─────────────────────                       ───────                         ──────
front.js  ──join_server──► Socket.IO client ──WS──────────────────────────► game server (absent)
                             │  game_tick (JSON, server→client)
                             │  player_update (JSON or binary, client→server)
                             ▼
              scene/state (three.js Scene, entity components)
                 │                 ▲
                 │ tile requests   │ Float32/Uint32 transfers
                 ▼                 │
        terrain/road tile manager ─┼──► threeWorker (missing from dump)
                 │                 │      heightmap tiles, road queries, origin tiles
                 │ elevation       │
                 ▼                 │
   https://elsrv.hop.earth/{size}/{z}/{x}/{y}   (LERC-encoded DEM tiles)
                                   │
                    ammoworker.js ◄┘  (Bullet/Ammo WASM, SIMD build)
                    pathfinderWorker.js (A*-style pathfinding for AI/traffic)
                    texcoderWorker.js  (texture transcoding WASM)
```

### 1.2 Elevation (DEM) fetch and tiling

Evidence from `bundle.js`:

- A tile provider table: `hopearth` uses **1025-sample tiles, max zoom 14**, with a fallback provider at **257-sample tiles, max zoom 13**. Other providers are listed with 256/257 tile sizes and max zoom 15–16. (Constants like `IV`/`Uv` in the minified code.)
- The URL template is `https://elsrv.hop.earth/{tileSize}/{z}/{x}/{y}`, and it's fetched with `fetch()`. A non-200/404 response triggers one retry after 5 seconds; a final failure returns `false`, and the caller treats the tile as empty. The fetch path is the static `A(...)` method on the tile class.
- Tiles are decoded with the bundled **LERC** WASM decoder (`lerc-wasm.wasm`). The decoder exposes `getBlobInfo`, `getDataRanges`, and `decode`, and the code handles a `noDataValue` mask. The execution context (main thread vs worker) was not fully traced.
- Multi-tile assembly is in `d2(x, y, level=12, overscan=4)`. It fetches a **2^overscan × 2^overscan block of tiles at zoom `level + overscan`** (16×16 tiles by default), stitches them, and computes the offset between the block's Mercator origin and the requested tile. The output size is `width = 1024 << l` (plus one row/column for odd sizes).
- The projection is spherical Web Mercator (EPSG:3857, R = 6378137). Functions `Ui` (lon/lat → metres) and `WA` (inverse) are in the bundle. The ground-resolution constant `156543.03392800014 / 2^zoom` confirms it.

Chunk geometry (from `code/src/settings.js`):

- **terrainGrid**: a 2446 m × 2446 m patch with a 513×513 vertex grid (≈4.8 m spacing), built from 1025-sample DEM tiles at a 14-level zoom. The `terrain.height` range is 500.
- **roadsGrid**: a 1223 m × 1223 m patch with a 250×250 grid (≈4.9 m spacing).
- `lat/lon → local scene` conversion is done by a grid object (`la.GF({lat, lon})`), so each chunk has a local origin.

The client also has a ported **heightmap-image** path: `badassets/mapimg/710/heightmap_*.png` is a 1001×1001 8-bit grayscale image. That's a pre-baked lobby terrain, not the streaming DEM path.

Attribution: `index.html` states the DEM is Copernicus DEM (COP-DEM-GLO-30) and IGN RGE ALTI, so attribution is a licensing requirement for any DEM you use.

### 1.3 Roads and buildings: where the geometry comes from

I found **no OSM, Overpass, Nominatim-for-roads, or vector-tile (MVT/PMTiles) ingestion** in the client. Specifically: no `overpass`, `pmtiles`, `mvt`, `.pbf`, `highway=` parsing, or `landuse` strings.

What the client does have:

- Road data arrives as **per-tile objects**. In the road path, each entry has `Bb` (id), `name`, `tb.width`, `xa` (centreline points), `Ua` (cross-section profile), and a `tileId`. Items are grouped by tile (`Th[tileId]`) and rebuilt on demand.
- A **grid tile editor/sandbox layer** (`ci` class, default `gridSize` 25 or 32). Cells have `modelClass` ∈ {`road`, `soil`, `paving`, `clear`}, and `toJSON()` writes them into `terrain.tiles[x][z]`. This is what the empty `terrain: { tiles: {} }` in the mock map refers to.
- Race routes go through public APIs: `router.project-osrm.org/route/v1/driving/` (routing) and `nominatim.openstreetmap.org` (geocoding), plus OSM raster tiles `tile.openstreetmap.org` for the minimap (`code/src/modules/worldmap/mapviewlite.js`, Leaflet-based).

So the answer to "how does the client get road networks": **the server (or the sandbox grid) supplies road polylines per tile, and the client triangulates them.** Whether the server builds them from OSM is not visible from the client.

### 1.4 Road triangulation: JS by default, Rust opt-in

- The default road builder is JavaScript. The feature flag object `eW` has `sV: "js"`. If `sV === "rust"`, the client calls `generate_roads` in `road_builder_bg.wasm`, which the bundle labels `roadGenCompare`.
- Input is a JSON envelope `{ bta: [road...], eBa: [...] }`. Output is `{ meshes, Q8 (tunnel fans), S8 (tunnel lights) }`. Result meshes are added via `s1`/`t1`, and the code issues `createTunnelFans`/`createTunnelLights` to the threeWorker.
- Ribbon geometry is built from the centreline with `lengthSegments = max(1, ceil(length/2))` (roughly one segment per 2 m), then a profile is swept across it. Cross-sections come from `a1(profile)`.
- The name "roadGenCompare" and the `console.group("consolidated xecs: JS vs Rust")` helper indicate the Rust path was a validation harness against the JS path, not the shipped default.

### 1.5 Web Workers: what runs where

| Worker | Source in dump | Job | Status in dump |
|---|---|---|---|
| `ammoworker.js` | present | Bullet physics (WASM SIMD). Owns the `btDiscreteDynamicsWorld`, raycast vehicles, heightfield/trimesh shapes, and the step loop. | Loads via `ammo.wasm.simd.js` (present). The config path `./ammo.wasm.js` is rewritten to `.simd.js` when SIMD is detected. |
| `pathfinderWorker.js` | present | Pathfinding (`PF` library, binary-heap based; likely A*, not confirmed). Relevant to AI/traffic waypoints (`setWaypoint`, `clearWaypoints`). | Present. |
| `texcoderWorker.js` | present | WASM texture transcoder. SIMD detection with a `WebAssembly.validate` probe. | Present; `texcoder.wasm.js` non-SIMD fallback is referenced but not shipped. |
| `threeWorker` | not in dump (the script URL is not in the bundle) | Heightmap tile updates (`updateHeightmapTile`), origin-tile bookkeeping (`setOriginTiles`), collider removal, `shareTerrainHoleSABs`, `getPositionOnNearestRoad`, `parseObject` (three.js JSON parsing), `createTunnelFans/Lights`. | **Missing.** The main thread calls it via `Ka.A.threeWorker.*`. |
| `trafficWorker.js` | config only (`lIa`) | Traffic/AI | **Missing.** |
| `mathsWorker.js` | config only (`IEa`) | Math helpers | **Missing.** |
| `simplify.worker.js` (MeshSimplifier, "optimesh") | inline via Blob URL | Mesh simplification | Inline, runs. |

The "Some workers currently fail to initialize" note in the README is consistent with this table: the three entries marked missing cannot start, and the physics and pathing paths depend on them in parts. I did not run the client, so I can't confirm the exact failure order.

Message protocol (physics worker): the main thread posts `{tell: ..., ...}` objects. Command set: `INIT`, `START`, `CAR`, `REMOVE_CAR`, `ADD_TO_TILES`, `REMOVE_TILE`, `TASKS`, `updateDriving`, `updateCarState`, `updateCarStateForce`, `positionCar`, `resetCar`, `jumpCar`, `boostCar`, `setWaypoint`, `clearWaypoints`, `setGravity`, `setSpeed`, `SET_TIME`, `GAMEPAD_UPDATE`, `shareSabUPolyOffsetsDATA`, `CLEANUP`. The worker answers with `INIT_COMPLETE`, `STARTED`, `collisions`, `waypointUpdate`, `waypointRemove`, `LINE_DRAW`, `CLEANUP_DONE`, and `console2`.

Shared memory: `SharedArrayBuffer` appears 23 times. Terrain-hole polygon offsets (`shareSabUPolyOffsetsDATA`) are shared. Per-wheel data comes back as a typed array; I did not confirm its buffer type. Using SAB requires cross-origin isolation (COOP/COEP) in production. The bundle has a `SharedArrayBuffer` availability check and a "SharedArrayBuffer is not enabled" tutorial message, so there's a fallback.

Transfers: `ADD_TO_TILES` ships each mesh's `positions` and `index` as typed-array copies with transfer lists (`globalThis.C({tell, items}, transfers)`), and physics builds the shapes in the worker.

---

## 2. Rendering and graphics stack

### 2.1 Engine

- **three.js** on **WebGL 2** (shaders use `#version 300 es`, and `texture()` is used alongside legacy `texture2D`). The exact revision is not recoverable from the minified bundle. The API surface (`outputEncoding`, `BatchedMesh`, `RectAreaLight`, `MeshPhysicalMaterial` with `sheen`) suggests a three.js build from about the r15x–r16x line. Treat that as inferred.
- Not WebGPU.
- `OrbitControls` is present (used for the map/lobby view, not the car).
- Helper libraries: lodash (CDN), Socket.IO client 4.3.2 (CDN, SRI-pinned), Leaflet (map view), Ammo.js (Bullet), LERC, Draco (`draco_decoder.wasm`) for compressed glTF, and a fork of `InstancedMesh` (`code/src/vendor/InstancedMesh.js`).

### 2.2 Terrain texturing

- The terrain material is a `ShaderMaterial` whose fragment code includes an **erosion-style procedural noise** block (`EROSION_*` defines: octaves 7, gain 0.5, lacunarity 2.0, gully weight, branch strength, slope strength). This is a gradient/erosion approximation applied on top of the DEM normals for micro-detail.
- Ground materials are a list of **15 biome × material names** (`grass_temperate`, `dirt_arid`, `sand_beach`, `cliff_granite`, `snow`, and so on), each with a diffuse and a roughness texture in `assets/terrain/`. The bundle generates one `sampler2D texture_<name>` uniform per material from a template.
- The shader has slope-dependent cliff handling (the `slope` and `cliff` identifiers appear in the terrain code). I did not fully trace the blend weights, so treat the exact blend as unverified.
- A `uPolyCoordsDATA` data texture carries polygon data for terrain holes. Its polygon offsets are also shared with the physics worker through a SharedArrayBuffer (`shareSabUPolyOffsetsDATA`), so collision and visuals agree on holes.

### 2.3 Roads, buildings, props

- Grid road tiles (sandbox layer): a Phong material with `roadx.webp` as both map and bump map. Road markings come from `RoadLines003_*` and `roadline-dashed*` textures; the road-marking UV mapping was not traced.
- Buildings and props: glTF/GLB and `.tjs.sea` containers. The `.sea` format is a custom container (header `SEATJShB`, followed by an `info` block and embedded JPEG/glTF-like payloads). I did not reverse its format.
- Instancing: `InstancedMesh` for repeated props, with a vendored shader patch (`code/src/vendor/InstancedMeshPatch/`: `begin_vertex`, `color_*`, `uv_pars_vertex`, `defaultnormal_vertex`) that adds per-instance colour and UV offsets. About 17 `InstancedMesh` references appear in the bundle.

### 2.4 Lighting, shadows, post

- Quality presets live in `settings.js` (`gra` array, selected by `p6`). Each preset has a field `Uv` (values 0.5–2, consistent with pixel ratio) and some flags, plus `Pua`/`Oua` = 2048 on the top preset, which look like shadow-map sizes. Field names are minified, so treat the meanings as likely rather than confirmed.
- Tone mapping is ACES Filmic (`ACESFilmic`, 26 `toneMapping` references). Exposure is eased toward a target value each frame.
- Water uses a `waternormals.webp` normal map. The bundle has `CubeCamera` references, which suggests reflections, but I did not trace the water shader.
- Tunnel effect: a `uTunnelEnabled` uniform switches materials to a tunnel look (`tunnelSideLight.jpg`, `tunnel_wall_*`).
- Effects: `Effect/SmokeInstanced.js` (instanced billboard smoke), `Effect/shaders/glow*` (sprite glow), `Indicator/shaders/checkpoint*` and `pickup*` (ring and beacon shaders), lens flare textures.
- LOD: the bundle has about 50 `LOD` references, consistent with `THREE.LOD` for props and buildings. Terrain LOD is driven by the grid/zoom pyramid (§1.2), not by per-vertex morphing.

### 2.5 Floating-point precision and origin handling

This is the most transferable part of the design. Three layers handle it:

1. **Double precision on the CPU for projection.** Lon/lat → Mercator and tile-offset math is done in JS doubles (`Ui`, `Fh`, `er`). Only the local offsets are narrowed to float32.
2. **Per-chunk local origin.** Each terrain/roads chunk has a 2.4 km local frame (`GF({lat, lon})`). Vertices are relative to the chunk, so coordinates stay small.
3. **Server-driven world origin with client rebasing.** Each client keeps `worldOrigin` (its own origin) and receives `serverWorldOrigin`. Incoming positions are rebased with:
   ```
   local = incoming + serverWorldOrigin − clientWorldOrigin     (ClientState.pn)
   ```
   Physics data arrays get the same offset on their position slots (`Y3`, indices 5–7). Outgoing positions are sent relative to the client's own origin, and `worldOrigin` is updated on `player_setup`/`player_spawn` (the `worldOrigin.set(...)` calls).

I found no evidence of camera-relative rendering in the sense of "camera position subtracted from every model matrix each frame." The approach is origin-chunking plus server-side rebasing.

---

## 3. Vehicle physics and driving controls

### 3.1 Physics engine

- **Bullet** via **Ammo.js** (Emscripten, SIMD WASM), running in `ammoworker.js`. Not Cannon, Rapier, or a hand-rolled controller.
- Dynamic world: `btDiscreteDynamicsWorld`, `btSequentialImpulseConstraintSolver`, `btDbvtBroadphase`. Gravity is set via `setGravity` (the mock map config uses `gravity: 10`).
- Vehicle: `btRaycastVehicle` with `setCoordinateSystem(0, 1, 2)`, four wheels, and per-wheel suspension (`set_m_suspensionCompression`, `set_m_maxSuspensionTravelCm`, `set_m_maxSuspensionForce`, `set_m_frictionSlip`).

From `code/src/js/Vehicle/Car.js` (`$c.prototype.rM`):

```
mass = 1200
setting.engine = 2500
setting.frictionSlip = 1.1
nWheels = 4          (wheel radius = 0.5 × wheel mesh height)
```

Those values are sent with `Ra.A(Za.z5, { options: { id, pos, rot, wPos, setting, size, mass, massCenter, nWheels, wRadius, wDepth, name, flying, vehicleType } })`.

Controls: the physics worker gets `updateDriving` (8 call sites) with throttle, brake, steering (`setSteeringValue`), and handbrake (`setBrake`). `GAMEPAD_UPDATE` carries gamepad state. `boostCar` and `jumpCar` are separate commands, and `resetCar` (X key, "emergency reset") puts the vehicle back on the road.

Drifting: no drift-specific model. Drift falls out of `frictionSlip` and the per-wheel friction/suspension settings. Bullet's default `m_frictionSlip` is 10.5, so the reference's 1.1 is a deliberately low value that allows more lateral slip. Whether that is the feel the author intended is untested.

### 3.2 Wheel feedback

Per-wheel data comes back from the worker as a flat typed array. Each wheel's world position is at index `27 + 7·q + 4..6`, and a per-wheel value at `eb[18+q]` is compared against 0.35 (skip) and 0.2 (emit tire marks, event `Za.j8`). The client uses a speed-dependent cooldown between marks (about 32 time units when slow, 8 when fast). The meaning of the per-wheel value is inferred, not confirmed.

### 3.3 Collision mesh generation

- **Terrain**: `btHeightfieldTerrainShape(width, depth, data, scale, minH, maxH, upAxis=1, PHY_FLOAT, flipQuadEdges=false)`. The float heights come from the DEM tile. noData cells become `-Infinity` (holes). Local scaling is `(Mb/(Ka-1), 1, Jb/(Ja-1))`, and margin is 0.01. The heightfield's centre is shifted by `(min+max)/2` to keep the range centred.
- **Buildings, props, road kerbs**: static `btBvhTriangleMeshShape` from the mesh's position/index buffers (flagged `halfFloatPos` if the attribute is half-float). Convex props use `btConvexHullShape`. Compound shapes group parts.
- **Cars and dynamic objects**: `btBoxShape`, `btCylinderShape`, `btCapsuleShape`, `btSphereShape`, with mass 0 for static.
- Roads: the road ribbon sits on top of the DEM heightfield. Road meshes carry a `physical` flag in `userData`, so some road geometry may get its own collider. I did not confirm whether road ribbons get colliders. If not, driving on the road collides with the terrain heightfield alone, which is a sensible simplification.

---

## 4. Client–server networking (`game/server/`)

### 4.1 Transport and framing

- Client: Socket.IO v4 client over **WebSocket only** (`transports: ["websocket"]`, `upgrade: false`, `reconnection: false`), namespace `/player`. The connection URL is `<server>/player` and is built by the client's `init(url)`. On HTTPS it rewrites the port by `+443`.
- Mock: a bare `ws` `WebSocketServer` on `PORT` (default 8080) that hand-writes Engine.IO/Socket.IO packets (`0` open, `2`/`3` ping/pong, `40/player,` namespace connect, `42/player,[...]` event, `43/player,<ack>[...]` ack). It does not use the `socket.io` library.
- `front.js` sends `join_server` with `url: 'http://localhost:8003'`. **The mock defaults to 8080.** Run it as `node server/main.js 8003` or change the URL. I haven't traced the full join flow to confirm which of those the client uses, so verify on first run.
- The mock has no `package.json` and requires `ws`.

### 4.2 Event catalogue (client-side enum)

The client's event enum (from `Networking.Events`) contains about 70 names. The ones the mock implements are marked:

- Auth: `auth_authorize` ✅, `auth_authorized` ✅, `auth_identify`, `auth_success`, `auth_error`
- Session/game: `client_choose_role` ✅ (triggers onboarding), `client_handshake` ✅, `game_tick` ✅ (150 ms), `game_full`, `game_reconnect`, `game_restart`, `game_ping`
- Player: `player_load` ✅, `player_setup` ✅, `player_spawn` ✅ (request and response), `player_update` ✅ (inputs only), `player_connected`, `player_disconnect`, `player_shoot`, `player_shoot_player`, `player_shoot_object`, `player_kill_player`, `player_play_sound`, `player_teleport_req`, `player_vehicle_enter/entered/exit/exited`, `players_fetch`, `players_update`, `players_reset`, `players_remove`
- Vehicles: `vehicle_create`, `vehicle_update`, `vehicles_fetch` ✅
- Teams: `teams_fetch` ✅, `team_add_player`, `team_remove_player`, `team_update`
- Map: `map_fetch` ✅, `map_request`, `map_serve`, `map_update`, `terrain_material`, `terrain_renderer`
- HUD: `bar_fetch` ✅, `bar_create/update/remove/remove_all`, `textdraw_*`, `indicator_fetch` ✅, `indicator_*`
- Chat: `chat_send`, `chat_receive`, `chat_announce`, `flash_message`

Note: the names `vehicle_enter`/`vehicle_exit` and `player_vehicle_enter`/`player_vehicle_exit` both exist in the client. Confirm the canonical pair against the real server before relying on either.

### 4.3 Hot path: state synchronization

**Client → server (`player_update`):**

- Throttled to one send per **16.67 ms** and only on change: the client compares against the last sent state and skips if position, rotation, and state are all unchanged.
- Rotation is Euler, rounded to 3 decimals (`toFixed(3)`). Position is sent relative to the client's `worldOrigin`.
- Two wire forms exist. The JSON form is `player_update` with fields including `position`, `rotation`, `state`, `moving[4]`, and `theta`.
- The binary form (`Fta` → `"binary"` event with an `ArrayBuffer`) is a **compact delta packet**:

  ```
  byte 0      : bitmask  bit0 = position present, bit1 = rotation present, bit2 = state present
  [3 × f32 LE]: position x,y,z           (if bit0)
  [3 × f32 LE]: rotation x,y,z (Euler)   (if bit1)
  [u8]        : state                    (if bit2)
  ```

  Size is 1 + 12 + 12 + 1 = 26 bytes when everything changes. Separately, the spawn path (`vsa`) resets its cached position and rotation to `Infinity` to force the next update through, so the first send after spawn is never deduplicated.

**Server → client (`game_tick`):**

- JSON, with optional arrays: `player[]`, `vehicle[]`, `team[]`, `bar[]`, `objects[]`, `round`. Each present array is applied to its store. Positions in `player[]` and `vehicle[]` are rebased through `pn()`; `objects[]` goes through its own handler.
- The client applies updates directly; I did not find an explicit interpolation buffer for remote players in the sampled code. A `lerp`/`slerp` pass exists (31 `lerp`, 8 `slerp` in the bundle) but its consumer wasn't traced. Treat remote-player smoothing as **unverified**.

### 4.4 What the mock does

- `game/server/main.js` is a scripted onboarding server, not a simulation.
- It handles: `auth_authorize` (accepts any token), `client_choose_role` (fires the onboarding burst: `client_handshake`, `auth_authorized`, `bar_fetch`, `textdraw_fetch`, `vehicles_fetch` (one car), `indicator_fetch`, `player_setup`, `teams_fetch` (two teams), `map_fetch` (lobby, `heightmap` path), and an initial `game_tick`), `player_load` (ack only), `player_spawn` (acks, then replies after 300 ms with `spawned: true`), and `player_update` (stores `moving[4]` and `theta`).
- `game_tick` is emitted every **150 ms**. Once spawned, it echoes the last `moving` and `theta` for the one player. No physics, no other players, no vehicle motion, no chat, no shooting.
- Defaults: spawn at `(-28.65, 13.57, 18.06)`, one car at `(-38.6, 14.0, 2.1)`, `serverWorldOrigin = (0,0,0)`.
- Engine.IO pings every 25 s, terminating after a 20 s pong timeout.

Gaps to be aware of:

- It doesn't implement **Socket.IO binary attachments** (`45`/`451-[...]` followed by binary frames). If the client's binary `player_update` path is active, the mock will mis-parse those frames. Confirm with the mock's `UNHANDLED` log output.
- `player_update` positions are accepted from the client and not validated or re-broadcast. Positions are **client-authoritative** in the client protocol (the client sends its own pose).
- `player_spawn` is answered by the server with the client's requested position unchanged.

---

## 5. Clean-room rebuild blueprint

Ground rules before you start:

- Don't copy `bundle.js`, `code/`, `assets/`, or the `.tjs.sea` / `.glb` models, textures, and music. Those are the original author's work. The repo's own README says so. Build your own assets, or use open-licensed ones with recorded licences.
- Don't depend on `elsrv.hop.earth`, `assets.bad.city`, or the original auth host. Those are someone else's services. Use public DEM and OSM sources you're allowed to use, with the attribution each requires (OpenStreetMap ODbL, Copernicus DEM, AWS Terrain Tiles, etc.). Check each dataset's current licence yourself.
- Respect tile-server usage policies. Don't pull from `tile.openstreetmap.org` in production. Self-host extracts or use a PMTiles file.

### 5.1 Stack

| Concern | Recommended | Why |
|---|---|---|
| Build | Vite + TypeScript | Fast dev server, worker bundling via `new Worker(new URL(..., import.meta.url))` |
| Rendering | three.js (WebGL 2) | Mature; `InstancedMesh`, `BatchedMesh`, `LOD`, shadows |
| Physics | **Rapier** (`@dimforge/rapier3d-compat`), in a Worker | Heightfield and trimesh colliders, `DynamicRayCastVehicleController`. Alternative: cannon-es `RaycastVehicle` (simpler, less accurate). |
| Vector map data | **PMTiles** (Protomaps planet or regional extract) + `pmtiles` JS + `@mapbox/vector-tile` + `pbf`, parsed in a Worker | Single-file, HTTP range-request, no tile server. Highways and buildings from OSM-derived MVT. |
| Elevation | **Terrarium/Terrain-RGB PNG** tiles (AWS Terrain Tiles or self-hosted Copernicus DEM converted to Terrarium), decoded in a Worker via `OffscreenCanvas`/`createImageBitmap` | Standard, decodable on any client. Avoid LERC unless you control the encoder. |
| Triangulation | `earcut` for polygons (buildings, areas); your own ribbon builder for roads | Small, proven |
| Projection | `proj4` only at build time; runtime uses your own Web Mercator functions in doubles | Avoids per-frame library cost |
| Networking | WebSocket with a binary frame (own format, or MessagePack) plus JSON for control events. Use `ws` on Node, or uWebSockets.js for scale. | Keeps the hot path small; you control framing |
| Multiplayer framework (optional) | Colyseus, or a plain authoritative room loop | Saves time on rooms and reconnects |
| Audio | Web Audio API: engine as a pitch-shifted loop or granular synth (`AudioBufferSourceNode` + `GainNode`) | Enough for a driving game |
| Tests | Vitest for maths and parsers; Playwright for smoke tests; a headless perf script that drives a fixed route | Catches precision and streaming regressions early |

If you need cross-origin isolation for `SharedArrayBuffer`, serve `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp`, or design around `postMessage` with transferables (the approach the original client mostly uses).

### 5.2 Roadmap

**M0: Foundations (1–2 weeks).** Vite + TS + three.js scaffold. Flat ground. Keyboard camera. Fixed-timestep loop (60 Hz) with render interpolation. Floating-origin skeleton with a test that moves the camera 100 km and checks vertex jitter.

**M1: Vehicle on flat ground (1–2 weeks).** Rapier world in a Worker. `DynamicRayCastVehicleController` with four wheels. Tune suspension, `frictionSlip`, and engine force. Expose a small state snapshot (position, rotation, wheel contacts) to the main thread via a transferable `Float64Array`. Add reset-to-road (raycast down, place upright).

**M2: DEM streaming (2–3 weeks).** Quadtree of Web Mercator tiles around the car. Load Terrarium PNGs in a Worker, convert to float heights, build grid geometry (513×513 is a reasonable start) with skirts for seams. Build a Rapier heightfield collider only for chunks within ~500 m of the car, and remove colliders as the car leaves. Measure load latency and cache results (`Cache` API, plus an LRU in memory).

**M3: Roads from PMTiles (2–3 weeks).** Query `highway=*` lines per tile in the Worker. Project to metres, subtract the chunk origin, and resample to ~2 m. Offset to lane edges and extrude ribbons. Drape vertices on the DEM (sample height, smooth, add a small lift). Texture with a lane-marking atlas, using distance along the road as UV v. Carve road polygons out of terrain with a per-chunk mask texture.

**M4: Buildings and props (2 weeks).** Extrude building footprints (`earcut`) using `height` or `building:levels × 3 m`. Merge per-tile geometry into `BatchedMesh`. LOD in three levels (full, simplified, billboard or none). Trimesh colliders only for buildings adjacent to the road; use boxes elsewhere.

**M5: Floating origin and precision (1 week, but do it early).** Keep a double-precision world position on the CPU. Each frame, if the camera is more than ~1–2 km from the origin, shift the origin to the camera and rebase all scene nodes and physics bodies by the same offset. Write an automated test that drives 50 km and checks that the car's physics and visual positions match.

**M6: Networking (2–3 weeks).** Define the protocol first (JSON schema plus binary frame layout, versioned). Client sends inputs (throttle, brake, steer, handbrake, sequence number) at 30–60 Hz. Server runs the same Rapier code (headless) at a fixed tick, returns authoritative snapshots at 20–30 Hz with tick IDs. Client does snapshot interpolation for remote cars (~100 ms buffer) and reconciles its own car by replaying unacknowledged inputs. Reject client-supplied positions; validate speed and jumps server-side.

**M7: Polish and performance (ongoing).** Draw-call budget (aim <500 per frame). Quality presets (pixel ratio, shadow map size, LOD distances). Audio. Mobile input. Budget per frame: physics step < 3 ms, streaming work off the main thread.

### 5.3 What to deliberately do differently from the reference

- **Authoritative server simulation.** The reference client publishes its own pose, and the mock echoes it. For an open-source game, send inputs and simulate on the server, or at least validate poses.
- **One protocol, versioned.** The reference mixes JSON events with an undocumented binary variant. Pick one framing and document it.
- **Real, tested worker contracts.** Several workers are missing or misnamed in the reference. Put every worker behind a typed message schema with a `ready` handshake and a timeout that reports failure.
- **Attribution in code, not just HTML.** Keep a dataset manifest with source, licence, and attribution strings, and render them from that single source.

---

## 6. What I could not verify (and how to check)

- **The real backend.** No server code exists besides the mock. The protocol above is what the client expects, not what the server does.
- **Missing workers.** `trafficWorker.js`, `mathsWorker.js`, and the `threeWorker` script are referenced but absent. To confirm the failure mode, run the client with devtools open and watch for worker `error` events.
- **Exact three.js version.** Not recoverable from the minified bundle.
- **Where LERC decoding runs.** Traced to the decoder module but not to its caller's thread.
- **Road source.** The client receives road polylines per tile. Whether they originate from OSM on the server side is not visible from the client.
- **Remote-player interpolation.** A `lerp`/`slerp` path exists, but I did not trace its consumer.
- **The join flow URL.** `front.js` sends `http://localhost:8003`. Verify the port the client actually connects to by running the mock and reading its log.
- **The `.tjs.sea` format.** Header recognised; payload not decoded.

Suggested first checks, in order: (1) run `node game/server/main.js 8003` after `npm i ws`, then load the client and read the mock log; (2) open devtools and list worker creation errors; (3) capture a `player_update` frame and confirm whether it's JSON or binary.
