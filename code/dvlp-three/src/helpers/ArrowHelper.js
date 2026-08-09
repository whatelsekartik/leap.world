wd();
Hd();
je();
Qw();
fj();
dg();
Eg();
hj();
Oc();
SD = new pa;
Pk.prototype = Object.create(Ec.prototype);
Pk.prototype.constructor = Pk;
Pk.prototype.setDirection = function(d) {
    d.y > .99999 ? this.quaternion.set(0, 0, 0, 1) : d.y < -.99999 ? this.quaternion.set(1, 0, 0, 0) : (SD.set(d.z, 0, -d.x).normalize(),
    this.quaternion.ys(SD, Math.acos(d.y)))
}
;
Pk.prototype.setLength = function(d, e, k) {
    void 0 === e && (e = .2 * d);
    void 0 === k && (k = .2 * e);
    this.line.scale.set(1, Math.max(1e-4, d - e), 1);
    this.line.Na();
    this.Rf.scale.set(k, e, k);
    this.Rf.position.y = d;
    this.Rf.Na()
}
;
Pk.prototype.setColor = function(d) {
    this.line.material.color.set(d);
    this.Rf.material.color.set(d)
}
;
Pk.prototype.copy = function(d) {
    Ec.prototype.copy.call(this, d, !1);
    this.line.copy(d.line);
    this.Rf.copy(d.Rf);
    return this
}
;
Pk.prototype.clone = function() {
    return (new this.constructor).copy(this)
}