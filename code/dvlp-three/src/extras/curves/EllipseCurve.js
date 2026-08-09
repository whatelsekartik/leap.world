Ci();
Gd();
Dh.prototype = Object.create(jd.prototype);
Dh.prototype.constructor = Dh;
Dh.prototype.cma = !0;
Dh.prototype.getPoint = function(d, e) {
    e = e || new Cb;
    for (var k = 2 * Math.PI, l = this.Pq - this.wo, m = Math.abs(l) < Number.EPSILON; l < 0; )
        l += k;
    for (; l > k; )
        l -= k;
    l < Number.EPSILON && (l = m ? 0 : k);
    !0 !== this.Oq || m || (l = l === k ? -k : l - k);
    k = this.wo + d * l;
    d = this.rm + this.Vs * Math.cos(k);
    var n = this.sm + this.Ws * Math.sin(k);
    0 !== this.qm && (k = Math.cos(this.qm),
    l = Math.sin(this.qm),
    m = d - this.rm,
    n -= this.sm,
    d = m * k - n * l + this.rm,
    n = m * l + n * k + this.sm);
    return e.set(d, n)
}
;
Dh.prototype.copy = function(d) {
    jd.prototype.copy.call(this, d);
    this.rm = d.rm;
    this.sm = d.sm;
    this.Vs = d.Vs;
    this.Ws = d.Ws;
    this.wo = d.wo;
    this.Pq = d.Pq;
    this.Oq = d.Oq;
    this.qm = d.qm;
    return this
}
;
Dh.prototype.toJSON = function() {
    var d = jd.prototype.toJSON.call(this);
    d.rm = this.rm;
    d.sm = this.sm;
    d.Vs = this.Vs;
    d.Ws = this.Ws;
    d.wo = this.wo;
    d.Pq = this.Pq;
    d.Oq = this.Oq;
    d.qm = this.qm;
    return d
}
;
Dh.prototype.qb = function(d) {
    jd.prototype.qb.call(this, d);
    this.rm = d.rm;
    this.sm = d.sm;
    this.Vs = d.Vs;
    this.Ws = d.Ws;
    this.wo = d.wo;
    this.Pq = d.Pq;
    this.Oq = d.Oq;
    this.qm = d.qm;
    return this
}