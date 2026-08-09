Gd();
Ci();
ug.prototype = Object.create(jd.prototype);
ug.prototype.constructor = ug;
ug.prototype.qma = !0;
ug.prototype.getPoint = function(d, e) {
    e = e || new Cb;
    1 === d ? e.copy(this.v2) : (e.copy(this.v2).sub(this.va),
    e.multiplyScalar(d).add(this.va));
    return e
}
;
ug.prototype.Fz = function(d, e) {
    return this.getPoint(d, e)
}
;
ug.prototype.c2 = function(d, e) {
    d = e || new Cb;
    return d.copy(this.v2).sub(this.va).normalize()
}
;
ug.prototype.copy = function(d) {
    jd.prototype.copy.call(this, d);
    this.va.copy(d.va);
    this.v2.copy(d.v2);
    return this
}
;
ug.prototype.toJSON = function() {
    var d = jd.prototype.toJSON.call(this);
    d.va = this.va.toArray();
    d.v2 = this.v2.toArray();
    return d
}
;
ug.prototype.qb = function(d) {
    jd.prototype.qb.call(this, d);
    this.va.fromArray(d.va);
    this.v2.fromArray(d.v2);
    return this
}