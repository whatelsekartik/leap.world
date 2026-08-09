Oc();
Ci();
oi.prototype = Object.create(jd.prototype);
oi.prototype.constructor = oi;
oi.prototype.rma = !0;
oi.prototype.getPoint = function(d, e) {
    e = e || new pa;
    1 === d ? e.copy(this.v2) : (e.copy(this.v2).sub(this.va),
    e.multiplyScalar(d).add(this.va));
    return e
}
;
oi.prototype.Fz = function(d, e) {
    return this.getPoint(d, e)
}
;
oi.prototype.copy = function(d) {
    jd.prototype.copy.call(this, d);
    this.va.copy(d.va);
    this.v2.copy(d.v2);
    return this
}
;
oi.prototype.toJSON = function() {
    var d = jd.prototype.toJSON.call(this);
    d.va = this.va.toArray();
    d.v2 = this.v2.toArray();
    return d
}
;
oi.prototype.qb = function(d) {
    jd.prototype.qb.call(this, d);
    this.va.fromArray(d.va);
    this.v2.fromArray(d.v2);
    return this
}