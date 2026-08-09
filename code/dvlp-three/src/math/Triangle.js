Oc();
xw();
Vh = new pa;
dj = new pa;
yw = new pa;
ej = new pa;
bn = new pa;
cn = new pa;
LC = new pa;
Aw = new pa;
Bw = new pa;
Cw = new pa;
Object.assign(ah, {
    Dz: function(d, e, k, l) {
        l.subVectors(k, e);
        Vh.subVectors(d, e);
        l.cross(Vh);
        d = l.lengthSq();
        return d > 0 ? l.multiplyScalar(1 / Math.sqrt(d)) : l.set(0, 0, 0)
    },
    AF: function(d, e, k, l, m) {
        Vh.subVectors(l, e);
        dj.subVectors(k, e);
        yw.subVectors(d, e);
        d = Vh.dot(Vh);
        e = Vh.dot(dj);
        k = Vh.dot(yw);
        var n = dj.dot(dj);
        l = dj.dot(yw);
        var q = d * n - e * e;
        if (0 === q)
            return m.set(-2, -1, -1);
        q = 1 / q;
        n = (n * k - e * l) * q;
        d = (d * l - e * k) * q;
        return m.set(1 - n - d, d, n)
    },
    Mo: function(d, e, k, l) {
        ah.AF(d, e, k, l, ej);
        return ej.x >= 0 && ej.y >= 0 && ej.x + ej.y <= 1
    },
    Gz: function(d, e, k, l, m, n, q, E) {
        this.AF(d, e, k, l, ej);
        E.set(0, 0);
        E.addScaledVector(m, ej.x);
        E.addScaledVector(n, ej.y);
        E.addScaledVector(q, ej.z);
        return E
    },
    r3: function(d, e, k, l) {
        Vh.subVectors(k, e);
        dj.subVectors(d, e);
        return Vh.cross(dj).dot(l) < 0
    }
});
Object.assign(ah.prototype, {
    set: function(d, e, k) {
        this.a.copy(d);
        this.b.copy(e);
        this.c.copy(k);
        return this
    },
    Yta: function(d, e, k, l) {
        this.a.copy(d[e]);
        this.b.copy(d[k]);
        this.c.copy(d[l]);
        return this
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    copy: function(d) {
        this.a.copy(d.a);
        this.b.copy(d.b);
        this.c.copy(d.c);
        return this
    },
    jCa: function() {
        Vh.subVectors(this.c, this.b);
        dj.subVectors(this.a, this.b);
        return .5 * Vh.cross(dj).length()
    },
    Jka: function(d) {
        return d.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3)
    },
    Dz: function(d) {
        return ah.Dz(this.a, this.b, this.c, d)
    },
    Lka: function(d) {
        return d.Vta(this.a, this.b, this.c)
    },
    AF: function(d, e) {
        return ah.AF(d, this.a, this.b, this.c, e)
    },
    Gz: function(d, e, k, l, m) {
        return ah.Gz(d, this.a, this.b, this.c, e, k, l, m)
    },
    Mo: function(d) {
        return ah.Mo(d, this.a, this.b, this.c)
    },
    r3: function(d) {
        return ah.r3(this.a, this.b, this.c, d)
    },
    zf: function(d) {
        return d.hi(this)
    },
    closestPointToPoint: function(d, e) {
        var k = this.a
          , l = this.b
          , m = this.c;
        bn.subVectors(l, k);
        cn.subVectors(m, k);
        Aw.subVectors(d, k);
        var n = bn.dot(Aw)
          , q = cn.dot(Aw);
        if (n <= 0 && q <= 0)
            return e.copy(k);
        Bw.subVectors(d, l);
        var E = bn.dot(Bw)
          , F = cn.dot(Bw);
        if (E >= 0 && F <= E)
            return e.copy(l);
        var H = n * F - E * q;
        if (H <= 0 && n >= 0 && E <= 0)
            return l = n / (n - E),
            e.copy(k).addScaledVector(bn, l);
        Cw.subVectors(d, m);
        d = bn.dot(Cw);
        var M = cn.dot(Cw);
        if (M >= 0 && d <= M)
            return e.copy(m);
        n = d * q - n * M;
        if (n <= 0 && q >= 0 && M <= 0)
            return H = q / (q - M),
            e.copy(k).addScaledVector(cn, H);
        q = E * M - d * F;
        if (q <= 0 && F - E >= 0 && d - M >= 0)
            return LC.subVectors(m, l),
            H = (F - E) / (F - E + (d - M)),
            e.copy(l).addScaledVector(LC, H);
        m = 1 / (q + n + H);
        l = n * m;
        H *= m;
        return e.copy(k).addScaledVector(bn, l).addScaledVector(cn, H)
    },
    equals: function(d) {
        return d.a.equals(this.a) && d.b.equals(this.b) && d.c.equals(this.c)
    }
})