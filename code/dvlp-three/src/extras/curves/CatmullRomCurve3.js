Oc();
Ci();
qs = new pa;
Uw = new eA;
Vw = new eA;
Ww = new eA;
Gj.prototype = Object.create(jd.prototype);
Gj.prototype.constructor = Gj;
Gj.prototype.getPoint = function(d, e) {
    e = e || new pa;
    var k = this.points
      , l = k.length;
    d = (l - (this.closed ? 0 : 1)) * d;
    var m = Math.floor(d);
    d -= m;
    this.closed ? m += m > 0 ? 0 : (Math.floor(Math.abs(m) / l) + 1) * l : 0 === d && m === l - 1 && (m = l - 2,
    d = 1);
    var n;
    n = this.closed || m > 0 ? k[(m - 1) % l] : (qs.subVectors(k[0], k[1]).add(k[0]),
    qs);
    var q = k[m % l];
    var E = k[(m + 1) % l];
    k = this.closed || m + 2 < l ? k[(m + 2) % l] : (qs.subVectors(k[l - 1], k[l - 2]).add(k[l - 1]),
    qs);
    if ("centripetal" === this.cl || "chordal" === this.cl) {
        var F = "chordal" === this.cl ? .5 : .25;
        l = Math.pow(n.distanceToSquared(q), F);
        m = Math.pow(q.distanceToSquared(E), F);
        F = Math.pow(E.distanceToSquared(k), F);
        m < 1e-4 && (m = 1);
        l < 1e-4 && (l = m);
        F < 1e-4 && (F = m);
        Uw.iP(n.x, q.x, E.x, k.x, l, m, F);
        Vw.iP(n.y, q.y, E.y, k.y, l, m, F);
        Ww.iP(n.z, q.z, E.z, k.z, l, m, F)
    } else
        "catmullrom" === this.cl && (Uw.hP(n.x, q.x, E.x, k.x, this.Ln),
        Vw.hP(n.y, q.y, E.y, k.y, this.Ln),
        Ww.hP(n.z, q.z, E.z, k.z, this.Ln));
    e.set(Uw.VM(d), Vw.VM(d), Ww.VM(d));
    return e
}
;
Gj.prototype.copy = function(d) {
    jd.prototype.copy.call(this, d);
    this.points = [];
    for (var e = 0, k = d.points.length; e < k; e++)
        this.points.push(d.points[e].clone());
    this.closed = d.closed;
    this.cl = d.cl;
    this.Ln = d.Ln;
    return this
}
;
Gj.prototype.toJSON = function() {
    var d = jd.prototype.toJSON.call(this);
    d.points = [];
    for (var e = 0, k = this.points.length; e < k; e++)
        d.points.push(this.points[e].toArray());
    d.closed = this.closed;
    d.cl = this.cl;
    d.Ln = this.Ln;
    return d
}
;
Gj.prototype.qb = function(d) {
    jd.prototype.qb.call(this, d);
    this.points = [];
    for (var e = 0, k = d.points.length; e < k; e++) {
        var l = d.points[e];
        this.points.push((new pa).fromArray(l))
    }
    this.closed = d.closed;
    this.cl = d.cl;
    this.Ln = d.Ln;
    return this
}