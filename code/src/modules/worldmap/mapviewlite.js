aF();
B9();
C9();
D9();
Sf();
oc();
E9();
Ac();
Mc();
F9();
KU();
hZ(If);
gB = new pa;
LU = G9 = class {
    constructor(d) {
        d = void 0 === d ? {} : d;
        Object.assign(this, {
            DS: !0,
            xu: null,
            origin: null,
            radius: null,
            qh: null,
            RQ: null,
            SQ: null,
            bQ: 12,
            bearing: 30
        }, d);
        if (!this.origin || !this.radius || !this.qh)
            throw Error("Invalid origin, radius or projection");
        this.setOrigin(this.origin);
        this.map = null;
        this.zb = [];
        d = ag.KO(this.origin, this.radius);
        this.ad(this.origin, d.fl);
        this.kc = null;
        this.Vb = !0;
        this.Zb = this.aa = this.N = this.Y = null;
        this.ha = "create";
        this.Pa = this.raceLobbyPlayers = this.Jp = this.X = this.D = this.K = null;
        this.Da = this.Qa = this.hb = 0;
        this.A = this.P = this.C = null;
        this.Dd = 0;
        this.Hi = this.gg.bind(this);
        window.addEventListener("resize", this.Hi);
        this.keydown = e => {
            "Escape" === e.key && this.tA()
        }
        ;
        "full" === this.DS ? (this.show(),
        this.HI(!0)) : this.DS ? this.show() : this.Fc();
        window.reopenMapAndRefreshRaceLeaderboard = () => {
            this.show();
            this.HI(!0);
            var e = this.Zb;
            e && e.JR().catch(k => {
                console.error("[front] Failed to refresh race leaderboard after auth", k)
            }
            )
        }
    }
    gw(d) {
        this.Jp = Array.isArray(d) ? d : null;
        this.oa()
    }
    L7(d) {
        d && d.raceMode ? (this.raceLobbyPlayers = (Array.isArray(d.raceLobbyPlayers) ? d.raceLobbyPlayers : []).map(e => ({
            uuid: e && e.uuid ? e.uuid : "",
            name: e && e.name ? e.name : "Unknown",
            onGrid: !(!e || !e.onGrid),
            ready: !(!e || !e.ready)
        })),
        this.Pa = "string" === typeof d.racePhase ? d.racePhase : null,
        this.hb = Number.isFinite(d.raceReadyCount) ? d.raceReadyCount : 0,
        this.Qa = Number.isFinite(d.racePlayersCount) ? d.racePlayersCount : this.raceLobbyPlayers.length,
        this.Da = Number.isFinite(d.raceGridPlayersCount) ? d.raceGridPlayersCount : 0,
        this.Eb(),
        this.oa(),
        this.D && ("ready" === this.ha && (this.X || this.Jp || this.raceLobbyPlayers.length) ? this.D.classList.remove("hide") : this.D.classList.add("hide"))) : (this.Pa = this.raceLobbyPlayers = null,
        this.Da = this.Qa = this.hb = 0,
        this.Eb(),
        this.oa())
    }
    iA() {
        lZ();
        this.J = document.getElementById("map-wrapper");
        this.T = document.getElementById("map-content");
        this.xu = document.getElementById("map-content");
        this.map = If.map(this.xu.id, {
            rotate: !0,
            Vv: {
                Vy: !1,
                position: "bottomleft",
                RE: !1
            },
            bearing: this.bearing,
            compassBearing: !1,
            touchRotate: !1,
            maxZoom: 15
        }).setView(this.origin, this.bQ);
        this.map.attributionControl.setPrefix(!1);
        qZ(this.map, this.xu, () => {}
        );
        If.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>',
            crossOrigin: !0
        }).addTo(this.map);
        this.map.on("click", d => {
            this.ig() || this.rj([d.latlng.lat, d.latlng.lng])
        }
        );
        this.map.on("zoomend", () => {
            this.bQ = this.map.getZoom();
            this.SQ && this.SQ(this.map.getZoom())
        }
        );
        this.map.on("bearing:enabled", () => {
            this.Vb = !0;
            setTimeout( () => {
                this.map.lj(180 * -this.bearing / Math.PI)
            }
            , 100)
        }
        );
        this.map.on("bearing:disabled", () => {
            this.Vb = !1
        }
        );
        this.K = document.createElement("div");
        this.K.className = "map-race-controls";
        this.D = document.createElement("div");
        this.D.className = "map-race-details hide";
        this.K.appendChild(this.D);
        this.B = document.createElement("button");
        this.B.className = "strek-input map-race-btn--primary";
        this.B.addEventListener("click", this.Dg.bind(this));
        this.ma = document.createElement("div");
        this.ma.className = "map-race-buttons-row";
        this.C = document.createElement("button");
        this.C.className = "strek-input map-race-btn--secondary hide";
        this.C.textContent = "Share race";
        this.C.addEventListener("click", this.Fg.bind(this));
        this.P = document.createElement("button");
        this.P.className = "strek-input map-race-btn--secondary map-race-btn--danger hide";
        this.P.textContent = "Reset Race";
        this.P.addEventListener("click", this.qj.bind(this));
        this.ma.appendChild(this.B);
        this.ma.appendChild(this.C);
        this.ma.appendChild(this.P);
        this.K.appendChild(this.ma);
        this.dc = document.createElement("div");
        this.dc.className = "map-race-donate-row";
        this.dc.innerHTML = '<form action="https://www.paypal.com/donate" method="post" target="_blank">\n<input type="hidden" name="hosted_button_id" value="6W4BHZRUBPXQJ" />\n<input type="image" src="/assets/images/btn_donateCC_LG.webp" width="200" border="0" name="submit" title="PayPal - The safer, easier way to pay online!" alt="Donate with PayPal button" />\n</form>';
        this.K.appendChild(this.dc);
        this.A = document.createElement("button");
        this.A.setAttribute("type", "button");
        this.A.textContent = "X";
        this.A.style.position = "absolute";
        this.A.style.top = "12px";
        this.A.style.right = "12px";
        this.A.style.width = "32px";
        this.A.style.height = "32px";
        this.A.style.zIndex = "1200";
        this.A.style.display = "none";
        this.A.style.border = "1px solid rgba(255,255,255,0.7)";
        this.A.style.borderRadius = "6px";
        this.A.style.background = "rgba(0,0,0,0.6)";
        this.A.style.color = "#fff";
        this.A.style.fontSize = "18px";
        this.A.style.fontWeight = "bold";
        this.A.style.cursor = "pointer";
        this.A.style.lineHeight = "1";
        this.A.addEventListener("mousedown", d => d.stopPropagation());
        this.A.addEventListener("touchstart", d => d.stopPropagation());
        this.A.addEventListener("click", d => {
            d.preventDefault();
            d.stopPropagation();
            this.tA()
        }
        );
        this.J.appendChild(this.K);
        this.J.appendChild(this.A);
        this.rk("create")
    }
    Dg(d) {
        d.stopPropagation();
        if ("ready" === this.ha)
            if ("running" === this.Pa) {
                let e, k;
                null == (e = Ka.game) || null == (k = e.O) || k.Nj("Race already running")
            } else
                this.Zb && this.Zb.Ly();
        else
            "create" === this.ha && this.pI()
    }
    Fg(d) {
        d.stopPropagation();
        this.Zb && this.Zb.PF() && xK({
            title: "Create multiplayer race server?",
            di: "This will launch a new multiplayer server and reload the page.<br/><br/>To test this track without creating a server yet, press <strong>Start Race</strong> first to run it in time attack mode.",
            iM: "Create server",
            YS: "Creating...",
            AA: () => {
                var e = this;
                return my(function*() {
                    var k = yield e.ne();
                    k && setTimeout( () => {
                        xK({
                            title: "Server ready",
                            di: `Share URL:<br/><a href="${k}">${k}</a><br/><br/>Copied to clipboard. Press <strong>Connect to the new server</strong> when you are ready.`,
                            iM: "Connect to the new server",
                            YS: "Connecting...",
                            showCancel: !1,
                            showClose: !1,
                            AA: () => e.pe(k)
                        })
                    }
                    , 0)
                })
            }
        })
    }
    ne() {
        var d = this;
        return my(function*() {
            if (d.Zb && d.C) {
                var e = d.C.textContent;
                d.C.textContent = "Creating...";
                var k = yield d.Zb.RO();
                if (k) {
                    if (navigator.clipboard && navigator.clipboard.writeText)
                        try {
                            document.hasFocus() && (yield navigator.clipboard.writeText(k))
                        } catch (l) {
                            console.warn("[MapView] Clipboard write failed", l)
                        }
                    else {
                        let l = document.createElement("textarea");
                        l.value = k;
                        l.setAttribute("readonly", "readonly");
                        l.style.position = "absolute";
                        l.style.left = "-9999px";
                        document.body.appendChild(l);
                        l.select();
                        document.execCommand("copy");
                        document.body.removeChild(l)
                    }
                    d.C.textContent = e;
                    return k
                }
                d.C.textContent = e
            }
        })
    }
    pe(d) {
        try {
            let e = Ka.ca;
            e && (e.CH = () => {}
            );
            let k = e && e.ka;
            k && k.disconnect()
        } catch (e) {
            console.error("[MapView] Failed to disconnect before race server reload", e)
        }
        window.location.href === d ? window.location.reload() : window.location.assign(d)
    }
    Sua(d) {
        var e = this;
        return my(function*() {
            d && d.stopPropagation && d.stopPropagation();
            if (e.Zb) {
                var k = e.C ? e.C.textContent : "Share race";
                if (!e.C)
                    return (yield e.Zb.RO()) ? e.Zb.Il : void 0;
                e.C.textContent = "Saving...";
                var l = yield e.Zb.RO();
                if (l) {
                    if (navigator.clipboard && navigator.clipboard.writeText)
                        document.hasFocus() && (yield navigator.clipboard.writeText(l));
                    else {
                        let m = document.createElement("textarea");
                        m.value = l;
                        m.setAttribute("readonly", "readonly");
                        m.style.position = "absolute";
                        m.style.left = "-9999px";
                        document.body.appendChild(m);
                        m.select();
                        document.execCommand("copy");
                        document.body.removeChild(m)
                    }
                    e.C.textContent = "Copied";
                    setTimeout( () => {
                        e.C.textContent = k
                    }
                    , 1200);
                    return e.Zb.Il
                }
                e.C.textContent = k
            }
        })
    }
    qj(d) {
        d.stopPropagation();
        Ka.ca.player.s3 ? window.alert("Only registered players can create races.") : (this.Zb && this.Zb.reset(),
        this.rk("create"))
    }
    rk(d) {
        this.ha = d;
        if (this.B) {
            this.B.classList.remove("map-race-btn--pick", "map-race-btn--blink", "map-race-btn--no-pointer");
            this.B.removeAttribute("disabled");
            this.C && this.C.classList.add("hide");
            this.P && this.P.classList.add("hide");
            this.D && this.D.classList.add("hide");
            switch (d) {
            case "pickStart":
                this.B.textContent = "Pick START";
                this.B.setAttribute("disabled", "disabled");
                this.B.classList.add("map-race-btn--pick", "map-race-btn--blink", "map-race-btn--no-pointer");
                break;
            case "pickFinish":
                this.B.textContent = "Pick FINISH";
                this.B.setAttribute("disabled", "disabled");
                this.B.classList.add("map-race-btn--pick", "map-race-btn--blink", "map-race-btn--no-pointer");
                break;
            case "ready":
                this.B.textContent = "Start Race";
                this.B.classList.add("map-race-btn--blink");
                this.C && this.C.classList.remove("hide");
                this.P && this.P.classList.remove("hide");
                this.oa();
                this.D && (this.X || this.Jp || this.raceLobbyPlayers && this.raceLobbyPlayers.length) && this.D.classList.remove("hide");
                break;
            default:
                this.B.textContent = "Create a race"
            }
            this.Eb()
        }
    }
    Eb() {
        this.B && "ready" === this.ha && ("running" === this.Pa ? (this.B.textContent = "Race Running",
        this.B.setAttribute("disabled", "disabled"),
        this.B.classList.remove("map-race-btn--blink"),
        this.B.classList.add("map-race-btn--no-pointer")) : (this.B.textContent = "Start Race",
        this.B.removeAttribute("disabled"),
        this.B.classList.add("map-race-btn--blink"),
        this.B.classList.remove("map-race-btn--no-pointer")))
    }
    K7(d) {
        this.X = d || null;
        this.oa();
        this.D && ("ready" === this.ha && (this.X || this.Jp || this.raceLobbyPlayers && this.raceLobbyPlayers.length) ? this.D.classList.remove("hide") : this.D.classList.add("hide"))
    }
    oa() {
        if (this.D) {
            var d = this.raceLobbyPlayers && this.raceLobbyPlayers.length;
            if (this.X || this.Jp || d) {
                d = this.X || {};
                var e = [];
                this.X && (e.push(["Length", d.length || "-"]),
                e.push(["Weather", d.weather || "-"]),
                e.push(["Surface", d.surface || "-"]),
                e.push(["Elevation", d.elevation || "-"]),
                d.startStreet && e.push(["Start street", d.startStreet]),
                d.endStreet) && e.push(["End street", d.endStreet]);
                d = e.map(q => {
                    var E;
                    [q,E] = q;
                    return `<div class="map-race-details__row"><span class="map-race-details__label">${q}</span><span class="map-race-details__value">${E}</span></div>`
                }
                ).join("");
                e = (this.Jp || []).slice(0, 10);
                e = e.length ? `<div class="map-race-leaderboard"><div class="map-race-leaderboard__title">Leaderboard</div>${e.map( (q, E) => `<div class="map-race-leaderboard__row"><span class="map-race-leaderboard__pos">#${E + 1}</span><span class="map-race-leaderboard__nick">${q.nick || "Unknown"}</span><span class="map-race-leaderboard__time">${this.He(q.bestTimeMs)}</span></div>`).join("")}</div>` : "";
                var k = this.raceLobbyPlayers || []
                  , l = Number.isFinite(this.Qa) ? this.Qa : k.length
                  , m = Number.isFinite(this.hb) ? this.hb : 0
                  , n = Number.isFinite(this.Da) ? this.Da : 0;
                k = k.length ? `<div class="map-race-leaderboard"><div class="map-race-leaderboard__title">Lobby ${m}/${l} ready - ${n}/${l} on grid</div>${k.map( (q, E) => `<div class="map-race-leaderboard__row"><span class="map-race-leaderboard__pos">#${E + 1}</span><span class="map-race-leaderboard__nick">${q.name || "Unknown"}</span><span class="map-race-leaderboard__time">${q.ready ? "READY" : q.onGrid ? "ON GRID" : "MAP VIEW"}</span></div>`).join("")}</div>` : "";
                this.D.innerHTML = "" + d + e + k
            } else
                this.D.innerHTML = ""
        }
    }
    He(d) {
        d = Math.max(0, Math.floor(Number(d) || 0));
        return `${String(Math.floor(d / 6e4)).padStart(2, "0")}:${String(Math.floor(d % 6e4 / 1e3)).padStart(2, "0")}.` + String(d % 1e3).padStart(3, "0")
    }
    ig() {
        return !!this.Zb && (!!this.Zb.active || this.Zb.PF())
    }
    Owa(d) {
        if (!(Ka.time - this.Dd < 22) && (this.Dd = Ka.time,
        this.Sy !== d.matrix.version))
            if (this.Sy = d.matrix.version,
            d = tZ(d, this.origin, this.qh.swa, this.map.getZoom()),
            this.Aa) {
                this.bearing !== d.rot && (this.bearing = d.rot,
                this.Vb) && this.map.lj(180 * -this.bearing / Math.PI);
                let e = Math.round(1e5 * d.QZ.geometry.coordinates[1][1]) / 1e5
                  , k = Math.round(1e5 * d.QZ.geometry.coordinates[1][0]) / 1e5;
                this.ag === e && this.bg === k || (this.ag = e,
                this.bg = k,
                this.map.panTo([e, k], {
                    animate: !1
                }));
                this.Ge(d.geometry.coordinates.map(l => [l[1], l[0]]))
            } else
                this.Y ? this.Y.setLatLngs(d.geometry.coordinates.map(e => [e[1], e[0]])) : this.Y = If.polygon(d.geometry.coordinates.map(e => [e[1], e[0]]), {
                    color: "#000000",
                    fillColor: "#ffffff",
                    fillOpacity: 1,
                    weight: 2,
                    smoothFactor: 1
                }).addTo(this.map)
    }
    me() {
        if (!this.N && this.map && this.xu) {
            var d = document.createElement("canvas");
            d.className = "map-pos-marker-canvas";
            d.style.position = "absolute";
            d.style.top = "0";
            d.style.left = "0";
            d.style.pointerEvents = "none";
            d.style.zIndex = "500";
            this.xu.appendChild(d);
            this.N = d;
            this.aa = d.getContext("2d");
            this.Qc();
            this.map.on("resize", this.Qc, this)
        }
    }
    Qc() {
        if (this.N && this.map) {
            var d = this.map.getSize()
              , e = window.devicePixelRatio || 1;
            this.N.style.width = d.x + "px";
            this.N.style.height = d.y + "px";
            this.N.width = Math.round(d.x * e);
            this.N.height = Math.round(d.y * e);
            this.aa.setTransform(e, 0, 0, e, 0, 0);
            this.ra = null
        }
    }
    Ge(d) {
        this.N || this.me();
        if (this.aa) {
            var e = this.aa
              , k = this.map.getSize();
            if (d && d.length) {
                d = d.map(m => this.map.latLngToContainerPoint(m));
                var l = this.ra;
                if (l && l.length === d.length) {
                    let m = !1;
                    for (let n = 0; n < d.length; n++)
                        if (Math.abs(d[n].x - l[n].x) > 1.5 || Math.abs(d[n].y - l[n].y) > 1.5) {
                            m = !0;
                            break
                        }
                    if (!m)
                        return
                }
                this.ra = d;
                e.clearRect(0, 0, k.x, k.y);
                e.beginPath();
                for (k = 0; k < d.length; k++)
                    l = d[k],
                    0 === k ? e.moveTo(l.x, l.y) : e.lineTo(l.x, l.y);
                e.closePath();
                e.fillStyle = "#ffffff";
                e.fill();
                e.lineWidth = 2;
                e.strokeStyle = "#000000";
                e.stroke()
            } else
                e.clearRect(0, 0, k.x, k.y),
                this.ra = null
        }
    }
    ke() {
        if (this.N && this.aa && this.map) {
            var d = this.map.getSize();
            this.aa.clearRect(0, 0, d.x, d.y);
            this.ra = null
        }
    }
    gg() {
        this.J && !this.Aa && (this.J.style.width = window.innerWidth - 30 + "px",
        this.J.style.height = window.innerHeight - 70 + "px",
        this.map) && (this.map.invalidateSize(),
        this.Qc())
    }
    HI(d) {
        d || this.Aa ? (this.Ne(),
        this.map.compassBearing.disable(),
        this.map.lj(0)) : (this.tA(),
        this.map.compassBearing.enable())
    }
    tA() {
        Ra.C(Za.aJ, !1);
        this.show();
        Ka.game.O.eu(!1);
        Ka.state.Lr = !1;
        document.querySelector(".leaflet-control-container>.leaflet-control-geosearch").classList.add("hide");
        this.Aa = !0;
        this.Sy = -1;
        this.Y && (this.map.removeLayer(this.Y),
        this.Y = null);
        this.K && (this.K.style.display = "none");
        this.A && (this.A.style.display = "none");
        this.T.style.borderTopRightRadius = "100px";
        this.T.style.borderBottomRightRadius = "100px";
        this.T.style.borderTopLeftRadius = "20px";
        this.T.style.borderBottomLeftRadius = "20px";
        this.J.style.width = "240px";
        this.J.style.height = "240px";
        this.map && this.map.invalidateSize();
        document.removeEventListener("keydown", this.keydown)
    }
    PN() {
        this.map.dragging.disable();
        this.map.doubleClickZoom.disable();
        this.map.scrollWheelZoom.disable();
        this.map.touchZoom.disable();
        this.map.boxZoom.disable();
        this.map.keyboard && this.map.keyboard.disable();
        this.map.tap && this.map.tap.disable()
    }
    gO() {
        this.map.dragging.enable();
        this.map.doubleClickZoom.enable();
        this.map.scrollWheelZoom.enable();
        this.map.touchZoom.enable();
        this.map.boxZoom.enable();
        this.map.keyboard && this.map.keyboard.enable();
        this.map.tap && this.map.tap.enable()
    }
    Ne() {
        Ra.C(Za.aJ, !0);
        Ka.game.O.eu(!0);
        Ka.state.Lr = !0;
        document.querySelector(".leaflet-control-container>.leaflet-control-geosearch").classList.remove("hide");
        this.Aa = !1;
        this.Sy = -1;
        this.ke();
        this.K && (this.K.style.display = "flex");
        this.A && (this.A.style.display = "block");
        this.T.style.borderTopRightRadius = "10px";
        this.T.style.borderBottomRightRadius = "10px";
        this.T.style.borderTopLeftRadius = "10px";
        this.T.style.borderBottomLeftRadius = "10px";
        this.J.style.width = window.innerWidth - 30 + "px";
        this.J.style.height = window.innerHeight - 70 + "px";
        this.map && this.map.invalidateSize();
        document.addEventListener("keydown", this.keydown)
    }
    je() {
        this.zb.forEach(d => {
            this.map.removeLayer(d)
        }
        );
        this.zb.length = 0
    }
    ad(d, e) {
        this.Ul && (this.je(),
        this.zb = sZ(d, e),
        this.zb.forEach(k => {
            k.addTo(this.map)
        }
        ))
    }
    update(d, e) {
        this.qh = e;
        this.setOrigin(d);
        this.map.panTo(d);
        this.ad(d, ag.KO(d, this.radius).fl)
    }
    Fc() {
        this.map && (this.J.classList.add("hide"),
        this.PN())
    }
    show() {
        this.map || this.iA();
        this.J.classList.remove("hide");
        this.map.invalidateSize();
        this.gO()
    }
    Wb() {
        this.kc && this.map.removeLayer(this.kc)
    }
    W2(d, e) {
        this.setOrigin(e);
        this.Wb();
        this.ad(e, ag.KO(e, this.radius).fl);
        this.RQ && this.RQ(d, e)
    }
    setOrigin(d) {
        this.origin = [d[0], d[1]]
    }
    rj(d) {
        this.map.panTo(d);
        this.Wb();
        this.kc = rZ(d, this.W2.bind(this), this.Wb.bind(this)).addTo(this.map).openPopup()
    }
    pI() {
        this.Zb || (this.Zb = new fB(this));
        this.Zb.start();
        this.rk("pickStart")
    }
    US() {
        this.Zb && this.Zb.stop();
        this.Zb && this.Zb.PF() || this.rk("create")
    }
    Dga() {
        this.Zb && this.Zb.reset();
        this.rk("create")
    }
}