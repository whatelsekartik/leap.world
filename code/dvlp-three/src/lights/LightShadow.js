Qf();
Se();
Gd();
Oc();
Gh();
cs();
Object.assign(Jj.prototype, {
    ey: new fc,
    UX: new pa,
    YX: new pa,
    XCa: function() {
        return this.eM
    },
    zCa: function() {
        return this.Fx
    },
    Qs: function(d) {
        var e = this.fa
          , k = this.matrix
          , l = this.ey
          , m = this.YX
          , n = this.UX
          , q = 100 * d.H.version + d.target.H.version;
        q !== k.version && (k.version = q,
        n.setFromMatrixPosition(d.H),
        e.position.copy(n),
        m.setFromMatrixPosition(d.target.H),
        e.lookAt(m),
        e.$(),
        l.Woa(e.projectionMatrix, e.matrixWorldInverse),
        this.Fx.D7(l),
        k.wg(this.yS, l))
    },
    h2: function(d) {
        return this.wZ[d]
    },
    yCa: function() {
        return this.AK
    },
    copy: function(d) {
        this.fa = d.fa.clone();
        this.bias = d.bias;
        this.radius = d.radius;
        this.Td.copy(d.Td);
        return this
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    toJSON: function() {
        var d = {};
        0 !== this.bias && (d.bias = this.bias);
        1 !== this.radius && (d.radius = this.radius);
        512 === this.Td.x && 512 === this.Td.y || (d.Td = this.Td.toArray());
        d.fa = this.fa.toJSON(!1).object;
        delete d.fa.matrix;
        return d
    }
})