oc();
Ac();
Mc();
ie();
xf();
mx();
hE();
Md();
eS = new pa;
He = class extends vc {
    constructor(d) {
        super();
        var e = {
            alive: !0,
            bbox: null,
            Md: null,
            uf: null,
            mE: 0,
            bu: null,
            sc: {},
            kF: [],
            config: d,
            direction: new pa,
            Du: !1,
            mz: null,
            groups: [],
            hp: 100,
            inFrustum: !1,
            yf: !1,
            index: null,
            Sj: !1,
            bna: Ka.time,
            Ud: new pa,
            fk: new pa,
            xv: new pa,
            wFa: null,
            raycast: null,
            V6: !1,
            Ic: [],
            uuid: null,
            sceneController: null,
            Ci: "",
            parentPlayer: null,
            Xr() {}
        };
        Object.keys(e).forEach(k => {
            this[k] = (void 0 !== this[k] ? this : e)[k]
        }
        );
        if ((!this.config || !this.config.content) && (!this.config || !this.config.content))
            return;
        this.uuid = d.uuid;
        this.sceneController = d.sceneController || this.sceneController;
        Object.getPrototypeOf(this) === He.prototype && Object.seal(this)
    }
}
;
He.prototype.Qg = function(d) {
    return As.prototype.Qg.call(this, d)
}
;
He.prototype.IH = function(d) {
    return As.prototype.IH.call(this, d)
}
;
He.prototype.sna = function() {
    if (this.config.audio && (Ra.C(Za.W3, {
        audio: this.config.audio,
        modelClass: this.config.modelClass
    }),
    this.config.audio.loop)) {
        let d = this.config.BAa || {
            volume: .9,
            EDa: !0,
            range: 5
        };
        setTimeout( () => {
            Ra.A(Za.gR, {
                target: this,
                gb: this.config.audio.loop,
                play: !0,
                volume: d.volume,
                range: d.range,
                xf: {
                    xf: "in",
                    to: .9,
                    delay: 0,
                    time: 4e3
                }
            })
        }
        , 2e3)
    }
}
;
He.prototype.WP = function() {
    this.sna();
    if (this.config.content) {
        var d = Ka.meshes[this.config.content.src][this.config.content.body];
        if (!d) {
            if (!this.NIa)
                throw Error("Asset: " + this.config.content.src + "/" + this.config.content.body + " is missing!");
            console.warn("Asset: " + this.config.content.src + "/" + this.config.content.body + " is missing!"),
            console.log("Available objects in " + this.config.content.src + " file: "),
            _.map(Ka.meshes[this.config.content.src], (k, l) => {
                console.log(l);
                d = d || k
            }
            )
        }
        d = d.clone();
        this.geometry = d.geometry;
        this.material = this.i3 ? Array.isArray(d.material) ? d.material.map(k => k.clone()) : d.material.clone() : d.material;
        this.copy(d);
        this.config.position ? this.position.set(this.config.position.x, this.config.position.y, this.config.position.z) : this.position.copy(d.position);
        this.config.rotation ? this.rotation.set(this.config.rotation.x, this.config.rotation.y, this.config.rotation.z) : this.rotation.copy(d.rotation);
        this.config.scale ? Array.isArray(this.config.scale) ? this.scale.fromArray(this.config.scale) : this.scale.copy(this.config.scale) : this.scale.copy(d.scale);
        this.traverse(rY);
        this.$();
        if (this.config.physicsEnabled)
            if ("all" === this.config.content.bodyPhysics) {
                this.QP(this, this, this.name + Tq(8), this.position, this.rotation, this.scale);
                for (var e = 0; e < this.children.length; e++) {
                    let k = this.children[e]
                      , l = k.he(eS);
                    this.QP(k, k, k.name + Tq(8), l, k.rotation, k.scale)
                }
            } else {
                if (this.config.content.bodyPhysics) {
                    d = Ka.meshes[this.config.content.src][this.config.content.bodyPhysics];
                    if (!d)
                        throw Error("Asset: " + this.config.content.src + "/" + this.config.content.bodyPhysics + " is missing!");
                    e = ZJ(d.geometry, this.scale)
                } else
                    e = ZJ(this.geometry, this.scale);
                this.bu = new vc(e,new Id({
                    color: 1193046
                }));
                this.config.physics && this.QP(this.bu, this, this.name + Tq(8), this.position, this.rotation, this.scale)
            }
        this.Gua()
    }
    this.Y5 && this.Y5()
}
;
He.prototype.QP = function(d, e, k, l, m, n) {
    e.Ci = k;
    Ra.A(Za.qH, {
        mesh: d,
        name: k,
        Ci: k,
        target: e,
        type: "mesh",
        pos: [l.x, l.y, l.z],
        rot: [m.x, m.y, m.z],
        scale: [n.x, n.y, n.z],
        mass: this.config.physics.mass,
        size: [1, 1, 1]
    })
}
;
He.prototype.Gua = function() {
    this.config.eQ && Object.keys(this.config.eQ).forEach(d => {
        var e = this.config.eQ[d];
        d = this.material[d];
        e.repeat && (e.repeat.x && (d.map.repeat.x = e.repeat.x),
        e.repeat.y) && (d.map.repeat.y = e.repeat.y)
    }
    )
}
;
He.prototype.mva = function(d, e) {
    this.uG() && (Ra.A(Za.qe, {
        target: this,
        gb: Cd.nxa
    }),
    Ra.A(Za.O4, {
        offset: d,
        color: e,
        target: this
    }),
    this.destroy())
}
;
He.prototype.destroy = function() {
    (this.parent || this.sceneController.get()).remove(this)
}
;
He.prototype.Sr = function(d) {
    var e = !1;
    void 0 !== d.position && (this.position.set(d.position.x, d.position.y, d.position.z),
    e = !0);
    void 0 !== d.rotation && (this.rotation.set(d.rotation.x, d.rotation.y, d.rotation.z),
    e = !0);
    void 0 !== d.attachment && this.MI(d.attachment);
    e && this.$()
}
;
He.prototype.MI = function(d) {
    var e = d.parentPlayer
      , k = d.rotation
      , l = d.position;
    d = d.bone;
    var m = null
      , n = null;
    void 0 !== e && (this.parentPlayer && this.parentPlayer.uuid === e || (n = null === e ? (m = !1,
    this.sceneController.get()) : (e = Eh(e, Ka.game.players)) ? (this.parentPlayer = e,
    m = !0,
    0 === d ? e.I : e.I.bones[Object.keys(e.I.bones)[d]]) : (this.parentPlayer = null,
    m = !1,
    this.sceneController.get())),
    m ? (this.fk.x = this.position.x,
    this.fk.y = this.position.y,
    this.fk.z = this.position.z,
    this.xv.x = this.rotation.x,
    this.xv.y = this.rotation.y,
    this.xv.z = this.rotation.z,
    this.position.set(l.x, l.y, l.z),
    this.rotation.set(k.x, k.y, k.z),
    n.add(this)) : !1 === m ? (n.add(this),
    this.position.set(this.fk.x, this.fk.y, this.fk.z),
    this.rotation.set(this.xv.x, this.xv.y, this.xv.z)) : null === m && (this.position.set(l.x, l.y, l.z),
    this.rotation.set(k.x, k.y, k.z)))
}
;
He.prototype.Gwa = function(d) {
    if (this.geometry) {
        this.geometry.Z || this.geometry.La();
        var e = this.geometry.Z
    } else
        this.Md || (this.Md = (new Kj).zs(this).geometry.Z),
        e = this.Md;
    ({radius: e} = e);
    d = d.kf.distanceToSquared({
        x: this.H.elements[12],
        y: this.H.elements[13],
        z: this.H.elements[14]
    }) - e * e;
    OA(this, d);
    return d
}
;
XJ = 2500;
YJ = 4e4;
He.prototype.vn = function() {
    return !1
}
;
He.prototype.clone = function() {
    return new this.constructor(Object.assign({}, this.config, {
        uuid: null
    }))
}
;
He.prototype.CF = function() {
    this.Ud.x === this.fk.x && this.Ud.z === this.fk.z || this.direction.subVectors(this.Ud, this.fk).normalize()
}
;
He.prototype.init = function() {
    if (this.yf)
        return console.warn("Object already initialized"),
        !1;
    this.yf = !0;
    this.WP();
    return !0
}
;
He.prototype.uG = function() {
    if (!this.alive)
        return !1;
    this.alive = !1;
    this.Xr();
    return this
}
;
He.prototype.ready = function() {}