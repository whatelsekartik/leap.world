Ci();
rs();
Oc();
Oi.prototype = Object.create(jd.prototype);
Oi.prototype.constructor = Oi;
Oi.prototype.Yu = !0;
Oi.prototype.getPoint = function(d, e) {
    e = e || new pa;
    var k = this.Za
      , l = this.va
      , m = this.v2
      , n = this.v3;
    e.set(Mq(d, k.x, l.x, m.x, n.x), Mq(d, k.y, l.y, m.y, n.y), Mq(d, k.z, l.z, m.z, n.z));
    return e
}
;
Oi.prototype.copy = function(d) {
    jd.prototype.copy.call(this, d);
    this.Za.copy(d.Za);
    this.va.copy(d.va);
    this.v2.copy(d.v2);
    this.v3.copy(d.v3);
    return this
}
;
Oi.prototype.toJSON = function() {
    var d = jd.prototype.toJSON.call(this);
    d.Za = this.Za.toArray();
    d.va = this.va.toArray();
    d.v2 = this.v2.toArray();
    d.v3 = this.v3.toArray();
    return d
}
;
Oi.prototype.qb = function(d) {
    jd.prototype.qb.call(this, d);
    this.Za.fromArray(d.Za);
    this.va.fromArray(d.va);
    this.v2.fromArray(d.v2);
    this.v3.fromArray(d.v3);
    return this
}