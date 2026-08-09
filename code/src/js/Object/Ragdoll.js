oc();
Mc();
ie();
Md();
Yg = class {
    constructor(d, e) {
        this.mesh = d;
        this.yf = this.cG = this.enabled = !1;
        this.Zf = this.Zr = null;
        this.K4 = [];
        this.xn = {};
        this.dR = {};
        this.jn = !1;
        this.id = e;
        this.NM = {};
        Ra.D(Za.E5, k => this.aja = k);
        Ra.D(Za.D5, k => this.$ia = k);
        Object.seal(this)
    }
}
;
Yg.prototype.enable = function() {
    if (!0 === this.enabled)
        throw Error("Ragdoll already enabled");
    if (!0 === this.cG)
        console.warn("Ragdoll already destroyed");
    else {
        this.enabled = !0;
        if (!this.yf) {
            this.mesh.$();
            this.Zr = this.mesh.skeleton;
            this.Zf = wA(this.mesh).skeleton;
            let k = new Map
              , l = new Map;
            this.Zr.bones.forEach( (m, n) => {
                k.set(m, this.Zf.bones[n]);
                l.set(this.Zf.bones[n], m)
            }
            );
            this.$fa();
            this.pia()
        }
        for (let k = 0; k < this.Zr.bones.length; k++) {
            var d = this.Zr.bones[k];
            let l = this.Zf.bones[k];
            var e = this.Ar(d.name);
            this.yf ? this.xn[e] && (this.h9(d),
            e = Object.assign({
                target: l
            }, this.xn[e]),
            this.aja(e)) : (this.xn[e] && (this.h9(d),
            d = Object.assign({
                group: "actor_" + this.id + "_bones",
                target: l
            }, this.xn[e]),
            Ra.A(Za.C5, d)),
            this.dR[e] && Ra.A(Za.F5, this.dR[e]))
        }
        Ra.A(Za.cs);
        setTimeout( () => this.lua(), 5);
        this.yf = !0
    }
}
;
Yg.prototype.Ar = function(d) {
    var e = Gu[d];
    if (!e)
        return d;
    var k = mp[e];
    return k || (console.warn("No BVH translation for bone:", d, e),
    d)
}
;
Yg.prototype.disable = function() {
    if (!0 === this.cG)
        throw Error("Ragdoll already destroyed");
    if (!1 === this.enabled)
        throw Error("Ragdoll already disabled");
    for (let d = 0; d < this.Zf.bones.length; d++) {
        let e = this.Ar(this.Zf.bones[d].name);
        this.xn[e] && -1 === e.indexOf("Main") && this.$ia(this.bb(e))
    }
    Ra.A(Za.cs);
    this.enabled = !1;
    this.jua()
}
;
Yg.prototype.destroy = function() {
    if (this.yf) {
        if (!0 === this.cG)
            throw Error("Ragdoll already destroyed");
        if (!0 === this.isEnabled)
            throw Error("Ragdoll must be disabled before destroying");
        this.cG = !0;
        for (let d = 0; d < this.Zf.bones.length; d++) {
            let e = this.Ar(this.Zf.bones[d].name);
            this.xn[e] && -1 === e.indexOf("Main") && Ra.A(Za.rH, {
                name: this.bb(e)
            })
        }
        Ra.A(Za.cs)
    }
}
;
Yg.prototype.$fa = function() {
    for (let e = 0; e < this.Zf.bones.length; e++) {
        var d = this.Zf.bones[e];
        let k = this.Ar(d.name);
        d.Ci = this.bb(k);
        this.aga(d)
    }
    Object.keys(this.xn).forEach(e => this.bga(e))
}
;
Yg.prototype.jua = function() {
    this.mesh.skeleton = this.Zr;
    this.mesh.add(this.zz(this.Zr));
    this.zz(this.Zf).dE = null
}
;
Yg.prototype.lua = function() {
    this.mesh.skeleton = this.Zf;
    this.mesh.remove(this.zz(this.Zr));
    this.zz(this.Zf).dE = this.mesh
}
;
Yg.prototype.aga = function(d) {
    var e = 0
      , k = 0
      , l = 0
      , m = 6
      , n = this.Ar(d.name);
    switch (n) {
    case "BoneNeck":
        d = .12;
        var q = .06;
        var E = .12;
        k += .18;
        break;
    case "BoneChest":
        d = .21;
        q = .18;
        E = .15;
        k += .12;
        break;
    case "BoneShoulderL":
        d = .072;
        q = .03;
        E = .12;
        e += .12;
        break;
    case "BoneShoulderR":
        d = .072;
        q = .03;
        E = .12;
        e -= .12;
        break;
    case "BoneHips":
        d = .192;
        q = .06;
        E = .15;
        k -= .18;
        break;
    case "BoneAbs":
        d = .192;
        q = .18;
        E = .15;
        k -= .12;
        break;
    case "BoneArmL":
    case "BoneArmR":
        d = .18;
        E = q = .06;
        break;
    case "BoneForearmL":
    case "BoneForearmR":
        d = .15;
        E = q = .045;
        break;
    case "BoneHandL":
    case "BoneHandR":
        q = d = .06;
        E = .03;
        break;
    case "BoneThighL":
    case "BoneThighR":
        d = .108;
        q = .198;
        E = .108;
        break;
    case "BoneTibiaL":
    case "BoneTibiaR":
        d = .09;
        q = .24;
        E = .09;
        break;
    case "BoneFootL":
    case "BoneFootR":
        d = .12;
        q = .06;
        E = .21;
        m = 3;
        l += .12;
        break;
    default:
        this.K4.push(d);
        return
    }
    e = {
        name: this.bb(n),
        type: "box",
        size: [d, q, E],
        offset: [e, k, l],
        pos: [0, 0, 0],
        rot: [0, 0, 0],
        mass: m
    };
    this.xn[n] = e
}
;
Yg.prototype.zz = function(d) {
    return d.bones.find(e => e.name.toLowerCase().includes("hip"))
}
;
Yg.prototype.pia = function() {
    for (var d = 0; d < this.Zf.bones.length; d++) {
        let e = this.Zf.bones[d];
        !this.K4.includes(e) && e.parent && (e.matrix.premultiply(e.parent.H),
        e.parent.remove(e))
    }
    d = this.zz(this.Zf);
    null !== d.parent && d.parent.remove(d)
}
;
WS = new Ig;
XS = new pa;
Yg.prototype.h9 = function(d) {
    var e = this.Ar(d.name);
    if (e = this.xn[e]) {
        var k = XS.setFromMatrixPosition(d.H);
        e.pos[0] = k.x + e.offset[0];
        e.pos[1] = k.y + e.offset[1];
        e.pos[2] = k.z + e.offset[2];
        d = WS.Ef(d.H);
        e.rot[0] = d.x;
        e.rot[1] = d.y;
        e.rot[2] = d.z
    }
}
;
Yg.prototype.bb = function(d) {
    var e = this.NM[d];
    if (e)
        return e;
    this.NM[d] = "character" + this.mesh.tm + "_" + d;
    return this.NM[d]
}
;
Yg.prototype.bga = function(d) {
    var e = [.99, .3, .1];
    d = this.Ar(d);
    switch (d) {
    case "BoneChest":
        return;
    case "BoneNeck":
        e = {
            type: "hinge",
            body1: this.bb("BoneChest"),
            body2: this.bb("BoneNeck"),
            pos1: [0, 0, 0],
            pos2: [0, -.12, 0],
            min: -.2,
            max: .2,
            axe1: [0, 1, 0],
            axe2: [0, 1, 0],
            collision: !1,
            spring: e
        };
        break;
    case "BoneShoulderL":
        e = {
            type: "hinge",
            body1: this.bb("BoneChest"),
            body2: this.bb("BoneShoulderL"),
            pos1: [.09, .06, 0],
            pos2: [0, -.06, 0],
            min: -.2,
            max: .2,
            axe1: [0, 0, 1],
            axe2: [0, 0, 1],
            collision: !1,
            spring: e
        };
        break;
    case "BoneShoulderR":
        e = {
            type: "hinge",
            body1: this.bb("BoneChest"),
            body2: this.bb("BoneShoulderR"),
            pos1: [-.09, .06, 0],
            pos2: [0, -.06, 0],
            min: -.2,
            max: .2,
            axe1: [0, 0, 1],
            axe2: [0, 0, 1],
            collision: !1,
            spring: e
        };
        break;
    case "BoneAbs":
        e = {
            type: "hinge",
            body1: this.bb("BoneChest"),
            body2: this.bb("BoneAbs"),
            pos1: [0, -.09, 0],
            pos2: [0, .114, 0],
            min: -.2,
            max: .2,
            axe1: [1, 0, 0],
            axe2: [1, 0, 0],
            collision: !1,
            spring: e
        };
        break;
    case "BoneHips":
        e = {
            type: "hinge",
            body1: this.bb("BoneAbs"),
            body2: this.bb("BoneHips"),
            pos1: [0, -.09, 0],
            pos2: [0, .114, 0],
            min: -.2,
            max: .2,
            axe1: [1, 0, 0],
            axe2: [1, 0, 0],
            collision: !1,
            spring: e
        };
        break;
    case "BoneArmL":
        e = this.jn ? {
            type: "hinge",
            body1: this.bb("BoneChest"),
            body2: this.bb("BoneArmL"),
            pos1: [.18, 0, 0],
            pos2: [-.18, 0, 0],
            min: -.2,
            max: .2,
            axe1: [1, 0, 0],
            axe2: [1, 0, 0],
            collision: !1,
            spring: e
        } : {
            type: "hinge",
            body1: this.bb("BoneShoulderL"),
            body2: this.bb("BoneArmL"),
            pos1: [.06, 0, 0],
            pos2: [-.06, 0, 0],
            min: -.2,
            max: .2,
            axe1: [1, 0, 0],
            axe2: [1, 0, 0],
            collision: !1,
            spring: e
        };
        break;
    case "BoneArmR":
        e = this.jn ? {
            type: "hinge",
            body1: this.bb("BoneChest"),
            body2: this.bb("BoneArmR"),
            pos1: [-.18, 0, 0],
            pos2: [.18, 0, 0],
            min: -.2,
            max: .2,
            axe1: [1, 0, 0],
            axe2: [1, 0, 0],
            collision: !1,
            spring: e
        } : {
            type: "hinge",
            body1: this.bb("BoneShoulderR"),
            body2: this.bb("BoneArmR"),
            pos1: [-.06, 0, 0],
            pos2: [.06, 0, 0],
            min: -.2,
            max: .2,
            axe1: [1, 0, 0],
            axe2: [1, 0, 0],
            collision: !1,
            spring: e
        };
        break;
    case "BoneForearmL":
        e = {
            type: "hinge",
            body1: this.bb("BoneArmL"),
            body2: this.bb("BoneForearmL"),
            pos1: [.09, 0, 0],
            pos2: [-.09, 0, 0],
            min: -.2,
            max: .2,
            axe1: [0, 1, 0],
            axe2: [0, 1, 0],
            collision: !1,
            spring: e
        };
        break;
    case "BoneForearmR":
        e = {
            type: "hinge",
            body1: this.bb("BoneArmR"),
            body2: this.bb("BoneForearmR"),
            pos1: [-.09, 0, 0],
            pos2: [.09, 0, 0],
            min: -.2,
            max: .2,
            axe1: [0, 1, 0],
            axe2: [0, 1, 0],
            collision: !1,
            spring: e
        };
        break;
    case "BoneHandL":
        e = {
            type: "hinge",
            body1: this.bb("BoneForearmL"),
            body2: this.bb("BoneHandL"),
            pos1: [.06, 0, 0],
            pos2: [-.06, 0, 0],
            min: -.2,
            max: .2,
            axe1: [1, 0, 0],
            axe2: [1, 0, 0],
            collision: !1,
            spring: e
        };
        break;
    case "BoneHandR":
        e = {
            type: "hinge",
            body1: this.bb("BoneForearmR"),
            body2: this.bb("BoneHandR"),
            pos1: [-.06, 0, 0],
            pos2: [.06, 0, 0],
            min: -.2,
            max: .2,
            axe1: [1, 0, 0],
            axe2: [1, 0, 0],
            collision: !1,
            spring: e
        };
        break;
    case "BoneThighL":
        e = {
            type: "hinge",
            body1: this.jn ? this.bb("BoneHips") : this.bb("BoneAbs"),
            body2: this.bb("BoneThighL"),
            pos1: [.132, -.09, 0],
            pos2: [0, .102, 0],
            min: -.2,
            max: .2,
            axe1: [0, 1, 0],
            axe2: [0, 1, 0],
            collision: !1,
            spring: e
        };
        break;
    case "BoneThighR":
        e = {
            type: "hinge",
            body1: this.jn ? this.bb("BoneHips") : this.bb("BoneAbs"),
            body2: this.bb("BoneThighR"),
            pos1: [-.132, -.09, 0],
            pos2: [0, .102, 0],
            min: -.2,
            max: .2,
            axe1: [0, 1, 0],
            axe2: [0, 1, 0],
            collision: !1,
            spring: e
        };
        break;
    case "BoneTibiaL":
        e = {
            type: "hinge",
            body1: this.bb("BoneThighL"),
            body2: this.bb("BoneTibiaL"),
            pos1: this.jn ? [0, -.2, 0] : [0, -.15, 0],
            pos2: this.jn ? [0, .2, 0] : [0, .15, 0],
            min: -.2,
            max: .2,
            axe1: [0, 0, 1],
            axe2: [0, 0, 1],
            collision: !1,
            spring: e
        };
        break;
    case "BoneTibiaR":
        e = {
            type: "hinge",
            body1: this.bb("BoneThighR"),
            body2: this.bb("BoneTibiaR"),
            pos1: this.jn ? [0, -.2, 0] : [0, -.15, 0],
            pos2: this.jn ? [0, .2, 0] : [0, .15, 0],
            min: -.2,
            max: .2,
            axe1: [0, 0, 1],
            axe2: [0, 0, 1],
            collision: !1,
            spring: e
        };
        break;
    case "BoneFootL":
        e = {
            type: "hinge",
            body1: this.bb("BoneTibiaL"),
            body2: this.bb("BoneFootL"),
            pos1: [0, -.342, 0],
            pos2: [0, 0, 0, .18],
            min: -.2,
            max: .2,
            axe1: [0, 0, 1],
            axe2: [0, 0, 1],
            collision: !1,
            spring: e
        };
        break;
    case "BoneFootR":
        e = {
            type: "hinge",
            body1: this.bb("BoneTibiaR"),
            body2: this.bb("BoneFootR"),
            pos1: [0, -.342, 0],
            pos2: [0, 0, .18],
            min: -.2,
            max: .2,
            axe1: [0, 0, 1],
            axe2: [0, 0, 1],
            collision: !1,
            spring: e
        };
        break;
    default:
        console.warn("No joint setup data for: ", d);
        return
    }
    this.dR[d] = e
}