YS = ne(df());
wl();
dE();
Ac();
r9();
Bs();
oc();
qp();
Md();
Mc();
ie();
xf();
s9();
t9();
Sf();
Te = YS.default.Player.State;
IE = "undefined" !== typeof SharedArrayBuffer;
Wh = new pa(0,1,0);
JE = () => Zf() ? "Hold the <b>car icon</b> to summon a vehicle" : "Hold <b>X</b> to summon a vehicle";
bd = class extends ki {
    constructor(d) {
        super();
        if (void 0 === d.tm)
            throw Error("actorId is required");
        var e = {
            alive: !0,
            pAa: null,
            tm: d.tm,
            ye: !1,
            aimingAngle: null,
            Rg: 0,
            animation: null,
            attachments: new Set,
            bbox: null,
            bones: {},
            ze: !1,
            uf: new pa,
            rg: 0,
            Pf: 0,
            Ho: 0,
            mE: 0,
            hg: !0,
            $M: !1,
            aN: 0,
            hu: !1,
            lBa() {},
            Y0: !1,
            direction: new pa,
            pz: null,
            Ec: {
                hc: !1
            },
            Zm: 0,
            GT: !1,
            Mz: 0,
            yf: !1,
            inventory: new nk({
                parent: this
            }),
            bna: Ka.time,
            rp: Ka.time,
            Ud: new pa,
            ue: new pa(0,0,0),
            fk: new pa,
            player: d.player || null,
            PA() {},
            C6: 0,
            sceneController: null,
            skeleton: null,
            state: 0,
            m1: 0,
            ZO: new Xc,
            vH: !1,
            cT: 1,
            uI: 1,
            xg: null
        };
        Object.assign(this, e);
        this.config = d;
        this.CF = He.prototype.CF;
        this.kd = this.kd.bind(this);
        this.bN = this.bN.bind(this);
        this.GQ = this.GQ.bind(this);
        this.DA = this.DA.bind(this);
        this.si = new Yg(this,this.tm);
        this.receiveShadow = this.castShadow = !0;
        this.$S = !1;
        this.GP = 0;
        this.Oo = {
            XZ: null,
            R4: null,
            U4: null,
            onLoad: null
        };
        this.config.content && (this.si.jn = !0)
    }
}
;
bd.prototype.clone = function() {
    this.$S || console.warn("Cloning Actor using .clone() this should be only done by Ragdoll.Use Loader.getObject(assetConfig) to get proper Actor instance with correct actorId assigned");
    return (new ki).copy(this)
}
;
bd.prototype.destroy = function(d) {
    this.inventory.destroy();
    this.si.enabled && this.si.disable();
    this.si.destroy();
    this.parent && this.parent.remove(this);
    (d || this.sceneController.scene).remove(this);
    return this
}
;
bd.prototype.init = function() {
    if (this.yf)
        console.warn("Actor already initialized");
    else {
        this.yf = !0;
        var d = Ka.meshes[this.config.content.src][this.config.content.body];
        if (!d)
            throw Error("Asset: " + this.config.content.src + "/" + this.config.content.body + " is missing!");
        d = wA(d);
        this.geometry = d.geometry;
        this.material = d.material;
        this.skeleton = d.skeleton;
        this.bindMatrix = d.bindMatrix;
        this.bindMatrixInverse = d.bindMatrixInverse;
        d.children.slice().forEach(e => {
            this.add(e)
        }
        );
        this.Ya = d.Ya;
        this.name = this.config.content.body;
        this.config.scale && (this.scale.fromArray(this.config.scale),
        this.$(!0));
        this.Mla();
        this.bbox = uY(this);
        this.pN();
        Object.seal(this)
    }
}
;
bd.prototype.Mla = function() {
    this.Y0 = !0;
    this.bones = sJ(this.skeleton);
    this.ib = new Wk({
        target: this
    });
    this.En = new wp(this,"right");
    this.rl = new wp(this,"left");
    this.Ic = [this]
}
;
bd.prototype.Zha = function() {
    this.alive = !1;
    this.inventory.Jb && this.inventory.Jb.drop();
    this.Gpa && this.Gpa.call(void 0)
}
;
bd.prototype.Fs = function() {
    this.ye = !0;
    this.player && this.player.state === Te.STATE_IDLE && this.kd(Jc.xb.pistolAim);
    new Bd.wc({
        x: this.Rg
    }).to({
        x: 1
    }, 150).onUpdate(d => {
        this.Rg = d.x
    }
    ).start()
}
;
bd.prototype.nw = function() {
    this.ye = !1;
    this.inventory.Jb && this.inventory.Jb.nw();
    new Bd.wc({
        x: this.Rg
    }).to({
        x: 0
    }, 150).onUpdate(d => {
        this.Rg = d.x
    }
    ).onComplete( () => {
        this.aimingAngle = null;
        this.ib.ab.os(["Neck", "Neck1"]);
        this.rl.clear();
        this.En.clear();
        if (this.player) {
            let d = this.player.state === Te.STATE_RUNNING;
            d || this.player.state === Te.STATE_WALKING ? this.YD(d, !1, this.player.Wf, this.player.Xf, this.player.jh, this.player.ef) : this.player.state === Te.STATE_IDLE && this.kd(Jc.xb.breathingIdle)
        }
    }
    ).start()
}
;
bd.prototype.Zra = function() {
    new Bd.wc({
        x: .15
    }).to({
        x: 0
    }, 200).onUpdate(d => {
        this.C6 = d.x
    }
    ).start()
}
;
bd.prototype.PH = function() {
    this.si.enabled ? (this.$(),
    this.config.physicsEnabled && this.si.disable(),
    this.inventory.Jb && this.inventory.Jb.Dqa(),
    this.alive = !0,
    this.animation && this.animation.play()) : console.warn("Ragdoll mode is not enabled!")
}
;
bd.prototype.Qqa = function(d) {
    this.config.physicsEnabled ? this.si.enabled ? console.error("Ragdoll already enabled") : (this.animation && this.animation.stop(),
    this.kd(Jc.xb.breathingIdle),
    this.si.enable(),
    setTimeout( () => {
        this.PH();
        d()
    }
    , 1e3)) : d()
}
;
bd.prototype.AR = function() {
    this.si.enabled || (this.animation && this.animation.stop(),
    Ra.K(Za.qe, {
        target: Ka.sceneController.scene,
        point: this.position,
        gb: Cd.Wua,
        volume: .4
    }),
    this.config.physicsEnabled && this.si.enable())
}
;
bd.prototype.T9 = function() {
    this.animation && this.animation.stop();
    return this.skeleton.bones
}
;
bd.prototype.z4 = function(d) {
    Wh.set(0, 0, d * Ka.P * (this.hu ? this.uI : this.cT));
    Wh.applyQuaternionZ(this.quaternion);
    this.Ud.copy(this.position).add(Wh)
}
;
bd.prototype.Roa = function(d, e) {
    var k = Ka.P * (this.hu ? this.uI : this.cT);
    Wh.set(-d * k, 0, e * k);
    Wh.applyQuaternion(this.quaternion);
    this.Ud.copy(this.position).add(Wh)
}
;
bd.prototype.Tma = function() {
    this.position.y > this.Zm + .02 || (Wh.set(0, 1, 1),
    Wh.applyQuaternion(this.quaternion).multiplyScalar(2.3),
    this.ue.copy(Wh));
    this.vH = !1
}
;
zl = new pa;
pk = [];
Ks = [];
KE = [];
ZS = [0, -1, 0];
bd.prototype.Pga = function(d) {
    if (this.Y0) {
        zl.copy(this.position);
        zl.y += .3;
        zl.toArray(pk);
        this.direction.toArray(KE);
        ar(d, !0, zl, this.direction, 3, this.bN);
        if (this.aN > 0) {
            this.aN--;
            let e = !1;
            Ls.copy(this.direction).applyAxisAngle(NE, ME);
            ar(d, !0, zl, Ls, LE, k => {
                k[0] && (e = !0)
            }
            );
            e || (Ls.copy(this.direction).applyAxisAngle(NE, -ME),
            ar(d, !0, zl, Ls, LE, k => {
                k[0] && (e = !0)
            }
            ));
            this.$M = e
        } else
            this.$M = !1;
        if (!this.player.Ga)
            if (IE) {
                (this.hu = Ka.game.Lo.Wla()) && (this.uI = pK(this.direction, Ka.game.Lo.nka(), !0));
                this.GP = d = Ka.game.Lo.Yka();
                let {height: e, normal: k} = Ka.sceneController.Tf(pk[0], pk[2], !0, !0)
                  , l = this.position.y + .3;
                this.DA([Math.abs(l - e) < Math.abs(l - d) ? e : d, e, d, k])
            } else {
                Ks[0] = pk[0];
                Ks[1] = pk[1] + 1.5;
                Ks[2] = pk[2];
                let e = pk.slice();
                IY(["collidersAndChildren", "surfaceColliders"], [!1, !1], [pk, Ks], [KE, ZS], [2, 250], [this.GQ, k => {
                    this.GP = k = k.length ? k[0].point.y : -1 / 0;
                    var {height: l, normal: m} = Ka.sceneController.Tf(e[0], e[2], !0, !0);
                    this.DA([Math.max(l, k), l, k, m])
                }
                ])
            }
    }
}
;
LE = .4;
ME = .7;
NE = new pa(0,1,0);
Ls = new pa;
yp = new pa;
bd.prototype.bN = function(d) {
    var e = d[0];
    e ? (e.object !== this.player.Zc && (Ra.emit(Za.Zc, e.object),
    this.player.Zc = e.object),
    e.distanceSq < 121 && (yp.subVectors(this.position, e.object.position),
    yp.y = 0,
    yp.normalize(),
    ar([this, e.object], !0, e.object.position, yp, 11, k => {
        if (2 === k.length && k[0].object === this) {
            k = yp.multiplyScalar(1).add(e.object.Zj(k[1]));
            let l = Ka.sceneController.Tf(k.x, k.z);
            k.y = Math.max(l, this.GP);
            this.setPosition(k)
        }
    }
    )),
    this.aN = 8) : null !== this.player.Zc && (Ra.emit(Za.Zc, null),
    this.player.Zc = null)
}
;
bd.prototype.GQ = function(d) {
    this.hu = !!d[0]
}
;
OE = new pa;
bd.prototype.I7 = function() {
    OE.copy(this.position);
    Ka.sceneController.R1(OE, this.DA)
}
;
bd.prototype.DA = function(d) {
    var [,e,k,l] = d;
    d = this.position.y + .3;
    this.Zm = (this.GT = Math.abs(d - e) < Math.abs(d - k)) ? e : k;
    this.cT = Math.abs(this.position.y - e) < 2 ? pK(this.direction, l) : 1;
    if (!this.ze && this.player) {
        d = (Ka.time - this.rp) / 1e3;
        d > 5 && (d = .001);
        this.rp = Ka.time;
        Wh.copy(this.ue).multiplyScalar(d);
        this.Ud.add(Wh);
        this.Ud.y = Math.max(this.Zm, this.Ud.y);
        var k = -5 * d;
        this.ue.x *= k;
        this.ue.z *= k;
        this.Ud.y < this.Zm + .01 ? (this.player.state === Te.Lh && !1 === this.vH && this.player.hq(this.player.e6, !0),
        this.xg && (this.IN(),
        Ra.emit(Za.Sm, JE())),
        this.Ud.y = this.Zm,
        this.player.state !== Te.Lh && (this.ue.y = 0)) : this.player.Ga || (this.xg ? (this.ue.y += (-6 - this.ue.y) * Math.min(1, 2 * d),
        this.Ud.y - this.Zm < 5 && (this.IN(),
        Ra.emit(Za.Sm, JE()))) : this.ue.y -= 9.81 * d);
        this.player && !this.player.Ga && this.Ud.y !== this.position.y && this.player.Os();
        this.position.y = this.Ud.y
    }
}
;
bd.prototype.ija = function(d) {
    this.ze = !0;
    this.kd(d % 2 === 0 ? Jc.xb.enteringCar : Jc.xb.enteringCarMirrored, () => {
        this.driving()
    }
    )
}
;
bd.prototype.driving = function(d) {
    this.kd(Jc.xb.driving, null, null, () => {
        this.rotation.set(0, 0, 0);
        this.skeleton.bones[0].position.set(.01, .87, .02);
        this.$();
        this.ib.ab.zh("LeftLeg", .4, 0, 0);
        this.ib.ab.zh("RightLeg", .4, 0, 0);
        d && d()
    }
    )
}
;
bd.prototype.pja = function(d, e) {
    d % 2 ? this.kd(Jc.xb.exitingCarMirrored, e, e) : this.kd(Jc.xb.exitingCar, e, e);
    this.ib.ab.os(["LeftLeg", "RightLeg"]);
    this.En.clear();
    this.rl.clear()
}
;
bd.prototype.YD = function(d, e, k, l, m, n) {
    e ? m && k && !n ? this.q_(Jc.xb.walkBackward, d ? Jc.xb.runStrafeLeft : Jc.xb.strafeLeft) : m && l && !n ? this.q_(Jc.xb.walkBackward, d ? Jc.xb.runStrafeRight : Jc.xb.strafeRight) : k && !n ? this.kd(d ? Jc.xb.runStrafeLeft : Jc.xb.strafeLeft) : l && !n ? this.kd(d ? Jc.xb.runStrafeRight : Jc.xb.strafeRight) : m && !n ? this.kd(Jc.xb.walkBackward) : this.kd(d ? Jc.xb.running : Jc.xb.normalWalk) : this.kd(d ? Jc.xb.running : Jc.xb.normalWalk)
}
;
bd.prototype.q_ = function(d, e) {
    this.ib.hS(d, e, .5)
}
;
bd.prototype.run = function(d) {
    this.player && (this.player.state = Te.STATE_RUNNING);
    var e = this.player;
    this.YD(!0, this.ye || !!this.aimingAngle, e && e.Wf, e && e.Xf, e && e.jh, e && e.ef);
    this.ib.ab.o8 = d ? 1.15 : 1
}
;
bd.prototype.ixa = function() {
    this.player ? this.player.state = Te.STATE_WALKING : this.state = Te.STATE_WALKING;
    var d = this.player;
    this.YD(!1, this.ye || !!this.aimingAngle, d && d.Wf, d && d.Xf, d && d.jh, d && d.ef)
}
;
bd.prototype.Hja = function() {
    this.player.state = Te.Lh;
    this.kd(Jc.xb.jump)
}
;
bd.prototype.lia = function() {
    if (!this.xg)
        return Ka.Ha.Ea({
            modelClass: "parachute"
        }).then(d => {
            this.kd(Jc.xb.hangingIdle);
            this.xg || (this.xg = d,
            d.position.set(.02, 1.3, .1),
            d.Na(),
            this.add(d),
            this.tla())
        }
        )
}
;
bd.prototype.IN = function() {
    this.xg && (this.En.clear(),
    this.ib.ab.os(aT),
    this.rl.clear(),
    this.ib.ab.os($S),
    this.remove(this.xg),
    this.xg = null,
    Ka.sceneController.ba.rS(null),
    Ka.game.O.eu(!1),
    this.player.Ga || Ra.C(Za.jR))
}
;
pn = new pa;
jj = new pa;
bd.prototype.zva = function() {
    var d = this;
    my(function*() {
        yield d.lia();
        Ka.sceneController.ba.O_(d.xg, d.rotation.y);
        var e = Ka.sceneController.ba
          , k = d.rotation.y + Math.PI;
        d.he(pn);
        pn.y += e.Bm;
        var l = e.fa.position.distanceTo(pn);
        new Bd.wc({
            t: 0
        }).to({
            t: 1
        }, 2e3).easing(Bd.Hg.pq.mf).onUpdate(m => {
            ({t: q} = m);
            m = .01 + 1.39 * q;
            var n = k + (k - k) * q;
            var q = l + (10 - l) * q;
            d.he(jj);
            jj.y += e.Bm;
            jj.x += Math.cos(n) * e.yI.x * e.Js;
            jj.z += -Math.sin(n) * e.yI.z * e.Js;
            var E = Math.sin(m);
            pn.set(q * E * Math.sin(n), q * Math.cos(m), q * E * Math.cos(n));
            e.fa.position.copy(jj).add(pn);
            e.fa.lookAt(jj);
            e.fa.$()
        }
        ).onComplete( () => {
            e.target.position.copy(d.position);
            e.target.position.y += e.Bm;
            e.pa.$a.Ca = 1.4;
            e.pa.$a.theta = k;
            e.pa.$a.radius = 10;
            e.rS(1.4);
            e.pa.be.theta = 0;
            e.pa.be.Ca = 0;
            e.Xd = !1;
            e.pa.enabled = !0;
            e.Sf = !0
        }
        ).start()
    })
}
;
qn = new pa;
zp = new pa;
bd.prototype.tla = function() {
    var d = this.bones.Head
      , e = this.bones.LeftArm
      , k = this.bones.RightArm;
    if (d && e && k) {
        d.he(qn);
        zp.copy(qn);
        d = new pa;
        var l = new pa;
        k.he(d);
        e.he(l);
        d.sub(l).setY(0).normalize();
        e = new pa(0,1,0).applyQuaternion(this.quaternion);
        k = new pa(0,0,1).applyQuaternion(this.quaternion);
        qn.addScaledVector(d, -.27);
        qn.addScaledVector(e, .1);
        qn.addScaledVector(k, .1);
        zp.addScaledVector(d, .27);
        zp.addScaledVector(e, .1);
        zp.addScaledVector(k, .1);
        this.rl.Kl(qn);
        this.En.Kl(zp);
        this.ib.ab.zh("LeftHand", .75 * -Math.PI, 0, 0);
        this.ib.ab.zh("RightHand", .75 * -Math.PI, 0, 0)
    }
}
;
bd.prototype.Kta = function(d) {
    null !== d && (Jc.xb[d] ? (this.player ? this.player.state = Te.KJ : this.state = Te.KJ,
    this.kd(Jc.xb[d])) : console.error("Actor: Animation does not exist:", d))
}
;
bd.prototype.jump = function() {
    this.xg || (this.player && (this.player.state = Te.Lh),
    this.vH = !0,
    this.kd(Jc.xb.jump))
}
;
bd.prototype.s8 = function() {
    this.player && (this.player.state = Te.STATE_IDLE);
    this.kd(this.ye || this.aimingAngle ? Jc.xb.pistolAim : Jc.xb.breathingIdle)
}
;
bd.prototype.getUp = function() {
    this.kd(Jc.xb.getUp)
}
;
bd.prototype.getUpSlow = function() {
    this.kd(Jc.xb.getUpSlow, () => {}
    )
}
;
bd.prototype.kd = function(d, e, k, l) {
    if (this.Oo.XZ !== d || this.Oo.R4 !== e || this.Oo.U4 !== k || this.Oo.onLoad !== l) {
        this.ib.hN();
        this.Oo.XZ = d;
        this.Oo.R4 = e;
        this.Oo.U4 = k;
        this.Oo.onLoad = l;
        var m = d;
        "string" === typeof d && (m = {
            fileName: d + ".bvh",
            Fe: !0
        });
        this.PA && (this.PA(),
        this.PA = null);
        this.PA = k;
        m.fileName === this.ib.fileName && m.ki === this.ib.ki || this.ib.load(m, l, () => {
            this.PA = null;
            e && e()
        }
        )
    }
}
;
bd.prototype.Vja = function() {
    if (this.alive) {
        this.lookAt(this.pz.mxa.position);
        var d = this.Zj(new pa(0,0,0))
          , e = this.pz.mxa.Zj(new pa(0,0,0));
        d = d.distanceToSquared(e);
        d > this.pz.distanceSq + .25 ? this.lT(7 * .025 * Ka.P) : d < this.pz.distanceSq - .25 && this.lT(7 * -.025 * Ka.P);
        this.player && (this.player.state = Te.STATE_RUNNING)
    }
}
;
bd.prototype.setPosition = function(d, e) {
    e = void 0 === e || e;
    this.position && (this.Ud.copy(d),
    this.position.copy(this.Ud),
    !this.player.Ga) && e && this.I7()
}
;
bd.prototype.update = function(d) {
    30 === this.m1++ && (this.m1 = 0,
    this.Nl());
    d = He.prototype.Gwa.call(this, d);
    if (this.alive && (!this.player || this.player.state !== Te.STATE_KILLED)) {
        this.ze || this.pz && this.Vja();
        if (this.player) {
            this.fk.copy(this.position);
            this.direction.set(this.H.elements[8], this.H.elements[9], this.H.elements[10]).normalize();
            var e = this.hu && this.uI < .5;
            this.ze || e || this.$M || void 0 === this.Ud.x || (this.position.x = this.Ud.x,
            this.position.y = this.Ud.y,
            this.position.z = this.Ud.z,
            this.player && this.player.Cw());
            !IE || this.player.Ga || this.player.vehicle || Ka.game.Lo.tua(this.Ud, this.direction)
        } else
            this.state === Te.STATE_WALKING && this.lT(.03 * Ka.P);
        this.inventory.Jb && this.inventory.Jb.gA - Ka.time > 1e3 && (this.ye = !1,
        this.Rg = 0);
        this.inFrustum && (this.player && this.player.state === Te.STATE_DRIVING && !this.aimingAngle && this.player.vehicle && this.ula(),
        e = !1,
        this.si.enabled || (d > 2500 ? Math.random() > .666 && (e = !0,
        this.ib.update()) : this.ib.update()),
        d > 2500 ? (e || Math.random() > .66) && this.$() : (!this.player || this.player.state !== Te.STATE_DRIVING && this.player.state !== Te.STATE_PASSENGER) && this.$())
    }
}
;
Al = new pa;
Bl = new pa;
Cl = {
    x: -.4,
    y: -.4,
    z: -1.2
};
Dl = {
    x: -.6,
    y: -1.3,
    z: -1.3
};
El = {
    x: -.4,
    y: .4,
    z: 1.2
};
Fl = {
    x: -.6,
    y: 1.3,
    z: 1.3
};
$S = ["LeftForeArm", "LeftHand"];
aT = ["RightForeArm", "RightHand"];
globalThis.Qa = Cl;
globalThis.Eb = El;
globalThis.hb = Dl;
globalThis.Vb = Fl;
bd.prototype.ula = function() {
    var d = this.player.vehicle;
    if (d && d.steeringWheel) {
        var e = d.steeringWheel;
        d = e.rotation.z;
        d = Math.abs(d) * Math.sign(d);
        if (void 0 === e.uX) {
            let F = .15;
            e.traverse(H => {
                H.geometry && (H.geometry.Z || H.geometry.La(),
                H = H.geometry.Z.radius,
                H > F) && (F = H)
            }
            );
            e.uX = F
        }
        var k = .45 * Math.PI
          , l = .5 * Math.PI
          , m = e.uX - .02
          , n = Math.cos(d)
          , q = Math.sin(d)
          , E = Math.abs(d);
        k = E <= k ? 0 : E >= l ? 1 : (E - k) / (l - k);
        Al.set(m * n, m * q, 0);
        e.Zj(Al);
        Bl.set(-m * n, -m * q, 0);
        e.Zj(Bl);
        d > 0 ? (Al.set((m - .09 * k) * n, (m - .09 * k) * q, .1 * k),
        e.Zj(Al),
        this.rl.Kl(Al),
        this.ib.ab.zh("LeftHand", (-Math.PI / 3 + d) * (1 - k), 0, Math.PI / 2 * k),
        k >= 1 ? (this.ib.ab.zh("RightArm", El.x, El.y, El.z),
        this.ib.ab.zh("RightForeArm", Fl.x, Fl.y, Fl.z),
        this.ib.ab.os(["RightHand"])) : k > 0 ? (this.En.Kl(Bl),
        e = this.ib.ab,
        m = e.Fp.RightArm,
        n = e.Fp.RightForeArm,
        m && (m.set(m._x + (El.x - m._x) * k, m._y + (El.y - m._y) * k, m._z + (El.z - m._z) * k),
        e.oh.RightArm.Fl(m)),
        n && (n.set(n._x + (Fl.x - n._x) * k, n._y + (Fl.y - n._y) * k, n._z + (Fl.z - n._z) * k),
        e.oh.RightForeArm.Fl(n)),
        this.ib.ab.zh("RightHand", -Math.PI / 3 * (1 - k) - d * (1 - k), 0, 0)) : (this.En.Kl(Bl),
        this.ib.ab.zh("RightHand", -Math.PI / 3 - d, 0, 0))) : (Bl.set(-(m - .09 * k) * n, -(m - .09 * k) * q, .1 * k),
        e.Zj(Bl),
        this.En.Kl(Bl),
        this.ib.ab.zh("RightHand", (-Math.PI / 3 - d) * (1 - k), 0, -Math.PI / 2 * k),
        k >= 1 ? (this.ib.ab.zh("LeftArm", Cl.x, Cl.y, Cl.z),
        this.ib.ab.zh("LeftForeArm", Dl.x, Dl.y, Dl.z),
        this.ib.ab.os(["LeftHand"])) : k > 0 ? (this.rl.Kl(Al),
        e = this.ib.ab,
        m = e.Fp.LeftArm,
        n = e.Fp.LeftForeArm,
        m && (m.set(m._x + (Cl.x - m._x) * k, m._y + (Cl.y - m._y) * k, m._z + (Cl.z - m._z) * k),
        e.oh.LeftArm.Fl(m)),
        n && (n.set(n._x + (Dl.x - n._x) * k, n._y + (Dl.y - n._y) * k, n._z + (Dl.z - n._z) * k),
        e.oh.LeftForeArm.Fl(n)),
        this.ib.ab.zh("LeftHand", -Math.PI / 3 * (1 - k) + d * (1 - k), 0, 0)) : (this.rl.Kl(Al),
        this.ib.ab.zh("LeftHand", -Math.PI / 3 + d, 0, 0)))
    }
}
;
Ap = new pa;
Gl = new pa;
new pa;
bd.prototype.XH = function() {
    var d = this.aimingAngle.y
      , e = this.aimingAngle.x
      , k = this.player && (this.player.state === Te.STATE_DRIVING || this.player.state === Te.STATE_PASSENGER);
    k && this.E7(d, !0);
    var l = Math.sin(e);
    Ap.set(-l * Math.sin(d), -Math.cos(e), -l * Math.cos(d));
    Ap.y += this.C6;
    Ap.normalize();
    (d = this.bones.RightArm) && (d.he(Gl),
    Gl.addScaledVector(Ap, 10),
    this.En.Kl(Gl, null, this.Rg),
    !this.player || k || this.player.ef ? k || this.rl.clear() : (k = this.bones.RightHand,
    this.bones.LeftArm && (k.he(Gl),
    Gl.y -= .1,
    this.rl.Kl(Gl, null, this.Rg))))
}
;
bd.prototype.ci = function(d) {
    if (!this.alive)
        return this;
    !d && this.player && Ra.A(Za.R5, this.player);
    return this
}
;
Wp = null;
bd.prototype.A2 = function(d, e, k) {
    e = void 0 === e ? {} : e;
    this.Ec.hc && !k ? this.Ec.hc = !1 : (this.player.state !== Te.STATE_RUNNING && this.run(),
    this.ze = !0,
    Ka.ra.Kja(this.position, d, l => {
        this.ze = !1;
        l.length ? (l.push([d.x, d.z]),
        Wp = null,
        this.Ec = {
            abort: !1,
            done: e.done,
            aborted: e.aborted,
            nodes: l,
            zu: e.zu,
            hc: !0,
            steps: l.length
        }) : ("function" === typeof e.Gja && e.Gja(),
        this.Ec.hc = !1)
    }
    ))
}
;
bd.prototype.BO = function(d) {
    var e = this.Ec.nodes.length
      , k = e > 0;
    if (this.player && (this.Ec.abort || this.player.Wf || this.player.Xf || this.player.ef || this.player.jh))
        this.ze = !1,
        this.Ec.hc = !1,
        "function" === typeof this.Ec.aborted && this.Ec.aborted();
    else if (k || d) {
        k = null;
        var l = Number.MAX_SAFE_INTEGER;
        for (let q = 0; q !== e; ++q) {
            var m = this.position.x - this.Ec.nodes[q][0];
            let E = this.position.z - this.Ec.nodes[q][1];
            m = m * m + E * E;
            m < l && (l = m,
            k = q)
        }
        if (null !== k) {
            var n = this.Ec.nodes[k];
            n = new pa(n[0],this.position.y,n[1]);
            e = k > 0;
            l = n.distanceTo(this.position);
            if (e || l < .3) {
                e ? this.Ec.nodes.splice(0, k) : this.Ec.nodes.shift();
                this.BO();
                return
            }
            Wp === n && Wp.distanceTo(this.position) < l && (d = !0)
        } else
            d = !0;
        d ? this.A2(this.Ec.zu(), {
            done: this.Ec.done,
            aborted: this.Ec.aborted,
            zu: this.Ec.zu
        }, !0) : (Wp = n,
        this.Dja(n),
        this.player && !this.player.Ga && this.player.Os())
    } else
        d = this.Ec.zu(),
        d.distanceTo(this.position) > 2.5 ? (false,
        this.BO(!0)) : (false,
        this.Ec.hc = !1,
        "function" === typeof this.Ec.done && this.Ec.done())
}
;
bd.prototype.Dja = function(d) {
    d = Math.atan2(d.x - this.position.x, d.z - this.position.z);
    this.player ? this.player.iS(d) : this.rotation.y = d
}
;
bd.prototype.E7 = function(d, e) {
    this.Yga(d, e)
}
;
bd.prototype.Yga = function() {
    var d = Math.PI / 2
      , e = {
        dude: "Head",
        soldier: "Head"
    }
      , k = 2 * Math.PI;
    return function(l, m) {
        l = ((l + Math.PI - (m ? this.parent.us : this.rotation.y)) % k + k) % k;
        l > Math.PI && (l -= k);
        m = this.Mz > l ? -1 : 1;
        Math.abs(l) > d && (l = m * d);
        this.Mz += Math.min(Math.abs(l - this.Mz), .25) * m;
        l = .5 * this.Mz;
        this.ZO._y = Math.sin(l);
        this.ZO._w = Math.cos(l);
        this.ib.ab.aI(e[this.config.modelClass] || "Neck1", this.ZO)
    }
}();
bd.prototype.nga = function() {
    this.ib.ab.mb = null
}
;
bd.prototype.xM = function(d, e) {
    if (this.parent) {
        if (this.parent === d)
            return;
        e.cE(this)
    }
    e.CP && !d.CP && e.remove(this);
    d !== e && d.cE(this)
}
;
bd.prototype.OA = function() {
    var d = ki.prototype.OA.call(this);
    d.animation = this.ib.fileName;
    d.animationFrame = this.ib.ab.frame;
    d.type = "actor";
    return d
}
;
qK = new pa(0,1,0)