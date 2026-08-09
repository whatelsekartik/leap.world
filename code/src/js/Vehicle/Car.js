wl();
zs();
dS();
Q8();
Bs();
Ac();
oc();
U8();
Md();
Mc();
ie();
oS();
pS();
tE();
xf();
yl();
uE();
b9();
CS = new pa;
new pa;
new fc;
vE = new Xc;
$c = class extends Jh {
    constructor(d) {
        super(_.defaults(d, {
            driverPosition: [.8, -.3, -.4],
            nWheels: 4,
            ZI: 0,
            flying: !1,
            showOccupants: !0,
            vehicleType: "CAR"
        }));
        var e = {
            Co: null,
            Tk: null,
            Do: null,
            Tg: null,
            carId: d.carId,
            ZM: null,
            bs: null,
            Ko: [],
            P_: 0,
            gz: [],
            doorLeft: void 0,
            el: void 0,
            Kb: void 0,
            Qm: void 0,
            cc: [],
            iF: !1,
            CO: !1,
            Kj: null,
            rF: !0,
            ld: null,
            Su: !1,
            I2: !1,
            i3: !0,
            ql: null,
            dA: null,
            nn: null,
            bv: null,
            zG: null,
            RH: null,
            oEa: 0,
            wG: 0,
            hA: null,
            I3: 0,
            vG: new pa,
            JP: new Xc,
            J3: "",
            Q4: null,
            ZQ: null,
            YQ: null,
            ik: null,
            bsa: !1,
            us: .001,
            Al: null,
            Fn: null,
            aS: 0,
            size: [2.5, 1, 5],
            tHa: null,
            Ic: [],
            l8: "window_left window_right window_front window_back windows_all lamp_back_left lamp_back_right lamp_front_left lamp_front_right".split(" "),
            speed: 0,
            LS: 0,
            spotLight: null,
            ju: null,
            AE: null,
            q8: new Xc,
            SS: 0,
            steeringWheel: null,
            yB: null,
            stopLightPosition: [-.65, .95, -2.43],
            rI: !1,
            type: "car",
            RI: !0,
            ue: new pa,
            Hf: null,
            kxa: 0,
            jg: [],
            Lc: [],
            t3: !1
        };
        this.An = [new pa(0,0,0), new pa(0,0,0), new pa(0,0,0), new pa(0,0,0)];
        new fc;
        new fc;
        new fc;
        new fc;
        Object.keys(e).forEach(k => {
            this[k] = (void 0 !== this[k] ? this : e)[k]
        }
        );
        if (Object.getPrototypeOf(this) === He.prototype)
            return Object.seal(this)
    }
}
;
$c.prototype.gxa = function(d) {
    var e = d ? 0 : 5;
    this.cc.forEach( (k, l) => {
        var m = 50 * Math.random();
        l = l % 2 ? 1 : -1;
        new Bd.wc({
            y: 0
        }).to({
            y: 110 * l / 180 * Math.PI
        }, (200 + m) * e).easing(Bd.Hg.lJ.Ig).onUpdate(n => {
            k.rotation.y = n.y
        }
        ).start()
    }
    )
}
;
$c.prototype.Vea = function() {
    var d = new on(this.sceneController.scene,this.position,2.5);
    d.start();
    setTimeout( () => d.remove(), 5e3)
}
;
$c.prototype.Y5 = function() {
    var d;
    for (d = 0; d < this.children.length; d++) {
        this.children[d].castShadow = !1;
        for (let e = 0; e < this.children[d].children.length; e++)
            this.children[d].children[e].castShadow = !1
    }
    if (this.config.content) {
        if (this.config.content.wheel) {
            d = Ka.meshes[this.config.content.src][this.config.content.wheel];
            if (!d)
                throw Error("Asset: " + this.config.content.src + "/" + this.config.content.wheel + " is missing!");
            this.Hf = d.clone()
        }
    } else
        this.mesh = new vc(this.config.meshes.body.geometry.clone(),this.config.meshes.body.materials.clone()),
        this.geometry = this.mesh.geometry,
        this.bu = new vc(this.config.meshes.bodyPhysics.geometry,this.config.meshes.bodyPhysics.materials),
        this.Hf = new vc(this.config.meshes.wheel.geometry,this.config.meshes.wheel.materials);
    this.qka();
    this.castShadow = !0;
    (d = this.children.find(e => "body" === e.name)) && (d.castShadow = !0);
    this.receiveShadow = !0;
    this.Na();
    this.config.physicsEnabled && this.bu.Na();
    this.config.nWheels && (this.Hf.castShadow = !1,
    this.Hf.receiveShadow = !0,
    this.config.wRot ? (this.Hf.geometry.center(),
    this.Hf.position.set(0, 0, 0),
    this.Hf.Na(),
    qA(this.Hf, new pa(1,0,0), this.config.wRot[0] / 180 * Math.PI),
    qA(this.Hf, new pa(0,1,0), this.config.wRot[1] / 180 * Math.PI),
    qA(this.Hf, new pa(0,0,1), this.config.wRot[2] / 180 * Math.PI),
    this.Hf.Na()) : console.warn("Car: no wheel centering available"));
    this.nE();
    this.m9(Ka.state.hs.ns);
    Ra.on(Za.ela, () => this.m9(Ka.state.hs.ns), 1e3);
    this.config.physicsEnabled && this.rM();
    this.Tna();
    this.nn = _.find(this.children, {
        name: "lamp_front_left"
    });
    this.bv = _.find(this.children, {
        name: "lamp_front_right"
    });
    this.ql = _.find(this.children, {
        name: "lamp_back_left"
    });
    this.dA = _.find(this.children, {
        name: "lamp_back_right"
    });
    (this.Al = _.find(this.children, {
        name: "rotor"
    })) && (this.Al.castShadow = !0,
    this.receiveShadow = this.Al.receiveShadow = !1,
    this.Al.matrixAutoUpdate = !1);
    (this.Fn = _.find(this.children, {
        name: "rotor_back"
    })) && (this.Fn.receiveShadow = !0,
    this.Fn.castShadow = !0,
    this.Fn.matrixAutoUpdate = !1);
    this.Gy(!1);
    Ra.D(Za.N3, e => this.Zia = e);
    this.traverse(e => {
        e !== this && (e.matrixAutoUpdate = !1)
    }
    )
}
;
$c.prototype.T6 = function() {
    this.nn.alive || (this.ju.visible = !1);
    this.bv.alive || (this.ju.visible = !1);
    this.nn.alive || this.bv.alive || !this.spotLight || (this.spotLight.intensity = 0,
    this.remove(this.spotLight),
    this.ld && this.ld.destroy());
    this.ql.alive || this.dA.alive || !this.Yq || (this.Yq.intensity = 0,
    this.remove(this.Yq),
    this.Co && this.Co.destroy(),
    this.Tk && this.Tk.destroy())
}
;
$c.prototype.Gy = function(d) {
    var e = this.flying ? Math.PI / 14 : Math.PI / 3.4;
    "UFO" === this.vehicleType && (e = Math.PI / 2);
    var k = this.flying ? 400 : 200
      , l = this.flying ? 4.5 : .7;
    "UFO" === this.vehicleType && (l = 3);
    var m = this.flying ? .3 : .2
      , n = this.spotLight || new Qi(this.flying ? 15199999 : 16777215,l,k,e,m,2,!0);
    n.color = new tc(16777215);
    n.intensity = d ? l : 0;
    n.distance = k;
    n.angle = e;
    n.penumbra = m;
    n.decay = 2;
    n.position.set(0, 0, 1.2 * this.geometry.boundingBox.max.z);
    n.O0 = Math.abs(this.config.headLightPosition[0]);
    n.castShadow = !1;
    this.add(n);
    n.ed ? n.ed.set(0, -4, 10) : (n.target.position.set(0, -4, 10),
    this.add(n.target));
    n.Na();
    n.Ru = !0;
    this.spotLight = n;
    this.flying || this.Xea();
    e = this.Yq || new Qi(16711680,.5,50,Math.PI / 2,.2,5,!0);
    e.priority = 3;
    e.color = new tc(16711680);
    e.intensity = d ? l : 0;
    e.distance = 10;
    e.angle = Math.PI / 2;
    e.penumbra = .2;
    e.decay = 2;
    e.position.set(0, 0, this.geometry.boundingBox.min.z);
    e.O0 = Math.abs(this.config.stopLightPosition[0]);
    e.Na();
    e.matrixAutoUpdate = !1;
    e.castShadow = !1;
    this.Yq = e;
    this.add(e);
    e.ed ? e.ed.set(0, -2, -10) : (e.target.position.set(0, -2, -10),
    e.Ru = !0,
    this.add(e.target));
    d && (this.nn && (this.nn.material = new Id({
        color: 16777215,
        opacity: .8,
        transparent: !0
    }),
    this.bv.material = this.nn.material,
    this.nn.Xr = this.T6.bind(this),
    this.bv.Xr = this.nn.Xr,
    Ra.K(Za.yg, this.nn),
    Ra.K(Za.yg, this.bv)),
    this.ql && (this.ql.material = new Id({
        color: xE,
        opacity: .8,
        transparent: !0
    }),
    this.dA.material = this.ql.material,
    this.ql.Xr = this.T6.bind(this),
    this.dA.Xr = this.ql.Xr,
    Ra.K(Za.yg, this.ql),
    Ra.K(Za.yg, this.dA)),
    this.Qea())
}
;
$c.prototype.Xea = function() {
    if (this.AE)
        this.ju.visible = !0,
        this.AE.visible = !0;
    else {
        var d = new UA;
        d.uniforms.lightColor.value = this.spotLight.color;
        d.uniforms.attenuation.value = 10;
        d.uniforms.anglePower.value = 2;
        d.uniforms.spotAngleTan.value = Math.tan(this.spotLight.angle);
        d.uniforms.opacity.value = .15;
        var e = new vc(new Mf(10,.1,20,32,10,!0),d);
        d = this.config.headLightPosition;
        var k = (new fc).setPosition(CS.set(0, 10, 0));
        e.geometry.applyMatrix4(k).applyMatrix4((new fc).GG(1, 1, .5));
        var l = e.clone();
        l.material = e.material;
        e.visible = !1;
        l.visible = !1;
        l.name = "spotlight-cone-left";
        e.name = "spotlight-cone-right";
        e.position.set(d[0] + .05, d[1] - .01, -.9);
        e.rotation.set(Math.PI / 1.85, -.2, 0);
        e.Na();
        e.matrixAutoUpdate = !1;
        l.position.set(-d[0] - .05, d[1] - .01, -.9);
        l.rotation.set(Math.PI / 1.85, .2, 0);
        l.Na();
        l.matrixAutoUpdate = !1;
        e.geometry.Ra();
        l.geometry.Ra();
        this.AE = e;
        this.ju = l;
        Ra.P(Za.yg, this.AE, () => {
            this.spotLight.add(e)
        }
        );
        Ra.P(Za.yg, this.ju, () => {
            this.spotLight.add(l)
        }
        )
    }
}
;
$c.prototype.Wea = function() {
    if (this.config.audio) {
        this.iO = new Ok(this.sceneController.audio.listener).copy(this.config.audio.Ut);
        this.iO.rB(5);
        this.add(this.iO);
        var d = new lx(this.iO,.3);
        d.afa();
        this.Kj = d.z9[0];
        this.Kj.Lv = .1;
        this.Eg = this.sceneController.audio.Le.Yfa;
        Ra.on("modalOpen", () => {
            setTimeout( () => {
                this.Kj.JA = 0;
                this.Eg.setVolume(0)
            }
            , 50)
        }
        )
    } else
        console.warn("No audio for car settings")
}
;
$c.prototype.Twa = function() {
    if (this.Eg && this.Eg.buffer) {
        this.Eg.parent !== this && (this.add(this.Eg),
        this.Eg.lc || (this.Eg.pS(!0),
        this.Eg.play()));
        var d = this.ue.length();
        this.Eg.setVolume(Math.min(d / 200, 8));
        this.Eg.source.detune.value = Math.min(200 * d, 4e3);
        0 !== d || this.Eg.paused || this.Eg.setVolume(0)
    }
}
;
$c.prototype.OS = function(d) {
    this.iF || (this.Dua(),
    this.Gy(!0),
    this.flying && new Bd.wc({
        y: 0
    }).to({
        y: .55
    }, 7e3).delay(1e3).easing(Bd.Hg.p$.Hh).onUpdate(e => {
        this.aS = e.y
    }
    ).start(),
    this.iF = !0,
    d || (this.config.audio ? (Ra.A(Za.qe, {
        target: this,
        gb: this.config.audio.Cu,
        volume: .5
    }),
    this.flying && setTimeout( () => {
        this.qva()
    }
    , 4e3)) : Ra.A(Za.qe, {
        target: this,
        gb: Math.random() < .5 ? Cd.yfa : Cd.zfa,
        volume: .5
    })),
    this.flying) || setTimeout( () => {
        this.Wea()
    }
    , d ? 0 : 3500)
}
;
$c.prototype.Tna = function() {
    this.Ic.push(this);
    this.doorLeft && this.Ic.push(this.doorLeft);
    this.Kb && this.Ic.push(this.Kb);
    for (var d = 0; d < this.l8.length; d++) {
        var e = _.find(this.children, {
            name: this.l8[d]
        });
        if (!e)
            continue;
        e = NA(e);
        this.Ic.push(e)
    }
    this.doorLeft && this.doorLeft.children[0] && (d = new Xd({
        transparent: !0,
        envMap: this.sceneController.Hm,
        reflectivity: .8,
        opacity: .6,
        color: new tc("#000000"),
        specular: new tc("#FFFFFF"),
        side: Ud
    }),
    Ra.A(Za.JG, d),
    this.zG = NA(this.doorLeft.children[0]),
    this.RH = NA(this.Kb.children[0]),
    this.zG.material = d,
    this.RH.material = d,
    this.zG.castShadow = !1,
    this.RH.castShadow = !1,
    this.Ic.push(this.zG),
    this.Ic.push(this.RH),
    this.el && this.el.children[0] && (this.el.children[0].material = d),
    this.Qm && this.Qm.children[0] && (this.Qm.children[0].material = d),
    e = this.children.find(k => "windows_all" === k.name)) && (e.material = d)
}
;
$c.prototype.Swa = function(d) {
    var e = this.eb
      , k = this.rF;
    for (let l = 0; l < this.config.nWheels; l++)
        k = this.Lc.fua(l, e, 27 + 7 * l) || k;
    this.config.nWheels && k && (this.Lc.needsUpdate("matrix"),
    this.Lc.iu(),
    this.Lc.Yv());
    this.I2 && (e = -3.2 * this.SS,
    this.steeringWheel.rotation.z !== e) && (this.steeringWheel.rotation.z = e,
    d) && this.steeringWheel.Na()
}
;
$c.prototype.Aqa = function(d, e) {
    e *= 60;
    var k, l = !1;
    this.p9();
    if (this.eb[0] !== d[e]) {
        for (k = 0; k < 60; k++)
            this.eb[k] = d[k + e];
        k = this.inFrustum ? .001 : .1;
        var m = this.inFrustum ? 1e-5 : 1e-4;
        (Math.abs(this.eb[5] - this.position.x) > k || Math.abs(this.eb[6] - this.position.y) > k || Math.abs(this.eb[7] - this.position.z) > k) && (l = !0,
        this.position.x = this.eb[5],
        this.position.y = this.eb[6],
        this.position.z = this.eb[7],
        this.RI = !0);
        (Math.abs(this.eb[1] - this.quaternion._x) > m || Math.abs(this.eb[2] - this.quaternion._y) > m || Math.abs(this.eb[3] - this.quaternion._z) > m || Math.abs(this.eb[4] - this.quaternion._w) > m) && (l = !0,
        this.quaternion._x = this.eb[1],
        this.quaternion._y = this.eb[2],
        this.quaternion._z = this.eb[3],
        this.quaternion._w = this.eb[4],
        this.rotation._x = this.eb[55],
        this.rotation._y = this.eb[56],
        this.rotation._z = this.eb[57],
        this.us = this.eb[58]);
        this.p9();
        this.SS != this.eb[15] && (this.RI = !0,
        this.SS = this.eb[15]);
        (l || this.rF) && (this.rF && this.Oja(),
        this.$(),
        this.rF = !1,
        this.ue.set(this.eb[11], this.eb[12], this.eb[13]),
        this.speed = this.eb[14],
        this.LS = Math.round(this.eb[14]),
        this.direction.set(this.eb[11], this.eb[12], this.eb[13]).normalize(),
        this.eb[17] || this.eb[26] ? this.rI || this.IF(!0) : this.rI && this.IF(!1),
        d[e + 6] < -500) && this.d7()
    }
}
;
$c.prototype.p9 = function() {
    if (this.V6 !== !this.inFrustum) {
        this.V6 = !this.inFrustum;
        this.Lc.visible = this.inFrustum;
        for (let d = 0, e = this.jg.length; d < e; d++)
            this.jg[d].visible = this.inFrustum
    }
}
;
wE = new Xc;
$c.prototype.Hva = function(d) {
    Ka.A.threeWorker.getPositionOnNearestRoad({
        position: d,
        ofa: 5
    }, e => {
        var k;
        ({position: e, direction: l, sM: k} = e);
        if (e)
            if (k && k.length > 1)
                this.j_ || (this.j_ = new BS(this)),
                this.j_.Sia(k, e);
            else if (l) {
                var l = Math.atan2(l.x, l.z);
                wE.set(0, Math.sin(l / 2), 0, Math.cos(l / 2));
                this.setPosition(e.x, e.y + 1, e.z, wE)
            } else
                this.setPosition(e.x, e.y + 1, e.z)
    }
    )
}
;
DS = new pa;
ES = new Xc;
$c.prototype.Rs = function(d, e) {
    (this.RI || this.inFrustum) && (this.RI = !1,
    this.Swa(e));
    Math.abs(this.speed) > 1 && this.gva();
    if (e && Ka.time - this.I3 > 100) {
        this.I3 = Ka.time;
        let m = DS.copy(this.position)
          , n = ES.copy(this.quaternion);
        var k = new pa(0,0,1).applyQuaternion(n)
          , l = Math.sqrt(k.x * k.x + k.z * k.z) || 1;
        Ka.A.threeWorker.getPositionOnNearestRoad({
            position: m,
            pR: {
                x: k.x / l,
                z: k.z / l
            }
        }, q => {
            var E, F, H, M, O, Q, R, S;
            ({position: ca, direction: E, name: ba, Bb: W, vg: F, JI: q, tunnelHeight: H, tw: M, sw: O, nwa: Q, lwa: R, kwa: S} = q);
            if (ca && m.distanceToSquared(ca) < 100 && Math.abs(ca.y - m.y) < 2) {
                globalThis.D = W;
                this.vG.copy(ca);
                if (E) {
                    var W = Math.atan2(E.x, E.z);
                    this.JP.set(0, Math.sin(W / 2), 0, Math.cos(W / 2))
                } else
                    this.JP.copy(n);
                this.J3 !== ba && (this.J3 = ba,
                document.getElementById("street-name").innerText = ba || "Unknown");
                if (this.uw) {
                    var ba = this.uw;
                    W = F ? 1 : 0;
                    let fa = W !== ba.enabled;
                    ba.enabled = W;
                    fa && Ra.emit(Za.FI, F);
                    this.t3 = !!F;
                    if (F) {
                        var ca = Q || ca;
                        ba.origin.set(ca.x, ca.y, ca.z);
                        (E = R || E) && ba.forward.set(E.x, E.y, E.z);
                        ba.distance = S || 0;
                        ba.dv = M || .5 * (q || 12);
                        ba.height = O || H || 5
                    }
                }
            } else
                globalThis.D = void 0,
                this.uw && (this.uw.enabled = 0,
                Ra.emit(Za.FI, !1))
        }
        )
    }
    if (this.oT && this.uw) {
        k = this.oT;
        l = this.uw;
        let m = k.uTunnelEnabled.value;
        k.uTunnelEnabled.value = l.enabled;
        l.enabled > 0 && (m <= 0 ? (k.uTunnelOrigin.value.copy(l.origin),
        k.uTunnelForward.value.copy(l.forward),
        k.uTunnelDistance.value = l.distance,
        k.uTunnelLightLateral.value = l.dv,
        k.uTunnelLightHeight.value = l.height) : (k.uTunnelOrigin.value.lerp(l.origin, .08),
        k.uTunnelForward.value.lerp(l.forward, .08),
        k.uTunnelDistance.value += .08 * (l.distance - k.uTunnelDistance.value),
        k.uTunnelLightLateral.value += .08 * (l.dv - k.uTunnelLightLateral.value),
        k.uTunnelLightHeight.value += .08 * (l.height - k.uTunnelLightHeight.value)))
    }
    this.flying && this.spotLight && e && (k = new pa(0,0,-100),
    this.bs ? (this.ZM.nF(d.quaternion, .05),
    this.bs.nF(this.quaternion, .12)) : (this.ZM = d.quaternion.clone(),
    this.bs = this.quaternion.clone()),
    this.q8.set(this.bs.x, this.bs.y, this.bs.z, -this.bs.w).multiply(this.ZM),
    k.applyQuaternion(this.q8),
    this.spotLight.target) && this.spotLight.target.position.copy(k);
    this.ju && this.spotLight.target && this.spotLight.target.$();
    this.zwa();
    this.yB && this.yB.uniforms.viewVector.value.copy(d.position);
    this.iF && (this.Al && (this.Al.rotation.y -= this.aS,
    this.Fn.rotation.x -= this.aS,
    this.Al.inFrustum && this.Al.Na(),
    this.Fn.inFrustum) && this.Fn.Na(),
    this.Kj && (d = 5 + this.speed / 1.5,
    d = d > 50 ? d % 30 + 20 : d,
    this.t3 ? (this.Kj.JA = 8,
    this.Kj.VH(this.config.audio.hM.buffer)) : (this.Kj.JA = 6.5,
    this.Kj.VH(this.config.audio.Ut.buffer)),
    k = Ka.time - (this.KS || 0) < AE,
    this.Kj.Lv = Math.abs(Math.min(d, 50)),
    k) && (this.Kj.Lv = Math.abs(Math.min(1.1 * this.Kj.Lv, 50))),
    e ? this.Twa() : this.Eg && this.Eg.parent === this && this.Eg.setVolume(0));
    this.$()
}
;
if ("undefined" !== typeof document) {
    let d = new pa(0,0,0)
      , e = new pa(0,0,0)
      , k = new pa(0,0,0)
      , l = new pa(90,90,90)
      , m = 0;
    $c.prototype.gva = function() {
        (!this.hA || this.hA.length < this.config.nWheels) && (this.hA = Array(this.config.nWheels).fill(0));
        for (let q = 0; q < this.config.nWheels; q++) {
            var n = 27 + 7 * q;
            k.set(this.eb[n + 4], this.eb[n + 5], this.eb[n + 6]);
            if (this.eb[18 + q] > .35) {
                this.An[q].x = k.x;
                this.An[q].y = k.y;
                this.An[q].z = k.z;
                continue
            }
            k.y -= this.config.wRadius;
            d.x = k.x - this.An[q].x;
            d.y = k.y - this.An[q].y;
            d.z = k.z - this.An[q].z;
            this.An[q].x = k.x;
            this.An[q].y = k.y;
            this.An[q].z = k.z;
            n = Math.atan2(d.z, d.x) + Math.PI / 2;
            n > Math.PI ? n -= 2 * Math.PI : n < -Math.PI && (n += 2 * Math.PI);
            m = -n;
            n = d.lengthSq();
            if (0 === n)
                continue;
            if (n > 100)
                continue;
            n = Math.sqrt(n);
            l.set(1.5 * this.config.ZI, 1, 3 * n);
            vE.Xta(m);
            this.Zia({
                quaternion: vE,
                position: k,
                scale: l
            });
            this.eb[18 + q] < .2 && Ka.time - this.hA[q] > (this.speed < 100 ? 32 : 8) && (this.hA[q] = Ka.time,
            e.set(-d.x, 0, -d.z),
            e.lengthSq() < 1e-6 && e.set(Math.random() - .5, 0, Math.random() - .5),
            e.normalize(),
            e.multiplyScalar(.001 + Math.min(.01, .02 * n)),
            Ra.A(Za.j8, {
                position: k,
                scale: 1,
                speed: 1,
                Uo: {
                    x: e.x,
                    y: 0,
                    z: e.z
                },
                NP: .001 + Math.min(.001, .004 * n)
            }))
        }
    }
}
$c.prototype.nE = function() {
    this.$();
    this.jga();
    this.config.nWheels && this.Jha();
    this.position.y = this.P_;
    this.receiveShadow = this.castShadow = !0;
    this.geometry.Ra();
    this.Lea() && (this.Su = !0);
    this.Zea() && (this.I2 = !0)
}
;
$c.prototype.qF = function(d) {
    d = void 0 === d ? 0 : d;
    var e = ["door_front_left", "door_front_right", "door_back_left", "door_back_right"], k = e[d], l;
    this.traverse(m => {
        !l && m.name.toLowerCase().includes(k) && (l = m)
    }
    );
    e = ["door_frontleft", "door_frontright", "door_backleft", "door_backright"];
    k = e[d];
    this.traverse(m => {
        !l && m.name.toLowerCase().includes(k) && (l = m)
    }
    );
    if (!l && (0 === d || 1 === d)) {
        let m = ["door_left", "door_right"][d];
        this.traverse(n => {
            !l && n.name.toLowerCase().includes(m) && (l = n)
        }
        )
    }
    return l
}
;
$c.prototype.Lja = function() {
    var d;
    this.traverse(e => {
        !d && e.name.toLowerCase().includes("steering_wheel") && (d = e)
    }
    );
    d || this.traverse(e => {
        !d && e.name.toLowerCase().includes("steeringwheel") && (d = e)
    }
    );
    d || this.traverse(e => {
        !d && e.name.toLowerCase().includes("steering") && (d = e)
    }
    );
    return d
}
;
$c.prototype.Lea = function() {
    var d = this.qF(0);
    if (!this.config.content || !this.config.content.doorLeft && !this.config.content.doorFrontLeft && !d)
        return !1;
    d ? (this.doorLeft = d,
    this.doorLeft.castShadow = !0,
    this.doorLeft.geometry.Ra(),
    this.cc[0] = this.doorLeft,
    this.Kb = this.qF(1),
    this.Kb.geometry.Ra(),
    this.cc[1] = this.Kb,
    this.Kb || (d = (new fc).identity(),
    d.elements[0] = -1,
    this.Kb = this.doorLeft.clone(),
    this.cc[1] = this.Kb,
    this.Kb.geometry = this.Kb.geometry.clone(),
    this.Kb.children[0].geometry = this.Kb.children[0].geometry.clone(),
    this.Kb.name = "door_right",
    this.Kb.applyMatrix4(d),
    this.add(this.Kb),
    nJ(this.Kb),
    nJ(this.Kb.children[0])),
    (this.el = this.qF(2)) && this.el.geometry.Ra(),
    this.cc[2] = this.el,
    (this.Qm = this.qF(3)) && this.Qm.geometry.Ra(),
    this.cc[3] = this.Qm,
    this.doorLeft.castShadow = !0,
    this.Kb.castShadow = !0,
    this.doorLeft.receiveShadow = !0,
    this.Kb.receiveShadow = !0,
    this.el ? (this.el.castShadow = !1,
    this.el.receiveShadow = !0,
    this.Qm.castShadow = !1,
    this.Qm.receiveShadow = !0) : this.cc.splice(2, 2)) : (this.doorLeft = Ka.meshes[this.config.content.src][this.config.content.doorLeft].clone(),
    this.Kb = Ka.meshes[this.config.content.src][this.config.content.Kb].clone(),
    this.doorLeft.position.x += 1.5,
    this.Kb.position.x -= 1.5,
    this.doorLeft.position.y -= .5,
    this.Kb.position.y -= .5,
    this.doorLeft.position.z += 1,
    this.Kb.position.z += 1,
    this.doorLeft.geometry.applyMatrix4((new fc).rn(0, 0, -1)),
    this.Kb.geometry.applyMatrix4((new fc).rn(0, 0, -1)),
    this.add(this.doorLeft),
    this.add(this.Kb));
    return !0
}
;
$c.prototype.Zea = function() {
    this.steeringWheel = this.Lja();
    return !!this.steeringWheel
}
;
FS = new pa;
GS = new pa;
HS = new pa;
$c.prototype.P1 = function(d, e) {
    var k = this.flying ? .5 : .3;
    if (this.cc.length) {
        e = this.cc[d];
        let m = FS;
        e.geometry.boundingBox.getSize(m);
        e.$();
        e.position.z -= m.z + .2;
        e.position.x -= k * [-1, 1][d % 2];
        e.Na();
        e.$();
        var l = e.he(HS);
        e.position.z += m.z + .2;
        e.position.x += k * [-1, 1][d % 2];
        e.Na();
        e.$()
    } else
        l = GS.fromArray(this.config.driverPosition),
        e ? l.x += .6 : (l.x *= -1,
        l.x -= .6),
        l.z -= .7,
        l.applyMatrix4(this.H);
    return l
}
;
$c.prototype.gqa = function(d) {
    if (this.Su) {
        Ra.A(Za.qe, {
            target: this,
            gb: Cd.M_,
            volume: .3
        });
        var e = this.cc[d];
        d = d % 2 !== 0 ? 1 : -1;
        this.ik && (this.ik.stop(),
        this.ik = null);
        this.ik = new Bd.wc({
            y: 0
        }).to({
            y: 8 * d / 180 * Math.PI
        }, 500).easing(Bd.Hg.lJ.Ig).onUpdate(k => {
            e.rotation.y = k.y;
            e.Na()
        }
        ).start()
    }
}
;
$c.prototype.g5 = function(d, e) {
    if (this.Su) {
        var k = this.cc[d];
        0 === k.rotation.y || (void 0 === e ? 0 : e) || Ra.A(Za.qe, {
            target: this,
            gb: Cd.M_,
            volume: .3
        });
        d = d % 2 !== 0 ? 1 : -1;
        this.ik && (this.ik.stop(),
        this.ik = null);
        this.ik = new Bd.wc({
            y: k.rotation.y
        }).to({
            y: 30 * d / 180 * Math.PI
        }, 2e3).easing(Bd.Hg.lJ.Ig).onUpdate(l => {
            k.rotation.y = l.y;
            k.Na()
        }
        ).start()
    }
}
;
$c.prototype.W_ = function(d, e) {
    e = void 0 !== e ? e : 1e3;
    if (this.config.content && this.Su) {
        setTimeout( () => {
            Ra.A(Za.qe, {
                target: this,
                gb: Cd.sga,
                volume: .3
            });
            Ra.A(Za.Bp, 55)
        }
        , 1050);
        this.ik && (this.ik.stop(),
        this.ik = null);
        var k = this.cc[d];
        new Bd.wc({
            y: k.rotation.y
        }).to({
            y: 0
        }, e).easing(Bd.Hg.fU.Hh).onUpdate(l => {
            k.rotation.y = l.y;
            k.Na()
        }
        ).start()
    }
}
;
$c.prototype.qva = function() {
    Ra.A(Za.gR, {
        target: this,
        gb: this.config.audio.Bu,
        play: !0,
        volume: .5,
        xf: {
            xf: "in",
            to: .6,
            delay: this.flying ? 5e3 : 0,
            time: this.flying ? 4e3 : 0
        }
    })
}
;
$c.prototype.Jha = function() {
    this.Lc = new kd(this.Hf.geometry,this.Hf.material,this.config.nWheels,!1,!1,!0,!1,!1,!0,!1);
    this.Lc.name = "wheels_cluster_instanced";
    this.Lc.matrixAutoUpdate = !1;
    this.Lc.f6 = !0;
    this.Lc.castShadow = !0;
    this.Lc.receiveShadow = !1;
    Ra && Ra.P(Za.yg, this.Lc, () => {
        this.add(this.Lc);
        this.Lc.parent = null
    }
    )
}
;
$c.prototype.jga = function() {
    this.geometry.Ra();
    var d = this.geometry.boundingBox
      , e = d.min.y
      , k = d.max.y
      , l = d.min.x
      , m = d.max.x
      , n = d.min.z;
    d = d.max.z;
    this.size = l = [m - l, k - e, d - n];
    this.P_ = -(e + (k - .5 * e));
    this.Hf && (this.Hf.geometry.Ra(),
    d = this.Hf.geometry.boundingBox,
    e = d.min.y,
    k = d.max.y,
    l = d.min.x,
    m = d.max.x,
    n = d.min.z,
    d = d.max.z,
    this.kxa = l = [m - l, k - e, d - n],
    l[0] < l[1] && (e = l[0],
    l[0] = l[1],
    l[1] = e),
    this.config.ZI = l[1],
    this.config.wRadius = .5 * l[0],
    this.config.wPos[3] || (this.config.wPos[3] = this.config.wPos[2]),
    this.config.CAa) && (this.config.wPos[0] = this.size[0] / 2 - 1.5 * this.config.ZI)
}
;
$c.prototype.rM = function() {
    var d = this.config
      , e = this.quaternion.toArray();
    this.bu.Na();
    d.mass = 1200;
    d.setting.engine = 2500;
    d.setting.frictionSlip = 1.1;
    d = {
        id: this.carId,
        pos: _.values(d.position),
        rot: _.values(e),
        wPos: d.wPos,
        setting: d.setting,
        size: d.size,
        mass: d.mass,
        massCenter: d.massCenter,
        nWheels: d.nWheels,
        wRadius: d.wRadius,
        wDepth: d.ZI,
        name: d.modelClass,
        flying: this.flying,
        vehicleType: this.vehicleType
    };
    Ra.A(Za.z5, {
        mka: this.geometry,
        Ofa: this.bu.geometry,
        options: d
    })
}
;
$c.prototype.lsa = function() {
    Ra.A(Za.physics, {
        tell: "REMOVE_CAR",
        id: this.carId
    })
}
;
$c.prototype.dispose = function() {
    this.lsa()
}
;
$c.prototype.qka = function() {
    if (Array.isArray(this.material)) {
        var d;
        for (d = 0; d < this.material.length; d++)
            this.material[d].name && this.material[d].name.includes("chassis") && this.Ko.push(d);
        if (this.doorLeft)
            for (d = 0; d < this.doorLeft.material.length; d++)
                this.doorLeft.material[d].name && this.doorLeft.material[d].includes("chassis") && this.gz.push(d)
    }
}
;
$c.prototype.m9 = function(d) {
    this.children[0] && (0 === d ? this.Mea() : 2 === d && this.FIa(d))
}
;
$c.prototype.Mea = function() {
    if (Array.isArray(this.material)) {
        this.Q4 || (this.Q4 = this.material[this.Ko[0]]);
        var d = new tc(pY());
        d = new Xd({
            envMap: this.sceneController.Hm,
            shininess: 150,
            reflectivity: 1,
            color: d,
            specular: new tc(16777215)
        });
        this.oT = {
            uTunnelEnabled: {
                value: 0
            },
            uTunnelOrigin: {
                value: new pa
            },
            uTunnelForward: {
                value: new pa(0,0,1)
            },
            uTunnelDistance: {
                value: 0
            },
            uTunnelLightLateral: {
                value: 3
            },
            uTunnelLightHeight: {
                value: 5
            },
            uTunnelLightInterval: {
                value: 5
            },
            uTunnelLightLength: {
                value: 1.5
            },
            uTunnelLightHeightExtent: {
                value: .6
            },
            uTunnelLightColor: {
                value: new tc(16773836)
            },
            uTunnelLightIntensity: {
                value: .9
            },
            uTunnelFalloffNear: {
                value: 25
            },
            uTunnelFalloffFar: {
                value: 55
            }
        };
        this.uw = {
            enabled: 0,
            origin: new pa,
            forward: new pa(0,0,1),
            distance: 0,
            dv: 3,
            height: 5
        };
        d.Yf = m => {
            Object.assign(m.uniforms, this.oT);
            m.fragmentShader = m.fragmentShader.replace("#include <common>", "#include <common>\n      uniform float uTunnelEnabled;\n      uniform vec3 uTunnelOrigin;\n      uniform vec3 uTunnelForward;\n      uniform float uTunnelDistance;\n      uniform float uTunnelLightLateral;\n      uniform float uTunnelLightHeight;\n      uniform float uTunnelLightInterval;\n      uniform float uTunnelLightLength;\n      uniform float uTunnelLightHeightExtent;\n      uniform vec3 uTunnelLightColor;\n      uniform float uTunnelLightIntensity;\n      uniform float uTunnelFalloffNear;\n      uniform float uTunnelFalloffFar;");
            m.fragmentShader = m.fragmentShader.replace("#include <envmap_fragment>", "#include <envmap_fragment>\n      #ifdef USE_ENVMAP\n      if (uTunnelEnabled > 0.0) {\n        vec3 tForward = normalize(uTunnelForward);\n        vec3 tUp = vec3(0.0, 1.0, 0.0);\n        vec3 tSide = normalize(cross(tUp, tForward));\n        vec3 rel = vWorldPosition - uTunnelOrigin;\n        vec3 R = normalize(reflectVec);\n        vec3 accum = vec3(0.0);\n        for (int sgn = 0; sgn < 2; sgn++) {\n          float side = sgn == 0 ? 1.0 : -1.0;\n          float dirSide = dot(R, tSide);\n          if (abs(dirSide) < 1e-4) continue;\n          float tHit = (side * uTunnelLightLateral - dot(rel, tSide)) / dirSide;\n          if (tHit <= 0.0) continue;\n          vec3 hit = rel + R * tHit;\n          float fwdRel = dot(hit, tForward);\n          float s = fwdRel + uTunnelDistance;\n          float h = dot(hit, tUp);\n          float along = abs(mod(s + uTunnelLightInterval * 0.5, uTunnelLightInterval) - uTunnelLightInterval * 0.5);\n          float longFall = 1.0 - smoothstep(uTunnelLightLength * 0.5, uTunnelLightLength * 0.5 + 0.3, along);\n          float vertFall = 1.0 - smoothstep(uTunnelLightHeightExtent * 0.5, uTunnelLightHeightExtent * 0.5 + 0.3, abs(h - uTunnelLightHeight));\n          float distFall = 1.0 - smoothstep(uTunnelFalloffNear, uTunnelFalloffFar, abs(fwdRel));\n          accum += uTunnelLightColor * longFall * vertFall * distFall;\n        }\n        outgoingLight += accum * uTunnelLightIntensity * reflectivity * uTunnelEnabled;\n      }\n      #endif")
        }
        ;
        Ra.A(Za.JG, d);
        var e = new Xd({
            envMap: this.sceneController.Hm,
            reflectivity: 1,
            shininess: 100,
            color: new tc(2236962),
            specular: new tc(16777215)
        });
        Ra.A(Za.JG, e);
        var k = 0
          , l = 0;
        for (k = 0; k < this.Ko.length; k++)
            this.material[this.Ko[k]] = d,
            this.material[this.Ko[k]].needsUpdate = !0;
        if (this.gz.length)
            for (k = 0; k < this.gz.length; k++)
                this.doorLeft.material[this.Ko[k]] = d,
                this.doorLeft.material[this.Ko[k]].needsUpdate = !0;
        this.Lc && (l = _.findIndex(this.Lc.material, m => "chrome" === m.name),
        -1 !== l) && this.Lc.dua(l, e);
        if (this.jg.length && this.jg[0].material && (l = _.findIndex(this.jg[0].material, m => "chrome" === m.name),
        -1 !== l))
            for (k = 0; k < 4; k++)
                this.jg[k].material[l] = e,
                this.jg[k].material[l].needsUpdate = !0;
        for (e = 0; e < this.children.length; e++)
            if (l = this.children[e],
            l.material && Array.isArray(l.material))
                for (l.material = l.material.map(m => m.clone()),
                k = 0; k < l.material.length; k++)
                    l.material[k].name && l.material[k].name.includes("chassis") && (l.material[k] = d,
                    l.material[k].needsUpdate = !0);
        this.bsa = !1
    }
}
;
$c.prototype.Dua = function() {
    this.Q6();
    this.Pea()
}
;
$c.prototype.Pea = function() {
    this.Tg || this.IF(!1)
}
;
$c.prototype.Q6 = function() {
    this.Tg && (this.remove(this.Tg),
    this.remove(this.Do),
    this.Tg = !1)
}
;
$c.prototype.Qea = function() {
    Ka.textures.lensFlare.minFilter = Zd;
    this.ld = new kk({
        parent: this,
        material: {
            map: Ka.textures.lensFlare,
            polygonOffsetFactor: -500
        }
    });
    this.ld.oS(.8);
    this.ld.create({
        Cf: {
            x: 2,
            y: 2
        },
        position: {
            x: this.config.headLightPosition[0] + .05,
            y: this.config.headLightPosition[1],
            z: this.config.headLightPosition[2]
        }
    });
    this.ld.create({
        Cf: {
            x: 2,
            y: 2
        },
        position: {
            x: -this.config.headLightPosition[0] - .05,
            y: this.config.headLightPosition[1],
            z: this.config.headLightPosition[2] += .02
        }
    });
    this.Co = new kk({
        parent: this,
        Xq: !0,
        material: {
            name: "backflare",
            map: Ka.textures.lensFlare2,
            polygonOffsetFactor: -400
        }
    });
    this.Tk = new kk({
        parent: this,
        Xq: !0,
        material: {
            name: "backflare",
            map: Ka.textures.lensFlare2,
            polygonOffsetFactor: -400
        }
    });
    this.Co.create({
        Cf: {
            x: 2,
            y: 1
        },
        position: {
            x: this.config.stopLightPosition[0],
            y: this.config.stopLightPosition[1] + .05,
            z: this.config.stopLightPosition[2] - .1
        }
    });
    this.Co.create({
        Cf: {
            x: 2,
            y: 1
        },
        position: {
            x: -this.config.stopLightPosition[0],
            y: this.config.stopLightPosition[1] + .05,
            z: this.config.stopLightPosition[2] - .1
        }
    });
    var d = MY()
      , e = k => {
        this.Tk.create({
            Cf: {
                x: .6,
                y: .8
            },
            position: {
                x: k,
                y: this.config.stopLightPosition[1] + .07,
                z: this.config.stopLightPosition[2] - .2
            }
        });
        (k = this.Tk.ld[this.Tk.ld.length - 1]) && (k.geometry.dispose(),
        k.geometry = d,
        d.name = "boostFlare",
        d.Ra(),
        k.Na())
    }
    ;
    e(this.config.stopLightPosition[0] + .1);
    e(-this.config.stopLightPosition[0] - .1)
}
;
IS = new tc(16720418);
xE = new tc(6684672);
yE = new tc(6684672);
zE = new tc(3342336);
AE = 1e3;
BE = new pa(0,1,0);
$c.prototype.Hma = function() {
    BE.fromQuaternionY1Y(this.quaternion);
    return BE.y < 0
}
;
$c.prototype.IF = function(d) {
    if (this.Co)
        if (this.Yq && (this.Yq.intensity = d ? 1.1 : .4),
        this.ql && this.ql.material.color.set(d ? IS : xE),
        this.Co && this.Co.oS(d ? 1 : .3),
        this.rI = d,
        this.Tg)
            this.yB.uniforms.glowColor.value = d ? yE : zE;
        else {
            this.Q6();
            var e = new xm(.05,32,16);
            e.Ra();
            this.yB = new Ce({
                uniforms: {
                    c: {
                        type: "f",
                        value: 0
                    },
                    p: {
                        type: "f",
                        value: 6.9
                    },
                    glowColor: {
                        type: "c",
                        value: d ? yE : zE
                    },
                    viewVector: {
                        type: "v3",
                        value: new pa
                    }
                },
                vertexShader: pE,
                fragmentShader: qE,
                side: Pe,
                blending: mg,
                transparent: !0,
                depthWrite: !1
            });
            this.Tg = new vc(e.clone(),this.yB);
            this.Tg.name = "backLight-glow";
            this.Tg.position.set(this.config.stopLightPosition[0] + .1, this.config.stopLightPosition[1], this.config.stopLightPosition[2]);
            this.Tg.scale.multiplyScalar(15);
            this.Do = this.Tg.clone();
            this.Do.name = "backLight-glow2";
            this.Do.position.set(-this.config.stopLightPosition[0] - .1, this.config.stopLightPosition[1], this.config.stopLightPosition[2]);
            this.Tg.Na();
            this.Tg.matrixAutoUpdate = !1;
            this.Do.Na();
            this.Do.matrixAutoUpdate = !1;
            Ra.P(Za.yg, this.Tg, () => {
                this.add(this.Tg)
            }
            );
            Ra.P(Za.yg, this.Do, () => {
                this.add(this.Do)
            }
            )
        }
}
;
$c.prototype.zwa = function() {
    if (this.Tk) {
        var d = Ka.time - (this.KS || 0) < AE;
        this.Tk.oS(d ? 1 : 0);
        this.Yq.intensity = this.rI ? 1.1 : d ? .9 : .4;
        if (d) {
            var e = .95 + .05 * Math.sin(.07 * Ka.time)
              , k = .5 + Math.max(0, Math.min(1, Math.abs(this.LS || this.speed || 0) / 300)) * (1.4 - .5);
            for (let l = 0; l < this.Tk.ld.length; l++) {
                let m = this.Tk.ld[l];
                m.visible = d;
                m.scale.x = d ? e : 1;
                m.scale.y = d ? e : 1;
                m.scale.z = k;
                m.Na()
            }
        }
    }
}
;
$c.prototype.eua = function() {
    var d = new Xd({
        color: 0
    });
    this.ZQ = Array.isArray(this.material) ? this.material.slice() : this.material;
    Array.isArray(this.material) ? this.Ko.forEach(e => {
        this.material[e] = d
    }
    ) : this.material = d;
    this.doorLeft && (this.YQ = Array.isArray(this.doorLeft.material) ? this.doorLeft.material.slice() : this.doorLeft.material,
    Array.isArray(this.material) ? (this.gz.forEach(e => {
        this.doorLeft.material[e] = d
    }
    ),
    this.gz.forEach(e => {
        this.Kb.material[e] = d
    }
    )) : (this.doorLeft.material = d,
    this.Kb.material = d))
}
;
$c.prototype.Dsa = function() {
    this.ZQ && (this.material = this.ZQ,
    this.doorLeft) && (this.doorLeft.material = this.YQ,
    this.Kb.material = this.YQ)
}
;
$c.prototype.destroy = function(d) {
    Ra.A(Za.physics, {
        tell: "updateDriving",
        carId: this.carId,
        keys: {
            forward: !1,
            backwards: !1,
            steerLeft: !1,
            steerRight: !1,
            handbrake: !1
        }
    });
    this.eua();
    d || (Ra.A(Za.nO, {
        target: this,
        position: this.position,
        strength: 50
    }),
    Ra.A(Za.qe, {
        target: this,
        gb: Math.random() < .5 ? Cd.oO : Cd.j1
    }));
    this.uG();
    this.gxa(d);
    setTimeout( () => this.Vea(), 1e3)
}
;
$c.prototype.Lsa = function() {
    Ra.A(Za.V8, {
        target: this
    });
    this.Dsa();
    this.cc.forEach(d => {
        d.rotation.y = 0
    }
    );
    this.alive = !0
}
;
$c.prototype.EA = function(d) {
    d.scene.fq(this.spotLight);
    this.jg.forEach(e => d.scene.remove(e));
    return !1
}
;
$c.prototype.Xfa = function(d) {
    this.flying || this.IF(void 0 !== d && d)
}
;
$c.prototype.zsa = function() {
    Ra.A(Za.physics, {
        tell: "resetCar",
        id: this.carId
    })
}
;
$c.prototype.d7 = function() {
    this.setPosition(this.vG.x, this.vG.y + 1, this.vG.z, this.JP)
}
;
$c.prototype.setPosition = function(d, e, k, l) {
    Ra.A(Za.physics, {
        tell: "positionCar",
        id: this.carId,
        pos: "object" === typeof d ? [d.x, d.y, d.z] : [d, e, k],
        rot: l ? [l.x, l.y, l.z, l.w] : void 0
    })
}
;
$c.prototype.jump = function(d, e) {
    Ra.A(Za.physics, {
        tell: "jumpCar",
        id: this.carId,
        forceUp: void 0 === d ? 1e4 : d,
        forceForward: void 0 === e ? 1e4 : e
    })
}
;
$c.prototype.Qfa = function() {
    this.KS = Ka.time;
    Ra.A(Za.physics, {
        tell: "boostCar",
        id: this.carId,
        force: 1e4
    })
}