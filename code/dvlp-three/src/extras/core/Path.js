Gd();
oR();
wD();
nR();
kR();
mR();
lR();
Ij.prototype = Object.assign(Object.create(Nk.prototype), {
    constructor: Ij,
    yb: function(d) {
        this.moveTo(d[0].x, d[0].y);
        for (var e = 1, k = d.length; e < k; e++)
            this.lineTo(d[e].x, d[e].y);
        return this
    },
    moveTo: function(d, e) {
        this.Od.set(d, e);
        return this
    },
    lineTo: function(d, e) {
        var k = new ug(this.Od.clone(),new Cb(d,e));
        this.xa.push(k);
        this.Od.set(d, e);
        return this
    },
    quadraticCurveTo: function(d, e, k, l) {
        d = new Pi(this.Od.clone(),new Cb(d,e),new Cb(k,l));
        this.xa.push(d);
        this.Od.set(k, l);
        return this
    },
    bezierCurveTo: function(d, e, k, l, m, n) {
        d = new Ni(this.Od.clone(),new Cb(d,e),new Cb(k,l),new Cb(m,n));
        this.xa.push(d);
        this.Od.set(m, n);
        return this
    },
    splineThru: function(d) {
        var e = [this.Od.clone()].concat(d);
        e = new pi(e);
        this.xa.push(e);
        this.Od.copy(d[d.length - 1]);
        return this
    },
    arc: function(d, e, k, l, m, n) {
        this.Dea(d + this.Od.x, e + this.Od.y, k, l, m, n);
        return this
    },
    Dea: function(d, e, k, l, m, n) {
        this.FZ(d, e, k, k, l, m, n);
        return this
    },
    ellipse: function(d, e, k, l, m, n, q, E) {
        this.FZ(d + this.Od.x, e + this.Od.y, k, l, m, n, q, E);
        return this
    },
    FZ: function(d, e, k, l, m, n, q, E) {
        d = new Dh(d,e,k,l,m,n,q,E);
        this.xa.length > 0 && (e = d.getPoint(0),
        e.equals(this.Od) || this.lineTo(e.x, e.y));
        this.xa.push(d);
        d = d.getPoint(1);
        this.Od.copy(d);
        return this
    },
    copy: function(d) {
        Nk.prototype.copy.call(this, d);
        this.Od.copy(d.Od);
        return this
    },
    toJSON: function() {
        var d = Nk.prototype.toJSON.call(this);
        d.Od = this.Od.toArray();
        return d
    },
    qb: function(d) {
        Nk.prototype.qb.call(this, d);
        this.Od.fromArray(d.Od);
        return this
    }
})