hk();
qR();
je();
Gd();
Oc();
PN();
rR();
Qi.prototype = Object.assign(Object.create(jf.prototype), {
    constructor: Qi,
    op: !0,
    copy: function(d) {
        jf.prototype.copy.call(this, d);
        this.distance = d.distance;
        this.angle = d.angle;
        this.penumbra = d.penumbra;
        this.decay = d.decay;
        this.ed = d.ed ? d.ed.clone() : null;
        this.LR = -2;
        this.target = d.ed ? null : d.target.clone();
        this.shadow = d.shadow.clone();
        return this
    }
});
Ih = new pa;
jn = new pa;
AD = new sm;
Qi.prototype.JB = function() {
    var d = !1;
    this.c6 !== this.H.version && (this.c6 = this.H.version,
    d = !0);
    this.ed && this.ed.version !== this.LR ? (this.LR = this.ed.version,
    d = !0) : this.ed || this.y8 === this.target.H.version || (this.y8 = this.target.H.version,
    d = !0);
    this.angle !== this.b6 && (this.b6 = this.angle,
    d = !0);
    if (d) {
        Ih.setFromMatrixPosition(this.H);
        (this.ed ? jn.copy(this.ed).applyMatrix4(this.H) : (jn.setFromMatrixPosition(this.target.H),
        jn)).sub(Ih);
        AD.As(jn);
        var e = jn.x
          , k = jn.z
          , l = this.angle * (1 + Math.pow(Math.abs(AD.Ca - Math.PI / 2), 3))
          , m = Math.sin(l)
          , n = Math.cos(l);
        d = n * e - m * k + Ih.x;
        var q = m * e + n * k + Ih.z;
        m = Math.sin(-l);
        n = Math.cos(-l);
        e = Math.atan2(m * e + n * k + Ih.z - Ih.z, n * e - m * k + Ih.x - Ih.x);
        d = Math.atan2(q - Ih.z, d - Ih.x);
        q = Ih;
        this.Ia[0].ffa = e;
        this.Ia[0].gfa = d;
        this.Ia[0].x = q.x;
        this.Ia[0].y = q.z;
        this.Ia[1].x = q.x + Math.cos(d) * this.distance;
        this.Ia[1].y = q.z + Math.sin(d) * this.distance;
        this.Ia[2].x = q.x + Math.cos(e) * this.distance;
        this.Ia[2].y = q.z + Math.sin(e) * this.distance;
        this.Ia[1].Ff = this.Ia[1].x - this.Ia[0].x;
        this.Ia[1].Gf = this.Ia[1].y - this.Ia[0].y;
        this.Ia[1].Ei = this.Ia[0].x * this.Ia[1].Gf;
        this.Ia[1].Fi = this.Ia[0].y * this.Ia[1].Ff;
        this.Ia[1].pi = Math.cos(e + .5);
        this.Ia[1].ri = Math.sin(e + .5);
        this.Ia[2].Ff = this.Ia[2].x - this.Ia[0].x;
        this.Ia[2].Gf = this.Ia[2].y - this.Ia[0].y;
        this.Ia[2].Ei = this.Ia[0].x * this.Ia[2].Gf;
        this.Ia[2].Fi = this.Ia[0].y * this.Ia[2].Ff;
        this.Ia[2].pi = Math.cos(d - .5);
        this.Ia[2].ri = Math.sin(d - .5);
        this.inFrustum = !0
    }
}
;
Qi.prototype.xE = function(d, e, k) {
    var l = this.Ia[1]
      , m = this.Ia[2];
    return (d + k * l.pi) * l.Gf - l.Ei - ((e + k * l.ri) * l.Ff - l.Fi) > 0 && !((d + k * m.pi) * m.Gf - m.Ei - ((e + k * m.ri) * m.Ff - m.Fi) > 0)
}