const { WebSocketServer } = require('ws');
const crypto = require('crypto');

const PORT = process.argv[2] ? parseInt(process.argv[2], 10) : 8080;
const PING_INTERVAL = 25000;
const PING_TIMEOUT = 20000;
const NS = '/player';
const TICK_MS = 150;

function genId(len = 20) {
  return crypto.randomBytes(Math.ceil(len * 0.75)).toString('base64')
    .replace(/[+/=]/g, '')
    .slice(0, len);
}
function genUuid(len = 6) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
  let s = '';
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}
function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

const wss = new WebSocketServer({ port: PORT });
console.log(`[mock] listening on ws://localhost:${PORT}/socket.io/?EIO=4&transport=websocket`);

wss.on('connection', (ws) => {
  const sid = genId();
  console.log(`[mock] engine.io open sid=${sid}`);

  let pingTimer = null;
  let tickTimer = null;
  let awaitingPong = false;
  let playerUuid = null;
  let team = null;
  let spawned = false;

  const skin = {
    type: 'actor', modelClass: 'soldier',
    content: { src: '20f6608cdad5b063-michael_teen.glb', body: 'michael_teen' },
    physics: { enable: true }, scale: [1, 1, 1]
  };
  const vehicleUuid = genUuid();
  let lastMoving = [false, false, false, false];
  let lastTheta = 0;

  const send = (raw) => {
    console.log('>>', raw.length > 200 ? raw.slice(0, 200) + '…' : raw);
    ws.send(raw);
  };

  const eioOpen = () => send('0' + JSON.stringify({
    sid, upgrades: [], pingInterval: PING_INTERVAL, pingTimeout: PING_TIMEOUT, maxPayload: 2000000
  }));

  const emit = (event, payload) => {
    const args = payload === undefined ? [event] : [event, payload];
    send('42' + NS + ',' + JSON.stringify(args));
  };
  const connectNs = (nsSid) => send('40' + NS + ',' + JSON.stringify({ sid: nsSid }));
  const ack = (ackId, payload) => {
    if (!ackId) return;
    send('43' + NS + ',' + ackId + JSON.stringify([payload === undefined ? null : payload]));
  };

  const startPing = () => {
    pingTimer = setInterval(() => {
      if (awaitingPong) {
        console.log(`[mock] ping timeout, closing sid=${sid}`);
        ws.terminate();
        return;
      }
      awaitingPong = true;
      send('2');
    }, PING_INTERVAL);
  };

  const startTickLoop = () => {
    if (tickTimer) return;
    tickTimer = setInterval(() => {
      // once spawned, keep echoing the player's last known input so the
      // world state stays "alive"
      if (spawned) {
        emit('game_tick', {
          player: [{ uuid: playerUuid, moving: lastMoving, theta: lastTheta }]
        });
      } else {
        emit('game_tick', {});
      }
    }, TICK_MS);
  };

  eioOpen();

  ws.on('message', (data) => {
    const raw = data.toString();
    console.log('<<', raw.length > 200 ? raw.slice(0, 200) + '…' : raw);

    if (raw === '3') { // pong
      awaitingPong = false;
      return;
    }

    if (raw.startsWith('40' + NS + ',') || raw === '40' + NS) {
      const nsSid = genId();
      connectNs(nsSid);
      startPing();
      return;
    }

    const evtMatch = raw.match(/^42(\/[^,]+),(\d*)(.*)$/s);
    if (evtMatch) {
      const [, ns, ackId, jsonPart] = evtMatch;
      if (ns !== NS) {
        console.warn(`[mock] event for unexpected namespace "${ns}", ignoring`);
        return;
      }
      let event, arg;
      try {
        [event, arg] = JSON.parse(jsonPart);
      } catch (e) {
        console.error('[mock] FAILED to parse event JSON:', e.message, '| raw jsonPart:', jsonPart);
        return;
      }
      console.log(`[mock] client event="${event}" ackId=${ackId || 'none'} arg=`, arg);
      try {
        handleClientEvent(event, arg, ackId);
      } catch (e) {
        console.error('[mock] handler threw:', e.stack);
      }
      return;
    }

    if (raw !== '2') {
      console.warn('[mock] UNHANDLED packet, no rule matched:', raw);
    }
  });

  ws.on('close', () => {
    console.log(`[mock] disconnect sid=${sid}`);
    if (pingTimer) clearInterval(pingTimer);
    if (tickTimer) clearInterval(tickTimer);
  });

  // ---- CLIENT -> SERVER events -------------------------------------------
  function handleClientEvent(event, arg, ackId) {
    switch (event) {
      case 'auth_authorize':
        // token accepted unconditionally
        ack(ackId, { authorized: true });
        break;

      case 'client_choose_role':
        ack(ackId, { ok: true });
        // this is the trigger for the whole server-pushed onboarding burst
        pushInitialState().catch((e) => console.error('[mock] initial push failed:', e.stack));
        break;

      case 'player_load':
        ack(ackId, { ok: true });
        console.log('[mock] client reports assets loaded');
        break;

      case 'player_spawn': {
        // this is the REQUEST shape: {worldOrigin, position, rotation, state}
        ack(ackId, { ok: true });
        const pos = arg && arg.position ? arg.position : { x: -28.654, y: 13.565, z: 18.06 };
        const rot = arg && arg.rotation ? arg.rotation : { x: 0, y: 0, z: 0 };
        respondSpawn(pos, rot).catch((e) => console.error('[mock] spawn response failed:', e.stack));
        break;
      }

      case 'player_update':
        ack(ackId, { ok: true });
        if (arg) {
          if (arg.moving) lastMoving = arg.moving;
          if (typeof arg.theta === 'number') lastTheta = arg.theta;
        }
        break;

      default:
        console.log(`[mock] no handler wired for client event "${event}" — extend handleClientEvent() if needed`);
        ack(ackId, { ok: true });
        break;
    }
  }

  // ---- SERVER -> CLIENT: onboarding burst, fired after client_choose_role
  async function pushInitialState() {
    playerUuid = genUuid();
    team = { uuid: genUuid(), name: 'Rebels' };

    // server assigns identity via client_handshake
    emit('client_handshake', { uuid: playerUuid });

    emit('auth_authorized', {
      uuid: playerUuid, name: 'Escartem', xp: 0, authorized: true,
      position: { x: 0, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 },
      animation: null, primaryAction: null, secondaryAction: null,
      skin: null, vehicle: null, seat: 0, alive: true, armour: 100, hp: 100,
      state: 0, frozen: false, team: null, score: 0, kills: 0, deaths: 0,
      killer: null, spawned: false, aimingAngle: null, theta: 0,
      moving: [false, false, false, false], weapon: 0, inventory: [],
      unoccupiedShare: [], cameraPos: { x: 0, y: 0, z: 0 },
      cameraLookAt: { x: 0, y: 0, z: 0 },
      cameraAnimPos: { from: { x: 0, y: 0, z: 0 }, to: { x: 0, y: 0, z: 0 } },
      cameraAnimLookAt: { from: { x: 0, y: 0, z: 0 }, to: { x: 0, y: 0, z: 0 } },
      cameraMode: '', spectating: false, attachments: [], force: false
    });

    emit('bar_fetch', { bars: [] });
    emit('textdraw_fetch', { textdraws: [] });

    emit('vehicles_fetch', {
      vehicles: [{
        type: 'Car', physicsData: {},
        position: { x: -38.626, y: 14.02, z: 2.138 },
        rotation: { x: 0, y: 0, z: 0 },
        spawn: {
          position: { x: -38.626, y: 14.02, z: 2.138 },
          rotation: { x: 0, y: 0, z: 0 },
          scale: { x: 1, y: 1, z: 1 }
        },
        totalSeats: 3, seats: [], hp: 1000, protection: 18,
        modelClass: 'Car02_Body_LOD2_39of5a', removed: false, alive: true,
        uuid: vehicleUuid, force: false, scale: { x: 1, y: 1, z: 1 }
      }],
      serverWorldOrigin: { x: 0, y: 0, z: 0 }
    });

    emit('indicator_fetch', { indicators: [] });

    const spawnPosF = { x: -28.654306776220544, y: 13.565, z: 18.05993525203454 };
    emit('player_setup', {
      uuid: playerUuid, name: 'Escartem', xp: 0, authorized: true,
      position: spawnPosF, rotation: { x: 0, y: 0, z: 0 },
      animation: null, primaryAction: null, secondaryAction: null, skin,
      vehicle: null, seat: 0, alive: true, armour: 100, hp: 100, state: 0,
      frozen: false, team: team.uuid, score: 0, kills: 0, deaths: 0, killer: null,
      spawned: false, aimingAngle: null, theta: 0, moving: [false, false, false, false],
      weapon: 0, inventory: [], unoccupiedShare: [],
      cameraPos: { x: 0, y: 0, z: 0 }, cameraLookAt: { x: 0, y: 0, z: 0 },
      cameraAnimPos: { from: { x: 0, y: 0, z: 0 }, to: { x: 0, y: 0, z: 0 } },
      cameraAnimLookAt: { from: { x: 0, y: 0, z: 0 }, to: { x: 0, y: 0, z: 0 } },
      cameraMode: '', spectating: false, attachments: [], force: false,
      serverWorldOrigin: { x: 0, y: 0, z: 0 }, worldOrigin: { x: 0, y: 0, z: 0 }
    });

    emit('teams_fetch', {
      teams: [
        { name: 'Rebels', color: { r: 255, g: 0, b: 0, a: 1 }, players: [], score: 0, uuid: team.uuid, force: false },
        { name: 'Enlightened', color: { r: 0, g: 100, b: 255, a: 1 }, players: [], score: 0, uuid: genUuid(), force: false }
      ]
    });

    emit('map_fetch', {
      map: {
        id: 710, name: 'Lobby',
        config: { gravity: 10, enableWater: true, enableTerrain: true },
        background: { type: 'preset', name: 'Day_BlueSky_Nothing' },
        heightmap: 'badassets/mapimg/710/heightmap_5cab1a5f2810.png',
        objects: [], assets: [], terrain: { tiles: {} }, images: [],
        materialManager: { textures: [], materials: [] }
      }
    });

    emit('game_tick', {
      player: [{ team: team.uuid, skin, position: spawnPosF, rotation: { x: 0, y: 0, z: 0 }, uuid: playerUuid }],
      team: [{ players: [playerUuid], uuid: team.uuid }]
    });

    // start the perpetual heartbeat now
    // player_spawn on its own timeline, we just keep ticking meanwhile
    startTickLoop();
  }

  // ---- SERVER -> CLIENT: fired after client sends the player_spawn request
  async function respondSpawn(position, rotation) {
    await sleep(TICK_MS * 2); // small realistic delay before confirming

    emit('player_spawn', {
      uuid: playerUuid, name: 'Escartem', xp: 0, authorized: true,
      position, rotation,
      animation: null, primaryAction: null, secondaryAction: null, skin,
      vehicle: null, seat: 0, alive: true, armour: 100, hp: 100, state: 0,
      frozen: false, team: team.uuid, score: 0, kills: 0, deaths: 0, killer: null,
      spawned: true, aimingAngle: null, theta: 0, moving: [false, false, false, false],
      weapon: 0, inventory: [], unoccupiedShare: [],
      cameraPos: { x: 0, y: 0, z: 0 }, cameraLookAt: { x: 0, y: 0, z: 0 },
      cameraAnimPos: { from: { x: 0, y: 0, z: 0 }, to: { x: 0, y: 0, z: 0 } },
      cameraAnimLookAt: { from: { x: 0, y: 0, z: 0 }, to: { x: 0, y: 0, z: 0 } },
      cameraMode: '', spectating: false, attachments: [], force: true
    });

    spawned = true;

    emit('game_tick', {
      player: [{ spawned: true, force: true, position, rotation, uuid: playerUuid }]
    });
  }
});