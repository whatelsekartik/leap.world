oc();
yx = new pa;
ok = new pa;
Fi = new pa;
tp = new pa;
Is = new pa;
vp = new pa;
zx = new fc;
Ax = new Xc;
Js = new Xc;
new Ig;
wp = class {
    constructor(d, e) {
        this.I = d;
        this.side = e;
        d = "left" === e ? "Left" : "Right";
        this.uM = d + "Arm";
        this.vF = d + "ForeArm";
        this.MF = d + "Hand";
        this.VP = this.DT = 0;
        this.BW = !1
    }
}
;
wp.prototype.hja = function() {
    if (this.BW)
        return !0;
    var d = this.I.bones[this.vF]
      , e = this.I.bones[this.MF];
    if (!d || !e)
        return !1;
    this.DT = d.position.length();
    this.VP = e.position.length();
    return !(this.DT < .001 || this.VP < .001) && (this.BW = !0)
}
;
wp.prototype.Kl = function(d, e, k) {
    var l = this.I.bones[this.uM]
      , m = this.I.bones[this.vF]
      , n = this.I.bones[this.MF];
    if (l && m && n && this.hja()) {
        var q = this.DT
          , E = this.VP;
        k = void 0 !== k ? k : 1;
        zx.copy(l.parent.H).invert();
        yx.copy(d).applyMatrix4(zx);
        ok.subVectors(yx, l.position);
        d = ok.length();
        d = Math.max(Math.abs(q - E) + .001, Math.min(d, .999 * (q + E)));
        ok.normalize();
        E = (q * q + d * d - E * E) / (2 * q * d);
        d = Math.sqrt(Math.max(0, 1 - E * E));
        e ? Fi.copy(e).applyMatrix4(zx).sub(l.position) : Fi.set(0, -1, 0);
        Fi.addScaledVector(ok, -Fi.dot(ok));
        Fi.lengthSq() < 1e-4 && (Fi.set(0, 0, -1),
        Fi.addScaledVector(ok, -Fi.dot(ok)));
        Fi.normalize();
        tp.copy(l.position);
        tp.addScaledVector(ok, q * E);
        tp.addScaledVector(Fi, q * d);
        Is.copy(m.position).normalize();
        vp.subVectors(tp, l.position).normalize();
        Ax.bw(Is, vp);
        this.I.ib.ab.aI(this.uM, Ax, k);
        Is.copy(n.position).normalize();
        vp.subVectors(yx, tp).normalize();
        Js.copy(Ax).conjugate();
        vp.applyQuaternion(Js);
        Js.bw(Is, vp);
        this.I.ib.ab.aI(this.vF, Js, k);
        this.I.ib.ab.aI(this.MF, {
            _x: 0,
            _y: 0,
            _z: 0,
            _w: 1
        }, 1)
    }
}
;
wp.prototype.clear = function() {
    this.I.ib.ab.os([this.uM, this.vF, this.MF])
}