bT = ne(df());
PE();
Ac();
rx();
RS();
xf();
Mc();
ie();
oc();
Md();
qp();
mk();
cT = 0;
rd = class extends qh {
    constructor(d) {
        d = _.defaults({}, d, {
            type: "Weapon",
            hr: 10,
            totalAmmo: 0,
            Se: null,
            jsa: 2500,
            Wy: 100,
            range: 50,
            Xc: 1,
            Nr: 10
        });
        super(d);
        this.config = d;
        this.id = cT++;
        this.Se = Math.min(this.config.Se, this.config.hr);
        this.totalAmmo = this.config.totalAmmo;
        this.oG = this.Ag = this.ye = !1;
        this.bone = this.Wi = this.weapon = null;
        this.gA = 0;
        this.Xc = this.config.Xc;
        this.range = this.config.range;
        this.raycaster = new ri(void 0,void 0,void 0,this.range);
        this.gh = null;
        this.f8 = Cd.mla;
        this.Ts = !1;
        this.$wa = new pa(.5,.5,1);
        this.axa = new pa(.07,.07,1);
        this.WF = new pa(0,0,0);
        this.XF = new Ig(0,0,0);
        this.Hr = !0;
        this.Ba = new Ri(16772795,0,10,1);
        this.Ba.matrixAutoUpdate = !1;
        this.worldPosition = new pa;
        this.GO = this.GO.bind(this);
        Ra.D(Za.C2, e => this.T0 = e);
        this.K6 = function() {
            this.Ag = !1;
            var e = Math.min(this.totalAmmo, this.config.hr);
            this.totalAmmo -= e;
            this.Se = e;
            this.gh && Ra.emit(Za.iq, this.label, this.Se, this.totalAmmo, this.Ag);
            this.Ts && this.Fs()
        }
        .bind(this);
        this.K6();
        this.uE = this.uE.bind(this)
    }
}
;
rd.prototype.get = function() {
    return this.weapon
}
;
rd.prototype.H6 = function() {
    this.Se = Math.min(this.totalAmmo, this.config.hr);
    this.totalAmmo = this.config.totalAmmo;
    this.Xc = this.config.Xc;
    this.reload();
    this.gh && Ra.emit(Za.iq, this.label, this.Se, this.totalAmmo, this.Ag)
}
;
rd.prototype.qI = function() {
    qh.prototype.qI.call(this);
    this.oG = !0;
    this.Wi && (this.Wi.visible = !0,
    this.Wi.material.opacity = 1e-4);
    this.Cma || (this.Ba.intensity = 1e-5);
    this.gA = Ka.time - this.config.Wy
}
;
rd.prototype.sI = function() {
    qh.prototype.sI.call(this);
    this.oG = !1;
    this.Wi && (this.Wi.visible = !1)
}
;
rd.prototype.update = function(d, e) {
    if (!this.oG)
        return this.$ra();
    Ka.time - this.gA > this.config.Wy && this.Jl(d, e);
    return !0
}
;
rd.prototype.DI = function() {
    this.weapon.position.copy(this.WF);
    this.weapon.rotation.copy(this.XF);
    this.weapon.Na()
}
;
rd.prototype.reload = function() {
    this.Ag || this.Se === this.config.hr || (this.gh && Ra.emit(Za.iq, this.label, this.Se, this.totalAmmo, this.Ag),
    this.Ts = this.ye,
    this.totalAmmo && (this.Ag = !0,
    setTimeout(this.K6, this.config.jsa)))
}
;
rd.prototype.refresh = function() {
    this.gh && Ra.emit(Za.iq, this.label, this.Se, this.totalAmmo, this.Ag)
}
;
rd.prototype.Fs = function() {
    this.ye || (this.ye = !0,
    this.parent.parent.Fs())
}
;
rd.prototype.nw = function() {
    this.ye && (this.ye = !1,
    this.Ba.intensity = 0)
}
;
rd.prototype.Z5 = function(d, e) {
    if (1 !== this.parent.parent.Rg)
        return !1;
    this.gA = Ka.time;
    if (this.Ag)
        return !1;
    if (!this.Se)
        return this.reload(),
        !1;
    if (e === this.parent.parent.player) {
        this.gh = this.parent.parent.player;
        if (this.gh.state === bT.default.Player.State.STATE_KILLED || this.gh.frozen)
            return !1;
        this.Jla()
    } else
        this.gh = null;
    this.Se--;
    this.weapon ? this.weapon.he(this.worldPosition) : this.worldPosition.set(0, 0, 0);
    this.Iua(d, this.raycaster);
    return !0
}
;
rd.prototype.Jl = function(d, e) {
    if (this.Z5(d, e)) {
        d = new tf(l => {
            e.Ic.length ? this.raycastItems(e.Ic, l, !0) : l([])
        }
        );
        var k = new tf(l => {
            $q("colliders", !0, this.raycaster.ray.origin.toArray(), this.raycaster.ray.direction.toArray(), this.raycaster.far, l)
        }
        );
        tf.all([d, k]).then(l => {
            l = l[0].concat(l[1]);
            l.sort( (m, n) => m.distanceSq - n.distanceSq);
            this.GO(l)
        }
        );
        this.cI(this.worldPosition)
    }
}
;
rd.prototype.e8 = function(d, e) {
    this.gh = null;
    this.worldPosition.set(d.worldPosition.x, d.worldPosition.y, d.worldPosition.z);
    this.Z7(d.ray, this.raycaster);
    e.length && this.raycastItems(e, this.uE, !0);
    this.gA = Ka.time;
    this.cI(d.worldPosition)
}
;
rd.prototype.GO = function(d) {
    var e = new tf(k => {
        $q("colliders", !1, this.raycaster.ray.origin.toArray(), this.raycaster.ray.direction.toArray(), this.raycaster.far, k)
    }
    );
    for (let k = 0; k < d.length; k++) {
        let l = Ka.sceneController.scene.Ez(d[k].uuid);
        l && (this.AP(l.parent) || this.Uua(l, e))
    }
    this.gh && Ra.emit(Za.iq, this.label, this.Se, this.totalAmmo, this.Ag);
    Ra.emit(Za.Jl, this.raycaster.ray, this.worldPosition)
}
;
rd.prototype.Uua = function(d, e) {
    var k = d.Ic || d.parent.Ic;
    k = Ka.xm > 50 ? k : k.slice(0, 1);
    var l = XY.call(this, d);
    d = new tf(m => {
        k.length ? this.raycastItems(k, m, !1) : m([])
    }
    );
    tf.all([d, e]).then(m => {
        m = m[0].concat(m[1]);
        m.sort( (n, q) => n.distanceSq - q.distanceSq);
        l(m)
    }
    )
}
;
ZA = 20;
rK = Array(ZA).fill().map( () => new pa);
fr = 0;
rd.prototype.uE = function(d, e) {
    if ((e = void 0 === e ? null : e) && this.AP(e.parent))
        return !1;
    var k = !1;
    for (let l = 0; l < d.length; l++)
        if (d[l].uuid) {
            if (e instanceof $c) {
                this.Tua(e);
                k = !0;
                break
            }
            e = Ka.sceneController.scene.Ez(d[l].uuid);
            e ? this.AP(e.parent) || (e instanceof bd ? (e.ci(this.parent.parent.player.Ga),
            k = !0) : e.isMesh || e.Er ? this.BS(e, d[l]) : console.log("unsupported element shot: ", e)) : console.log("root element for given ID seems to be removed(i.e. player disconnected): ", e)
        } else
            console.log("root element that got shot has no uuid: ", e);
    return k
}
;
rd.prototype.Tua = function(d) {
    var e = this;
    this.raycastItems(d.Ic, k => {
        var l = !1, m = !1, n = null, q = new pa, E;
        for (let H = 0; H < k.length; H++)
            if (E = d.Yi(k[H].name))
                if (n = n || k[H].point,
                -1 !== E.name.indexOf("window") || -1 !== E.name.indexOf("lamp")) {
                    if ("window_front" === E.name)
                        Ka.xm > 58 && Ra.emit(Za.uR, {
                            o1: 1,
                            target: E,
                            T2: k[H].point,
                            s6: e.raycaster.ray.direction,
                            angle: Math.random() * Math.PI * 2,
                            X8: e.$wa
                        });
                    else {
                        var F = 6724095;
                        "window_front_left" === E.name || "window_front_right" === E.name ? q.set(0, 1, -2) : q.copy(E.position);
                        -1 !== E.name.indexOf("lamp_back") && (F = 16724787);
                        d.Ic.splice(d.Ic.indexOf(E), 1);
                        E.mva(q, F)
                    }
                    if (m)
                        break
                } else
                    e.Gqa(n),
                    Ka.xm > 58 && Ra.emit(Za.uR, {
                        o1: 0,
                        target: E,
                        T2: k[H].point,
                        s6: e.raycaster.ray.direction,
                        angle: Math.random() * Math.PI * 2,
                        X8: e.axa
                    }),
                    l = m = !0;
        l && e.gh && Ra.A(Za.FQ, d)
    }
    )
}
;
dT = new pa(1,1,1);
eT = [{
    type: "hard",
    Le: [Cd.Msa, Cd.Nsa, Cd.Osa, Cd.Psa, Cd.Qsa]
}, {
    type: "ground",
    Le: [Cd.Rsa, Cd.Ssa, Cd.Tsa, Cd.Usa, Cd.Vsa]
}];
rd.prototype.BS = function(d, e) {
    var k = "hard";
    ("terrainMesh" === d.name || d.name.startsWith("terrainTile")) && (k = "ground");
    d = eT.find(l => l.type === k).Le;
    Ra.A(Za.qe, {
        target: null,
        point: e.point,
        gb: d[Math.floor(Math.random() * d.length)],
        KB: !1
    });
    Ra.A(Za.fI, {
        quaternion: Ka.sceneController.ba.get().quaternion,
        position: e.point,
        scale: dT
    })
}
;
rd.prototype.cI = function(d) {
    this.parent.parent.Zra();
    this.Qja();
    Ra.A(Za.qe, {
        target: null,
        point: d,
        gb: this.f8,
        volume: .4,
        KB: !1
    })
}
;
rd.prototype.Gqa = function(d) {
    Ra.A(Za.qe, {
        target: null,
        point: d,
        gb: [Cd.Aoa, Cd.Boa, Cd.Coa][Math.floor(3 * Math.random())]
    })
}
;
rd.prototype.activate = function() {
    qh.prototype.activate.call(this);
    this.gh && Ra.emit(Za.iq, this.label, this.Se, this.totalAmmo, this.Ag);
    this.Zg();
    return this
}
;
rd.prototype.Zy = function(d) {
    qh.prototype.Zy.call(this, d);
    this.bz()
}
;
rd.prototype.drop = function() {
    this.weapon.parent.detach(this.weapon);
    Ka.sceneController.scene.fq(this.weapon);
    Ka.sceneController.scene.Qu(this.weapon);
    Ka.Ha.yoa(this.weapon);
    Ra.A(Za.cs)
}
;
rd.prototype.Dqa = function() {
    this.bone.cE(this.weapon);
    this.O6();
    this.DI()
}
;
rd.prototype.Zg = function() {
    this.weapon.parent === this.bone && console.warn("Weapon already asssigned");
    this.weapon.Ci = "weapon_" + this.id;
    var d = this.parent.parent;
    this.bone = d.bones.RightHand;
    this.weapon.scale.divide(d.scale);
    this.weapon.position.divide(d.scale);
    this.bone.add(this.weapon);
    this.weapon.matrixAutoUpdate = !1;
    Ka.C.LD(this);
    this.Qg(new rp(this.weapon));
    this.Hua();
    return this
}
;
rd.prototype.bz = function() {
    this.weapon.scale.multiply(this.parent.parent.scale);
    this.weapon.position.multiply(this.parent.parent.scale);
    this.weapon.parent ? this.weapon.parent.remove(this.weapon) : this.O6();
    setTimeout( () => {
        this.sc.mesh3d.value = null;
        Ka.C.JH(this)
    }
    , 200);
    this.weapon.frustumCulled = !0;
    this.weapon = null
}
;
rd.prototype.O6 = function() {
    Ra.A(Za.rH, {
        name: "collider_" + this.weapon.Ci
    });
    Ra.A(Za.cs)
}
;
rd.prototype.Tva = function(d, e) {
    var k = e.x - d.x
      , l = e.y - d.y;
    e = e.z - d.z;
    d = Math.sqrt(k * k + l * l + e * e);
    l = 0 === d ? k = 0 : (k = Math.atan2(k, e),
    Math.acos(Tc.clamp(l / d, -1, 1)));
    return {
        x: l,
        y: k
    }
}
;
rd.prototype.Z7 = function(d, e) {
    e.ray.origin.copy(d.origin);
    if (d.direction)
        e.ray.direction.copy(d.direction);
    else if (d.target) {
        let k = (new pa).copy(d.target).sub(e.ray.origin).normalize();
        this.parent.parent.aimingAngle = this.Tva(d.target, e.ray.origin);
        this.parent.parent.ye = !0;
        this.parent.parent.Rg = 1;
        this.parent.parent.XH();
        e.ray.direction.copy(k)
    } else
        console.warn("direction or target missing from shooting data")
}
;
rd.prototype.Iua = function(d, e) {
    var k = 0
      , l = 0;
    e.ray.origin.setFromMatrixPosition(d.H);
    if (this.Xc > 1) {
        k = this.Xc;
        k = void 0 === k ? 1e3 : k;
        l = Math.random();
        let m = Math.random();
        if (m < l) {
            let E = m;
            m = l;
            l = E
        }
        l = [m * k * Math.cos(2 * Math.PI * l / m), m * k * Math.sin(2 * Math.PI * l / m)];
        let {width: n, height: q} = kf;
        k = 2 * l[0] / q;
        l = 2 * l[1] / n
    }
    e.ray.direction.set(k, l, .5).unproject(d).sub(e.ray.origin).normalize()
}
;
rd.prototype.raycastItems = function(d, e, k) {
    cK(d, k, this.raycaster.ray.origin.toArray(), this.raycaster.ray.direction.toArray(), this.raycaster.far, e)
}
;
rd.prototype.AP = function(d) {
    return d === this.parent.parent
}
;
rd.prototype.Hua = function() {
    var d = new Id({
        side: Ud,
        blending: mg,
        transparent: !0,
        depthWrite: !1,
        map: Ka.textures.muzzlePistol1
    })
      , e = new Ff(2.25,2.25,.09,.09);
    e.Ra();
    d = new vc(e,d);
    d.name = "muzzle_flash";
    this.Wi = d;
    this.weapon.add(d);
    d.position.set(0, .75 * .15, .3);
    d.Na();
    d.visible = !1;
    d.matrixAutoUpdate = !1;
    this.weapon.add(this.Ba)
}
;
rd.prototype.Qja = function() {
    this.Wi && (this.oG = !0,
    this.Ba.intensity = 2,
    this.Wi.visible = !0,
    this.Wi.material.opacity = 1,
    this.Wi.material.needsRefresh = !0,
    setTimeout(YY, 40, this))
}
;
rd.prototype.$ra = function() {
    if (1 === this.Xc)
        return this;
    this.Xc -= this.config.Xc / 3;
    this.Xc < 1 && (this.Xc = 1);
    this.T0(this.Xc, this.config.Nr);
    return this
}
;
rd.prototype.Jla = function() {
    this.Xc < this.config.Nr + 1 && (this.Xc += Math.sqrt(this.config.Xc / (this.Xc + 1)) * this.config.Nr * .3333333,
    this.T0(this.Xc, this.config.Nr))
}