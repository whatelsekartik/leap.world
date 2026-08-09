Ci();
rs();
Gd();
pi.prototype = Object.create(jd.prototype);
pi.prototype.constructor = pi;
pi.prototype.Fma = !0;
pi.prototype.getPoint = function(d, e) {
    e = e || new Cb;
    var k = this.points
      , l = (k.length - 1) * d;
    d = Math.floor(l);
    l -= d;
    var m = k[0 === d ? d : d - 1]
      , n = k[d]
      , q = k[d > k.length - 2 ? k.length - 1 : d + 1];
    k = k[d > k.length - 3 ? k.length - 1 : d + 2];
    e.set(WI(l, m.x, n.x, q.x, k.x), WI(l, m.y, n.y, q.y, k.y));
    return e
}
;
pi.prototype.copy = function(d) {
    jd.prototype.copy.call(this, d);
    this.points = [];
    for (var e = 0, k = d.points.length; e < k; e++)
        this.points.push(d.points[e].clone());
    return this
}
;
pi.prototype.toJSON = function() {
    var d = jd.prototype.toJSON.call(this);
    d.points = [];
    for (var e = 0, k = this.points.length; e < k; e++)
        d.points.push(this.points[e].toArray());
    return d
}
;
pi.prototype.qb = function(d) {
    jd.prototype.qb.call(this, d);
    this.points = [];
    for (var e = 0, k = d.points.length; e < k; e++) {
        var l = d.points[e];
        this.points.push((new Cb).fromArray(l))
    }
    return this
}