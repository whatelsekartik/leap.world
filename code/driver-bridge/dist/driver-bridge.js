(function(k, l) {
    "object" === typeof d && "undefined" !== typeof e ? l(d) : "function" === typeof define && define.uAa ? define(["exports"], l) : (k = "undefined" !== typeof globalThis ? globalThis : k || self,
    l(k.DriverBridge = {}))
}
)(d, function(k) {
    var l = "Player left;Player was inactive;Player was kicked;Server is full;Server restarted;Server is closing".split(";")
      , m = {
        Account: {
            Type: {
                GHOST: 0,
                FULL: 1,
                zxa: 2
            }
        },
        Fxa: {
            nza: 0
        },
        Disconnect: {
            Reason: {
                EXIT: 0,
                AFK: 1,
                KICK: 2,
                FULL: 3,
                RECONNECT: 4,
                CLOSING: 5
            },
            ReasonText: l,
            Xra: function(ba) {
                return l[ba]
            }
        },
        State: {
            STATE_IDLE: 0,
            STATE_WALKING: 1,
            STATE_RUNNING: 2,
            Lh: 3,
            STATE_ENTERING_CAR: 4,
            STATE_DRIVING: 5,
            STATE_PASSENGER: 6,
            STATE_LEAVING_CAR: 7,
            STATE_KILLED: 8,
            KJ: 9
        },
        Hza: 18
    };
    class n {
        constructor() {
            this.A = new Map([["OWNER", "owner"], ["DEVELOPER", "developer"], ["GUEST", "guest"], ["PLAYER", "player"]]);
            this.B = [...this.A.values()]
        }
        get(ba) {
            return this.A.get(ba)
        }
        set(ba, ca) {
            return this.A.set(ba, ca)
        }
        values() {
            return this.B
        }
    }
    var q = {
        Qya: new n
    };
    m = {
        Networking: {
            Events: {
                Auth: {
                    EVENT_IDENTIFY: "auth_identify",
                    EVENT_ERROR: "auth_error",
                    EVENT_SUCCESS: "auth_success",
                    EVENT_AUTHORIZE: "auth_authorize",
                    EVENT_AUTHORIZED: "auth_authorized"
                },
                Chat: {
                    EVENT_RECEIVE: "chat_receive",
                    EVENT_SEND: "chat_send",
                    EVENT_ANNOUNCE: "chat_announce",
                    C$: "flash_message"
                },
                Map: {
                    EVENT_FETCH: "map_fetch",
                    EVENT_REQUEST: "map_request",
                    EVENT_SERVE: "map_serve",
                    EVENT_UPDATE: "map_update"
                },
                Player: {
                    EVENT_LOAD: "player_load",
                    EVENT_SETUP: "player_setup",
                    EVENT_SPAWN: "player_spawn",
                    EVENT_CONNECTED: "player_connected",
                    EVENT_DISCONNECT: "player_disconnect",
                    EVENT_UPDATE: "player_update",
                    EVENT_SHOOT: "player_shoot",
                    LU: "player_shoot_object",
                    EVENT_SHOOT_PLAYER: "player_shoot_player",
                    EVENT_KILL_PLAYER: "player_kill_player",
                    EVENT_FETCH: "players_fetch",
                    EVENT_REMOVE_ALL: "players_remove",
                    EVENT_UPDATE_ALL: "players_update",
                    EVENT_RESET_ALL: "players_reset",
                    EVENT_VEHICLE_ENTER: "player_vehicle_enter",
                    EVENT_VEHICLE_ENTERED: "player_vehicle_entered",
                    EVENT_VEHICLE_EXIT: "player_vehicle_exit",
                    EVENT_VEHICLE_EXITED: "player_vehicle_exited",
                    E$: "EVENT_PRIMARY_ACTION",
                    F$: "EVENT_SECONDARY_ACTION",
                    D$: "player_play_sound",
                    EVENT_TELEPORT_REQ: "player_teleport_req"
                },
                Room: {
                    EVENT_ROOM_LIST: "room_list"
                },
                Server: {
                    EVENT_CONNECTED: "server_connected"
                },
                Team: {
                    EVENT_ADD_PLAYER: "team_add_player",
                    EVENT_REMOVE_PLAYER: "team_remove_player",
                    EVENT_UPDATE: "team_update",
                    EVENT_FETCH: "teams_fetch",
                    EVENT_REMOVE_ALL: "teams_remove",
                    EVENT_UPDATE_ALL: "teams_update",
                    EVENT_RESET_ALL: "teams_reset"
                },
                Vehicle: {
                    Tn: "vehicle_create",
                    EVENT_UPDATE: "vehicle_update",
                    EVENT_FETCH: "vehicles_fetch",
                    EVENT_REMOVE_ALL: "vehicles_remove",
                    EVENT_UPDATE_ALL: "vehicles_update",
                    EVENT_RESET_ALL: "vehicles_reset"
                },
                Client: {
                    CHOOSE_ROLE: "client_choose_role",
                    EVENT_HANDSHAKE: "client_handshake"
                },
                Editor: {
                    EVENT_CONNECTED: "editor_connected",
                    EVENT_CREATE_OBJECT: "editor_create_object",
                    EVENT_UPDATE_OBJECT: "editor_update_object",
                    kya: "editor_update_script",
                    jya: "editor_update_assets",
                    EVENT_REMOVE_OBJECT: "editor_remove_object",
                    EVENT_ADD_TILE: "editor_add_tile",
                    EVENT_REMOVE_TILE: "editor_remove_tile",
                    EVENT_UPDATE_TERRAIN: "editor_update_terrain",
                    EVENT_MAP_SYNC: "editor_map_sync"
                },
                If: {
                    EVENT_FETCH: "indicator_fetch",
                    Tn: "indicator_create",
                    EVENT_UPDATE: "indicator_update",
                    Lw: "indicator_remove",
                    EVENT_REMOVE_ALL: "indicator_remove_all"
                },
                Xs: {
                    EVENT_FETCH: "bar_fetch",
                    Tn: "bar_create",
                    EVENT_UPDATE: "bar_update",
                    Lw: "bar_remove",
                    EVENT_REMOVE_ALL: "bar_remove_all"
                },
                nt: {
                    EVENT_FETCH: "textdraw_fetch",
                    Tn: "textdraw_create",
                    EVENT_UPDATE: "textdraw_update",
                    Lw: "textdraw_remove",
                    EVENT_REMOVE_ALL: "textdraw_remove_all"
                },
                EVENT_RESTART: "game_restart",
                EVENT_TICK: "game_tick",
                EVENT_FULL: "game_full",
                EVENT_RECONNECT: "game_reconnect",
                EVENT_PING: "game_ping"
            },
            Type: {
                PLAYER: "type_player",
                AUTH: "type_auth"
            }
        },
        Player: m,
        Game: {},
        Round: {
            State: {
                STATE_STOPPED: 0,
                STATE_TIMEOUT: 1,
                STATE_STARTED: 2,
                STATE_FINISHED: 3
            }
        },
        Utils: {
            bi: function() {
                var ba = Date.now();
                return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(ca) {
                    var fa = (ba + 16 * Math.random()) % 16 | 0;
                    ba = Math.floor(ba / 16);
                    return ("x" == ca ? fa : 3 & fa | 8).toString(16)
                })
            }
        },
        Vehicle: {
            Type: {
                Car: "Car"
            }
        },
        Client: {
            Baa: {
                PLAYER: "PLAYER",
                hya: "EDITOR"
            }
        },
        Editor: q,
        If: {
            Type: {
                d$: "Checkpoint",
                yaa: "RaceCheckpoint",
                Zw: "Pickup",
                CJ: "PICKUP_FROM_OBJECT"
            },
            Zw: {
                Type: {
                    Zya: "PICKUP_TYPE_PICKABLE",
                    lV: "PICKUP_TYPE_PICKABLE_NO_GLOW",
                    vza: "PICKUP_TYPE_STATIC",
                    CV: "PICKUP_TYPE_STATIC_NO_GLOW"
                }
            }
        },
        Xs: {
            Type: {
                dza: "Progress"
            },
            Gxa: {
                Vd: "left",
                Gza: "top",
                Mxa: "center",
                ud: "right",
                XB: "bottom"
            }
        },
        nt: {
            Type: {
                Kza: "Text2D",
                Lza: "Text3D"
            }
        }
    };
    q = m.Networking;
    var E = m.Player
      , F = m.Game
      , H = m.Round
      , M = m.Utils
      , O = m.Vehicle
      , Q = m.Client
      , R = m.Editor
      , S = m.If
      , W = m.nt;
    k.Xs = m.Xs;
    k.Client = Q;
    k.Editor = R;
    k.Game = F;
    k.If = S;
    k.Networking = q;
    k.Player = E;
    k.Round = H;
    k.nt = W;
    k.Utils = M;
    k.Vehicle = O;
    k.default = m;
    Object.defineProperty(k, "__esModule", {
        value: !0
    })
})