Ci();
rs();
Gd();
Pi.prototype = Object.create(jd.prototype);
Pi.prototype.constructor = Pi;
Pi.prototype.getPoint = function(d, e) {
    e = e || new Cb;
    var k = this.Za
      , l = this.va
      , m = this.v2;
    e.set(Lq(d, k.x, l.x, m.x), Lq(d, k.y, l.y, m.y));
    return e
}
;
Pi.prototype.copy = function(d) {
    jd.prototype.copy.call(this, d);
    this.Za.copy(d.Za);
    this.va.copy(d.va);
    this.v2.copy(d.v2);
    return this
}
;
Pi.prototype.toJSON = function() {
    var d = jd.prototype.toJSON.call(this);
    d.Za = this.Za.toArray();
    d.va = this.va.toArray();
    d.v2 = this.v2.toArray();
    return d
}
;
Pi.prototype.qb = function(d) {
    jd.prototype.qb.call(this, d);
    this.Za.fromArray(d.Za);
    this.va.fromArray(d.va);
    this.v2.fromArray(d.v2);
    return this
}