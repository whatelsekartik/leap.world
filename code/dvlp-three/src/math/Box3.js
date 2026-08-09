Oc();
we();
({HO: tw} = Tc);
cj = [new pa, new pa, new pa, new pa, new pa, new pa, new pa, new pa];
$o = new pa;
uw = new Xe;
Zm = new pa;
$m = new pa;
an = new pa;
dk = new pa;
ek = new pa;
ml = new pa;
ap = new pa;
Qr = new pa;
Rr = new pa;
Ck = new pa;
Object.assign(Xe.prototype, {
    HDa: !0,
    set: function(d, e) {
        this.min.copy(d);
        this.max.copy(e);
        return this
    },
    XGa: function(d) {
        for (var e = 1 / 0, k = 1 / 0, l = 1 / 0, m = -1 / 0, n = -1 / 0, q = -1 / 0, E = 0, F = d.length; E < F; E += 3) {
            var H = d[E]
              , M = d[E + 1]
              , O = d[E + 2];
            H < e && (e = H);
            M < k && (k = M);
            O < l && (l = O);
            H > m && (m = H);
            M > n && (n = M);
            O > q && (q = O)
        }
        this.min.set(e, k, l);
        this.max.set(m, n, q);
        return this
    },
    mB: function(d) {
        var e = 1 / 0
          , k = 1 / 0
          , l = 1 / 0
          , m = -1 / 0
          , n = -1 / 0
          , q = -1 / 0
          , E = "undefined" !== typeof Float16Array
          , F = d.array;
        d.Ee && E && (F = new Float16Array(F.buffer));
        if (d.Ee && !E)
            for (E = 0,
            d = d.count; E < d; E++) {
                var H = tw(F[3 * E])
                  , M = tw(F[3 * E + 1])
                  , O = tw(F[3 * E + 2]);
                H < e && (e = H);
                M < k && (k = M);
                O < l && (l = O);
                H > m && (m = H);
                M > n && (n = M);
                O > q && (q = O)
            }
        else
            for (E = 0,
            d = d.count; E < d; E++)
                H = F[3 * E],
                M = F[3 * E + 1],
                O = F[3 * E + 2],
                H < e && (e = H),
                M < k && (k = M),
                O < l && (l = O),
                H > m && (m = H),
                M > n && (n = M),
                O > q && (q = O);
        this.min.set(e, k, l);
        this.max.set(m, n, q);
        return this
    },
    yb: function(d) {
        this.qn();
        for (var e = 0, k = d.length; e < k; e++)
            this.Lj(d[e]);
        return this
    },
    B7: function(d, e) {
        e = $o.copy(e).multiplyScalar(.5);
        this.min.copy(d).sub(e);
        this.max.copy(d).add(e);
        return this
    },
    zs: function(d) {
        this.qn();
        return this.h1(d)
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    copy: function(d) {
        this.min.copy(d.min);
        this.max.copy(d.max);
        return this
    },
    qn: function() {
        this.min.x = this.min.y = this.min.z = 1 / 0;
        this.max.x = this.max.y = this.max.z = -1 / 0;
        return this
    },
    isEmpty: function() {
        return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z
    },
    getCenter: function(d) {
        return this.isEmpty() ? d.set(0, 0, 0) : d.addVectors(this.min, this.max).multiplyScalar(.5)
    },
    getSize: function(d) {
        return this.isEmpty() ? d.set(0, 0, 0) : d.subVectors(this.max, this.min)
    },
    Lj: function(d) {
        this.min.min(d);
        this.max.max(d);
        return this
    },
    mO: function(d) {
        this.min.sub(d);
        this.max.add(d);
        return this
    },
    i1: function(d) {
        this.min.addScalar(-d);
        this.max.addScalar(d);
        return this
    },
    h1: function(d) {
        d.Mn(!1, !1);
        var e = d.geometry;
        void 0 !== e && (null === e.boundingBox && e.Ra(),
        uw.copy(e.boundingBox),
        uw.applyMatrix4(d.H),
        this.union(uw));
        d = d.children;
        e = 0;
        for (var k = d.length; e < k; e++)
            this.h1(d[e]);
        return this
    },
    Mo: function(d) {
        return !(d.x < this.min.x || d.x > this.max.x || d.y < this.min.y || d.y > this.max.y || d.z < this.min.z || d.z > this.max.z)
    },
    Zga: function(d) {
        return this.min.x <= d.min.x && d.max.x <= this.max.x && this.min.y <= d.min.y && d.max.y <= this.max.y && this.min.z <= d.min.z && d.max.z <= this.max.z
    },
    getParameter: function(d, e) {
        return e.set((d.x - this.min.x) / (this.max.x - this.min.x), (d.y - this.min.y) / (this.max.y - this.min.y), (d.z - this.min.z) / (this.max.z - this.min.z))
    },
    zf: function(d) {
        return !(d.max.x < this.min.x || d.min.x > this.max.x || d.max.y < this.min.y || d.min.y > this.max.y || d.max.z < this.min.z || d.min.z > this.max.z)
    },
    cf: function(d) {
        this.gN(d.center, $o);
        return $o.distanceToSquared(d.center) <= d.radius * d.radius
    },
    ZF: function(d) {
        if (d.normal.x > 0) {
            var e = d.normal.x * this.min.x;
            var k = d.normal.x * this.max.x
        } else
            e = d.normal.x * this.max.x,
            k = d.normal.x * this.min.x;
        d.normal.y > 0 ? (e += d.normal.y * this.min.y,
        k += d.normal.y * this.max.y) : (e += d.normal.y * this.max.y,
        k += d.normal.y * this.min.y);
        d.normal.z > 0 ? (e += d.normal.z * this.min.z,
        k += d.normal.z * this.max.z) : (e += d.normal.z * this.max.z,
        k += d.normal.z * this.min.z);
        return e <= -d.constant && k >= -d.constant
    },
    hi: function(d) {
        if (this.isEmpty())
            return !1;
        this.getCenter(ap);
        Qr.subVectors(this.max, ap);
        Zm.subVectors(d.a, ap);
        $m.subVectors(d.b, ap);
        an.subVectors(d.c, ap);
        dk.subVectors($m, Zm);
        ek.subVectors(an, $m);
        ml.subVectors(Zm, an);
        d = [0, -dk.z, dk.y, 0, -ek.z, ek.y, 0, -ml.z, ml.y, dk.z, 0, -dk.x, ek.z, 0, -ek.x, ml.z, 0, -ml.x, -dk.y, dk.x, 0, -ek.y, ek.x, 0, -ml.y, ml.x, 0];
        if (!uy(d, Zm, $m, an, Qr))
            return !1;
        d = [1, 0, 0, 0, 1, 0, 0, 0, 1];
        if (!uy(d, Zm, $m, an, Qr))
            return !1;
        Rr.crossVectors(dk, ek);
        d = [Rr.x, Rr.y, Rr.z];
        return uy(d, Zm, $m, an, Qr)
    },
    gN: function(d, e) {
        return e.copy(d).clamp(this.min, this.max)
    },
    tc: function(d) {
        return $o.copy(d).clamp(this.min, this.max).sub(d).length()
    },
    oCa: function(d) {
        this.getCenter(d.center);
        d.radius = .5 * this.getSize($o).length();
        return d
    },
    intersect: function(d) {
        this.min.max(d.min);
        this.max.min(d.max);
        this.isEmpty() && this.qn();
        return this
    },
    union: function(d) {
        this.min.min(d.min);
        this.max.max(d.max);
        return this
    },
    applyMatrix4: function(d) {
        if (this.isEmpty())
            return this;
        cj[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(d);
        cj[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(d);
        cj[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(d);
        cj[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(d);
        cj[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(d);
        cj[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(d);
        cj[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(d);
        cj[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(d);
        this.yb(cj);
        return this
    },
    translate: function(d) {
        this.min.add(d);
        this.max.add(d);
        return this
    },
    equals: function(d) {
        return d.min.equals(this.min) && d.max.equals(this.max)
    }
})