aF();
Mc();
Ac();
jr = "route";
kr = "raceRouteEncoded";
fB = class {
    constructor(d) {
        this.Ma = d;
        this.active = !1;
        this.A = this.N = this.B = this.Il = this.D = this.routeDetails = this.routeHints = this.P = this.routeCoords = this.C = this.K = this.J = this.pointB = this.pointA = null;
        this.X = !1
    }
    get map() {
        return this.Ma.map
    }
    start() {
        this.active = !0;
        this.clear();
        this.N = d => this.Qa(d);
        this.map.on("click", this.N)
    }
    stop() {
        this.active = !1;
        this.N && (this.map.off("click", this.N),
        this.N = null)
    }
    clear() {
        this.J && (this.map.removeLayer(this.J),
        this.J = null);
        this.K && (this.map.removeLayer(this.K),
        this.K = null);
        this.C && (this.map.removeLayer(this.C),
        this.C = null);
        this.A && (this.map.removeLayer(this.A),
        this.A = null);
        this.B = this.Il = this.D = this.routeHints = this.P = this.routeCoords = this.pointB = this.pointA = null;
        this.Ma && this.Ma.gw && this.Ma.gw(null);
        this.Y(null);
        this.X = !1
    }
    Y(d) {
        this.routeDetails = d || null;
        this.Ma && this.Ma.K7 && this.Ma.K7(this.routeDetails)
    }
    ra(d) {
        this.pointA = d;
        this.J && this.map.removeLayer(this.J);
        this.J = If.circleMarker(d, {
            radius: 10,
            color: "#00ff00",
            fillColor: "#00ff00",
            fillOpacity: .8,
            weight: 2
        }).addTo(this.map).bindTooltip("START", {
            permanent: !0,
            direction: "right"
        })
    }
    oa(d) {
        this.pointB = d;
        this.K && this.map.removeLayer(this.K);
        this.K = If.circleMarker(d, {
            radius: 10,
            color: "#ff0000",
            fillColor: "#ff0000",
            fillOpacity: .8,
            weight: 2
        }).addTo(this.map).bindTooltip("FINISH", {
            permanent: !0,
            direction: "right"
        })
    }
    Qa(d) {
        this.active && ((d = [d.latlng.lat, d.latlng.lng],
        this.pointA) ? this.pointB || (this.oa(d),
        this.Da()) : (this.ra(d),
        this.Ma && this.Ma.rk && this.Ma.rk("pickFinish")))
    }
    Da() {
        var d = this;
        my(function*() {
            var [e,k] = d.pointA
              , [l,m] = d.pointB;
            try {
                let M = yield(yield fetch(`https://router.project-osrm.org/route/v1/driving/${k},${e};${m},${l}?overview=full&geometries=geojson&steps=true`)).json();
                if ("Ok" !== M.code || !M.routes || !M.routes.length)
                    return console.warn("[RaceRoute] No route found", M),
                    null;
                let O = M.routes[0]
                  , Q = O.geometry.coordinates;
                let R = O && Array.isArray(O.legs) ? O.legs : []
                  , S = O && O.geometry && Array.isArray(O.geometry.coordinates) ? O.geometry.coordinates : []
                  , W = []
                  , ba = 0;
                for (let Z = 0; Z < R.length; Z++) {
                    let ka = R[Z]
                      , qa = ka && Array.isArray(ka.steps) ? ka.steps : [];
                    for (let ya = 0; ya < qa.length; ya++) {
                        let ja = qa[ya];
                        a: {
                            if (!ja || "object" !== typeof ja) {
                                var n = null;
                                break a
                            }
                            let va = ja.maneuver && "object" === typeof ja.maneuver ? ja.maneuver : {}
                              , Ba = "string" === typeof va.type ? va.type.trim() : ""
                              , Ja = "string" === typeof va.modifier ? va.modifier.trim() : ""
                              , Ta = cB(ja.name);
                            var q = [];
                            Ba && q.push(Ba);
                            Ja && q.push(Ja);
                            Ta && q.push("on " + Ta);
                            n = q.length ? q.join(" ") : null
                        }
                        q = n;
                        if (!q)
                            continue;
                        let wa = Number.isFinite(ja.duration) ? ja.duration : 0
                          , xa = mZ(S, ja && ja.maneuver ? ja.maneuver.location : null, ba);
                        ba = xa;
                        W.push({
                            text: q,
                            durationMs: Math.max(1e3, Math.round(1e3 * wa)),
                            routeIndex: xa
                        })
                    }
                }
                var E = W;
                let ca = M && Array.isArray(M.waypoints) ? M.waypoints : []
                  , fa = ca[0] ? cB(ca[0].name) : null
                  , la = ca[ca.length - 1] ? cB(ca[ca.length - 1].name) : null;
                var F = O && O.distance;
                var H = {
                    length: !Number.isFinite(F) || F <= 0 ? "-" : F < 1e3 ? Math.round(F) + " m" : (F / 1e3).toFixed(2) + " km",
                    weather: "Very good",
                    surface: "Asphalt",
                    elevation: "42 m",
                    startStreet: fa,
                    endStreet: la
                };
                d.P = Q;
                d.routeHints = E;
                d.D = dB(H, d.pointA, d.pointB);
                d.Y(H);
                d.ma(Q);
                return Q
            } catch (M) {
                return console.error("[RaceRoute] Failed to fetch route", M),
                null
            }
        })
    }
    Eb(d) {
        d && "undefined" !== typeof globalThis && (globalThis[kr] = d)
    }
    Esa(d) {
        if (!this.X && (d = (void 0 === d ? null : d) || eB()))
            if (wK(d))
                this.hb(d);
            else {
                if (d)
                    try {
                        let k = (d + "=".repeat((4 - d.length % 4) % 4)).replace(/-/g, "+").replace(/_/g, "/");
                        var e = JSON.parse(atob(k))
                    } catch (k) {
                        e = null
                    }
                else
                    e = null;
                e && Array.isArray(e.coords) && e.coords.length >= 2 && this.aa(e, null)
            }
    }
    hb(d) {
        var e = this;
        my(function*() {
            var k = yield e.Pa(d);
            if (!k || !Array.isArray(k.coords) || k.coords.length < 2)
                return !1;
            e.aa(k, d);
            return !0
        })
    }
    aa(d, e) {
        e = void 0 === e ? null : e;
        var k = d.coords[0]
          , l = d.coords[d.coords.length - 1];
        k = Array.isArray(d.pointA) && 2 === d.pointA.length ? d.pointA : [k[1], k[0]];
        l = Array.isArray(d.pointB) && 2 === d.pointB.length ? d.pointB : [l[1], l[0]];
        var m = d.details && "object" === typeof d.details ? d.details : null
          , n = Array.isArray(d.routeHints) ? d.routeHints : Array.isArray(d.routeSteps) ? d.routeSteps : [];
        this.ra(k);
        this.oa(l);
        this.Y(m);
        this.routeHints = n;
        this.D = d.name || dB(m, k, l);
        e && (this.Il = e);
        this.B = this.B || vK();
        this.ma(d.coords);
        this.X = !0;
        this.Ma && this.Ma.rk && this.Ma.rk("ready")
    }
    ma(d) {
        this.C && this.map.removeLayer(this.C);
        this.P = d;
        this.routeCoords = d = d.map(e => [e[1], e[0]]);
        this.C = If.polyline(d, {
            color: "#ff6600",
            weight: 5,
            opacity: .85,
            dashArray: "10, 6"
        }).addTo(this.map);
        this.map.fitBounds(this.C.getBounds(), {
            padding: [40, 40]
        });
        this.stop();
        this.zb();
        this.Ma && this.Ma.rk && this.Ma.rk("ready")
    }
    zb() {
        this.A && this.map.removeLayer(this.A);
        var d = document.createElement("div");
        d.innerHTML = '<div>\n      <a class="action-link" href="#" style="font-weight:bold;color:#ff6600;">START&nbsp;RACE</a>\n      <a href="#" class="action-link" data-action="cancel" style="position:absolute;top:8px;right:13px;font-weight:bold;font-size:14px">x</a>\n    </div>';
        d.querySelector('[data-action="cancel"]').addEventListener("click", e => {
            e.preventDefault();
            this.map.removeLayer(this.A);
            this.A = null
        }
        );
        d.querySelector("a:not([data-action])").addEventListener("click", e => {
            e.preventDefault();
            this.Ly()
        }
        );
        d = If.popup({
            closeButton: !1
        }).setContent(d);
        this.A = If.marker(this.pointA).bindPopup(d).addTo(this.map).openPopup()
    }
    Ly() {
        if (this.pointA && this.routeCoords && !(this.routeCoords.length < 2)) {
            this.A && (this.map.removeLayer(this.A),
            this.A = null);
            this.Ma.W2("terrain", this.pointA);
            this.Ma.tA();
            var d = !!this.Il
              , e = d ? this.B || vK() : null;
            this.B = e || null;
            Ra.emit("raceBegin", this.routeCoords, this.routeHints, {
                shortCode: this.Il,
                name: this.D,
                serverHash: e,
                serverAuthoritative: !(!d || !e)
            })
        }
    }
    PF() {
        return !!(this.pointA && this.pointB && this.C)
    }
    RO() {
        var d = this;
        return my(function*() {
            if ("undefined" === typeof window || !d.PF())
                return null;
            try {
                if (d.Il)
                    return d.ha(d.Il, d.B);
                let e = d.Aa();
                if (!e)
                    return null;
                let k = yield d.T("player/race-share", e)
                  , l = k && k.route && k.route.shortCode;
                if (!l)
                    return null;
                d.Il = l;
                d.B = k && k.route ? k.route.serverHash : null;
                d.D = k.route.name || d.D;
                d.Eb(l);
                return d.ha(l, d.B)
            } catch (e) {
                return console.error("[RaceRoute] Failed to get share URL", e),
                null
            }
        })
    }
    Aa() {
        if (!this.pointA || !this.pointB)
            return null;
        var d = Array.isArray(this.P) ? this.P : [];
        if (d.length < 2)
            return null;
        var e = Array.isArray(this.routeHints) ? this.routeHints : []
          , k = e.length || Math.max(0, d.length - 1)
          , l = Ka.game && Ka.game.player ? Ka.game.player.uuid : null;
        return {
            name: this.D || dB(this.routeDetails, this.pointA, this.pointB),
            pointA: this.pointA,
            pointB: this.pointB,
            routeCoords: d,
            routeDetails: this.routeDetails,
            routeSteps: e,
            routeSegmentsCount: k,
            hostUuid: l,
            maxPlayers: 16
        }
    }
    ha(d, e) {
        e = void 0 === e ? null : e;
        if ("undefined" === typeof window || !d)
            return null;
        var k = new URL(window.location.href);
        k.searchParams.set(jr, d);
        e && k.searchParams.set("server", e);
        return k.toString()
    }
    Pa(d) {
        var e = this;
        return my(function*() {
            try {
                let[k,l] = yield Promise.all([e.T("player/race-fetch", {
                    shortCode: d
                }), e.T("player/race-leaderboard", {
                    shortCode: d
                })]);
                if (!k || !k.route)
                    return null;
                let m = l && Array.isArray(l.leaderboard) ? l.leaderboard : [];
                e.Ma && e.Ma.gw && e.Ma.gw(m);
                return {
                    name: k.route.name,
                    pointA: k.route.pointA,
                    pointB: k.route.pointB,
                    coords: k.route.coords,
                    details: k.route.details,
                    routeSteps: k.route.routeSteps
                }
            } catch (k) {
                return console.error("[RaceRoute] Failed to fetch route by short code", k),
                null
            }
        })
    }
    JR() {
        var d = this;
        return my(function*() {
            var e = d.Il || eB();
            if (!e || !wK(e))
                return null;
            try {
                let k = yield d.T("player/race-leaderboard", {
                    shortCode: e
                })
                  , l = k && Array.isArray(k.leaderboard) ? k.leaderboard : [];
                d.Ma && d.Ma.gw && d.Ma.gw(l);
                return l
            } catch (k) {
                return console.error("[RaceRoute] Failed to refresh race leaderboard", k),
                null
            }
        })
    }
    T(d, e) {
        return my(function*() {
            return (Ka.ca.kb.Vi ? yield Ka.ca.kb.Vi(d, {
                body: e
            }) : yield fetch("/api/" + d, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify(e)
            })).json()
        })
    }
    reset() {
        this.stop();
        this.clear();
        "undefined" !== typeof globalThis && delete globalThis[kr];
        if ("undefined" !== typeof window)
            try {
                let d = new URL(window.location.href);
                d.searchParams.has(jr) && (d.searchParams.delete(jr),
                window.history.replaceState({
                    path: d.toString()
                }, "", d.toString()))
            } catch (d) {
                console.error("[RaceRoute] Failed to clear route query param", d)
            }
    }
}
;
oZ()