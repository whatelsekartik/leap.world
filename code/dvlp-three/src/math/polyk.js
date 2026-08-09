qd = {
    T$: function(d) {
        var e = d.length >> 1;
        if (e < 4)
            return !0;
        for (var k = new qd.jb, l = new qd.jb, m = new qd.jb, n = new qd.jb, q = new qd.jb, E = 0; E < e; E++) {
            k.x = d[2 * E];
            k.y = d[2 * E + 1];
            E == e - 1 ? (l.x = d[0],
            l.y = d[1]) : (l.x = d[2 * E + 2],
            l.y = d[2 * E + 3]);
            for (var F = 0; F < e; F++)
                if (!(Math.abs(E - F) < 2 || F == e - 1 && 0 == E || E == e - 1 && 0 == F) && (m.x = d[2 * F],
                m.y = d[2 * F + 1],
                F == e - 1 ? (n.x = d[0],
                n.y = d[1]) : (n.x = d[2 * F + 2],
                n.y = d[2 * F + 3]),
                null != qd.mx(k, l, m, n, q)))
                    return !1
        }
        return !0
    },
    S$: function(d) {
        if (d.length < 6)
            return !0;
        for (var e = d.length - 4, k = 0; k < e; k += 2)
            if (!qd.dm(d[k], d[k + 1], d[k + 2], d[k + 3], d[k + 4], d[k + 5]))
                return !1;
        return !(!qd.dm(d[e], d[e + 1], d[e + 2], d[e + 3], d[0], d[1]) || !qd.dm(d[e + 2], d[e + 3], d[0], d[1], d[2], d[3]))
    },
    O$: function(d) {
        if (d.length < 6)
            return 0;
        for (var e = d.length - 2, k = 0, l = 0; l < e; l += 2)
            k += (d[l + 2] - d[l]) * (d[l + 1] + d[l + 3]);
        k += (d[0] - d[e]) * (d[e + 1] + d[1]);
        return .5 * -k
    },
    N$: function(d) {
        for (var e = 1 / 0, k = 1 / 0, l = -e, m = -k, n = 0; n < d.length; n += 2)
            e = Math.min(e, d[n]),
            l = Math.max(l, d[n]),
            k = Math.min(k, d[n + 1]),
            m = Math.max(m, d[n + 1]);
        return {
            x: e,
            y: k,
            width: l - e,
            height: m - k
        }
    },
    Aaa: function(d) {
        for (var e = [], k = d.length - 2; k >= 0; k -= 2)
            e.push(d[k], d[k + 1]);
        return e
    },
    Zaa: function(d) {
        var e = d.length >> 1;
        if (e < 3)
            return [];
        for (var k = [], l = [], m = 0; m < e; m++)
            l.push(m);
        for (m = 0; e > 3; ) {
            var n = l[m % e]
              , q = l[(m + 1) % e]
              , E = l[(m + 2) % e]
              , F = d[2 * n]
              , H = d[2 * n + 1]
              , M = d[2 * q]
              , O = d[2 * q + 1]
              , Q = d[2 * E]
              , R = d[2 * E + 1]
              , S = !1;
            if (qd.dm(F, H, M, O, Q, R)) {
                S = !0;
                for (var W = 0; W < e; W++) {
                    var ba = l[W];
                    if (ba != n && ba != q && ba != E && qd.VJ(d[2 * ba], d[2 * ba + 1], F, H, M, O, Q, R)) {
                        S = !1;
                        break
                    }
                }
            }
            if (S)
                k.push(n, q, E),
                l.splice((m + 1) % e, 1),
                e--,
                m = 0;
            else if (m++ > 3 * e)
                break
        }
        k.push(l[0], l[1], l[2]);
        return k
    },
    Jw: function(d, e, k) {
        for (var l = d.length >> 1, m, n, q = d[2 * l - 2] - e, E = d[2 * l - 1] - k, F, H = 0; H < l; H++)
            n = E,
            q = d[2 * H] - e,
            E = d[2 * H + 1] - k,
            n != E && (F = E > n);
        var M = 0;
        for (H = 0; H < l; H++)
            if (m = q,
            n = E,
            q = d[2 * H] - e,
            E = d[2 * H + 1] - k,
            !(n < 0 && E < 0 || n > 0 && E > 0 || m < 0 && q < 0)) {
                if (n == E && Math.min(m, q) <= 0)
                    return !0;
                if (n != E) {
                    m += (q - m) * -n / (E - n);
                    if (0 == m)
                        return !0;
                    m > 0 && M++;
                    0 == n && F && E > n && M--;
                    0 == n && !F && E < n && M--;
                    F = E > n
                }
            }
        return 1 == (1 & M)
    },
    kt: function(d, e, k, l, m) {
        if (qd.Jw(d, e, k) || qd.Jw(d, l, m))
            return [d.slice(0)];
        k = new qd.jb(e,k);
        var n = new qd.jb(l,m);
        l = [];
        m = [];
        for (e = 0; e < d.length; e += 2)
            m.push(new qd.jb(d[e],d[e + 1]));
        var q = null
          , E = null;
        for (e = 0; e < m.length; e++) {
            var F = m[e]
              , H = m[(e + 1) % m.length]
              , M = new qd.jb(0,0);
            (M = qd.mx(k, n, F, H, M)) && (null === q || qd.jb.Ij(M, q) > 1e-10) && (null === E || qd.jb.Ij(M, E) > 1e-10) && qd.jb.Ij(M, F) > 1e-10 && qd.jb.Ij(M, H) > 1e-10 && (M.Ye = !0,
            M.Sa = qd.jb.Ij(k, M),
            l.push(M),
            q = q || l[0],
            E = M,
            m.splice(e + 1, 0, M),
            e++)
        }
        if (l.length < 2)
            return [d.slice(0)];
        l.sort( (O, Q) => O.Sa - Q.Sa);
        d = [];
        for (e = 0; l.length > 1 && !(k = l[0],
        n = l[1],
        q = m.indexOf(k),
        E = m.indexOf(n),
        F = !1,
        (qd.Dx(m, q) == E || (k = l[1],
        n = l[0],
        q = m.indexOf(k),
        E = m.indexOf(n),
        qd.Dx(m, q) == E)) && (F = !0),
        F ? (e--,
        F = qd.Gx(m, q, E),
        d.push(F),
        m = qd.Gx(m, E, q),
        k.Ye = n.Ye = !1,
        l.splice(0, 2),
        0 == l.length && d.push(m)) : (e++,
        l.reverse()),
        e > 1); )
            ;
        l = [];
        for (e = 0; e < d.length; e++) {
            m = d[e];
            k = [];
            for (n = 0; n < m.length; n++)
                k.push(m[n].x, m[n].y);
            l.push(k)
        }
        return l
    },
    zaa: function(d, e, k, l, m, n) {
        var q = d.length - 2
          , E = qd.Nq
          , F = E[0]
          , H = E[1]
          , M = E[2]
          , O = E[3];
        E = E[4];
        F.x = e;
        F.y = k;
        H.x = e + l;
        H.y = k + m;
        null == n && (n = {
            Sa: 0,
            edge: 0,
            ck: {
                x: 0,
                y: 0
            },
            YA: {
                x: 0,
                y: 0
            }
        });
        n.Sa = 1 / 0;
        for (e = 0; e < q; e += 2)
            M.x = d[e],
            M.y = d[e + 1],
            O.x = d[e + 2],
            O.y = d[e + 3],
            (k = qd.nx(F, H, M, O, E)) && qd.vy(l, m, F, M, O, E, e / 2, n);
        M.x = O.x;
        M.y = O.y;
        O.x = d[0];
        O.y = d[1];
        (k = qd.nx(F, H, M, O, E)) && qd.vy(l, m, F, M, O, E, d.length / 2 - 1, n);
        return n.Sa != 1 / 0 ? n : null
    },
    f$: function(d, e, k, l) {
        var m = d.length - 2
          , n = qd.Nq
          , q = n[0]
          , E = n[2];
        n = n[3];
        q.x = e;
        q.y = k;
        null == l && (l = {
            Sa: 0,
            edge: 0,
            point: {
                x: 0,
                y: 0
            },
            ck: {
                x: 0,
                y: 0
            }
        });
        l.Sa = 1 / 0;
        for (var F = 0; F < m; F += 2)
            E.x = d[F],
            E.y = d[F + 1],
            n.x = d[F + 2],
            n.y = d[F + 3],
            qd.Zx(q, E, n, F >> 1, l);
        E.x = n.x;
        E.y = n.y;
        n.x = d[0];
        n.y = d[1];
        qd.Zx(q, E, n, m >> 1, l);
        d = 1 / l.Sa;
        l.ck.x = (e - l.point.x) * d;
        l.ck.y = (k - l.point.y) * d;
        return l
    },
    Zx: function(d, e, k, l, m) {
        var n = d.x;
        d = d.y;
        var q = e.x;
        e = e.y;
        var E = k.x;
        k = k.y;
        var F = E - q
          , H = k - e
          , M = ((n - q) * F + (d - e) * H) / (F * F + H * H);
        M < 0 || q == E && e == k || (M > 1 ? (q = E,
        e = k) : (q += M * F,
        e += M * H));
        n -= q;
        d -= e;
        n = Math.sqrt(n * n + d * d);
        n < m.Sa && (m.Sa = n,
        m.edge = l,
        m.point.x = q,
        m.point.y = e)
    },
    vy: function(d, e, k, l, m, n, q, E) {
        k = qd.jb.Sa(k, n);
        if (k < E.Sa) {
            var F = 1 / qd.jb.Sa(l, m);
            n = -(m.y - l.y) * F;
            l = (m.x - l.x) * F;
            m = 2 * (d * n + e * l);
            E.Sa = k;
            E.ck.x = n;
            E.ck.y = l;
            E.YA.x = -m * n + d;
            E.YA.y = -m * l + e;
            E.edge = q
        }
    },
    Gx: function(d, e, k) {
        var l = d.length
          , m = [];
        for (k < e && (k += l); e <= k; e++)
            m.push(d[e % l]);
        return m
    },
    Dx: function(d, e) {
        for (var k = d.length; ; )
            if (e = (e + 1) % k,
            d[e].Ye)
                return e
    },
    VJ: function(d, e, k, l, m, n, q, E) {
        q -= k;
        E -= l;
        m -= k;
        n -= l;
        d -= k;
        k = e - l;
        e = q * q + E * E;
        l = q * m + E * n;
        q = q * d + E * k;
        E = m * m + n * n;
        m = m * d + n * k;
        n = 1 / (e * E - l * l);
        E = (E * q - l * m) * n;
        q = (e * m - l * q) * n;
        return E >= 0 && q >= 0 && E + q < 1
    },
    nx: function(d, e, k, l, m) {
        var n = d.x - e.x
          , q = k.x - l.x
          , E = d.y - e.y
          , F = k.y - l.y
          , H = n * F - E * q;
        if (0 == H)
            return null;
        e = d.x * e.y - d.y * e.x;
        var M = k.x * l.y - k.y * l.x;
        H = 1 / H;
        m.x = (e * q - n * M) * H;
        m.y = (e * F - E * M) * H;
        return !qd.tq(m, k, l) || E > 0 && m.y > d.y || E < 0 && m.y < d.y || n > 0 && m.x > d.x || n < 0 && m.x < d.x ? null : m
    },
    mx: function(d, e, k, l, m) {
        var n = d.x - e.x
          , q = k.x - l.x
          , E = d.y - e.y
          , F = k.y - l.y
          , H = n * F - E * q;
        if (0 == H)
            return null;
        var M = d.x * e.y - d.y * e.x
          , O = k.x * l.y - k.y * l.x;
        m.x = (M * q - n * O) / H;
        m.y = (M * F - E * O) / H;
        return qd.tq(m, d, e) && qd.tq(m, k, l) ? m : null
    },
    tq: function(d, e, k) {
        var l = Math.min(e.x, k.x)
          , m = Math.max(e.x, k.x)
          , n = Math.min(e.y, k.y);
        e = Math.max(e.y, k.y);
        return l == m ? n <= d.y && d.y <= e : n == e ? l <= d.x && d.x <= m : l <= d.x + 1e-10 && d.x - 1e-10 <= m && n <= d.y + 1e-10 && d.y - 1e-10 <= e
    },
    dm: function(d, e, k, l, m, n) {
        return (e - l) * (m - k) + (k - d) * (n - l) >= 0
    },
    jb: function(d, e) {
        this.x = d;
        this.y = e;
        this.Sa = 0;
        this.Ye = !1
    }
};
qd.jb.prototype.toString = function() {
    return "Point [" + this.x + ", " + this.y + "]"
}
;
qd.jb.Sa = function(d, e) {
    var k = e.x - d.x;
    d = e.y - d.y;
    return Math.sqrt(k * k + d * d)
}
;
qd.jb.Ij = function(d, e) {
    var k = e.x - d.x;
    d = e.y - d.y;
    return k * k + d * d
}
;
qd.Nq = [];
for (Ne = 0; Ne < 10; Ne++)
    qd.Nq.push(new qd.jb(0,0));
Tz = qd