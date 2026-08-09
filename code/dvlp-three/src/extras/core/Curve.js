we();
Gd();
Oc();
Se();
Object.assign(jd.prototype, {
    getPoint: function() {
        console.warn("THREE.Curve: .getPoint() not implemented.");
        return null
    },
    Fz: function(d, e) {
        d = this.g2(d);
        return this.getPoint(d, e)
    },
    il: function(d) {
        void 0 === d && (d = 5);
        for (var e = [], k = 0; k <= d; k++)
            e.push(this.getPoint(k / d));
        return e
    },
    SO: function(d) {
        void 0 === d && (d = 5);
        for (var e = [], k = 0; k <= d; k++)
            e.push(this.Fz(k / d));
        return e
    },
    getLength: function() {
        var d = this.Wm();
        return d[d.length - 1]
    },
    Wm: function(d) {
        void 0 === d && (d = this.wm);
        if (this.UM && this.UM.length === d + 1 && !this.needsUpdate)
            return this.UM;
        this.needsUpdate = !1;
        var e = [], k = new pa, l = this.getPoint(0, k), m = l.clone(), n, q = 0;
        e.push(0);
        for (n = 1; n <= d; n++)
            this.getPoint(n / d, m),
            q += m.distanceTo(l),
            e.push(q),
            k = l,
            l = m,
            m = k;
        return this.UM = e
    },
    Z8: function() {
        this.needsUpdate = !0;
        this.Wm()
    },
    g2: function(d, e) {
        var k = this.Wm(), l = k.length, m;
        m = e || d * k[l - 1];
        e = 0;
        for (var n = l - 1, q; e <= n; )
            if (d = Math.floor(e + (n - e) / 2),
            q = k[d] - m,
            q < 0)
                e = d + 1;
            else {
                if (!(q > 0)) {
                    n = d;
                    break
                }
                n = d - 1
            }
        d = n;
        if (k[d] === m)
            return d / (l - 1);
        e = k[d];
        return (d + (m - e) / (k[d + 1] - e)) / (l - 1)
    },
    c2: function(d, e) {
        var k = d - 1e-4;
        d += 1e-4;
        k < 0 && (k = 0);
        d > 1 && (d = 1);
        k = this.getPoint(k);
        d = this.getPoint(d);
        e = e || new (k.isVector2 ? Cb : pa);
        e.copy(d).sub(k).normalize();
        return e
    },
    Wka: function(d, e) {
        d = this.g2(d);
        return this.c2(d, e)
    },
    b0: function(d, e) {
        var k = new pa, l = [], m = [], n = [], q = new pa, E = new fc, F;
        for (F = 0; F <= d; F++) {
            var H = F / d;
            l[F] = this.Wka(H, new pa);
            l[F].normalize()
        }
        m[0] = new pa;
        n[0] = new pa;
        F = Number.MAX_VALUE;
        H = Math.abs(l[0].x);
        var M = Math.abs(l[0].y)
          , O = Math.abs(l[0].z);
        H <= F && (F = H,
        k.set(1, 0, 0));
        M <= F && (F = M,
        k.set(0, 1, 0));
        O <= F && k.set(0, 0, 1);
        q.crossVectors(l[0], k).normalize();
        m[0].crossVectors(l[0], q);
        n[0].crossVectors(l[0], m[0]);
        for (F = 1; F <= d; F++)
            m[F] = m[F - 1].clone(),
            n[F] = n[F - 1].clone(),
            q.crossVectors(l[F - 1], l[F]),
            q.length() > Number.EPSILON && (q.normalize(),
            k = Math.acos(Tc.clamp(l[F - 1].dot(l[F]), -1, 1)),
            m[F].applyMatrix4(E.EG(q, k))),
            n[F].crossVectors(l[F], m[F]);
        if (!0 === e)
            for (k = Math.acos(Tc.clamp(m[0].dot(m[d]), -1, 1)),
            k /= d,
            l[0].dot(q.crossVectors(m[0], m[d])) > 0 && (k = -k),
            F = 1; F <= d; F++)
                m[F].applyMatrix4(E.EG(l[F], k * F)),
                n[F].crossVectors(l[F], m[F]);
        return {
            xI: l,
            normals: m,
            Zq: n
        }
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    copy: function(d) {
        this.wm = d.wm;
        return this
    },
    toJSON: function() {
        var d = {
            metadata: {
                version: 4.5,
                type: "Curve",
                generator: "Curve.toJSON"
            }
        };
        d.wm = this.wm;
        d.type = this.type;
        return d
    },
    qb: function(d) {
        this.wm = d.wm;
        return this
    }
})