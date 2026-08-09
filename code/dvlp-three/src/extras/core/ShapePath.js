Rd();
yD();
zD();
Pw();
Object.assign($I.prototype, {
    moveTo: function(d, e) {
        this.Hj = new Ij;
        this.w8.push(this.Hj);
        this.Hj.moveTo(d, e);
        return this
    },
    lineTo: function(d, e) {
        this.Hj.lineTo(d, e);
        return this
    },
    quadraticCurveTo: function(d, e, k, l) {
        this.Hj.quadraticCurveTo(d, e, k, l);
        return this
    },
    bezierCurveTo: function(d, e, k, l, m, n) {
        this.Hj.bezierCurveTo(d, e, k, l, m, n);
        return this
    },
    splineThru: function(d) {
        this.Hj.splineThru(d);
        return this
    },
    $va: function(d, e) {
        function k(ba) {
            for (var ca = [], fa = 0, la = ba.length; fa < la; fa++) {
                var Z = ba[fa]
                  , ka = new rm;
                ka.xa = Z.xa;
                ca.push(ka)
            }
            return ca
        }
        function l(ba, ca) {
            for (var fa = ca.length, la = !1, Z = fa - 1, ka = 0; ka < fa; Z = ka++) {
                var qa = ca[Z]
                  , ya = ca[ka]
                  , ja = ya.x - qa.x
                  , wa = ya.y - qa.y;
                if (Math.abs(wa) > Number.EPSILON) {
                    if (wa < 0 && (qa = ca[ka],
                    ja = -ja,
                    ya = ca[Z],
                    wa = -wa),
                    !(ba.y < qa.y || ba.y > ya.y))
                        if (ba.y === qa.y) {
                            if (ba.x === qa.x)
                                return !0
                        } else {
                            Z = wa * (ba.x - qa.x) - ja * (ba.y - qa.y);
                            if (0 === Z)
                                return !0;
                            Z < 0 || (la = !la)
                        }
                } else if (ba.y === qa.y && (ya.x <= ba.x && ba.x <= qa.x || qa.x <= ba.x && ba.x <= ya.x))
                    return !0
            }
            return la
        }
        var m = mi.A
          , n = this.w8;
        if (0 === n.length)
            return [];
        if (!0 === e)
            return k(n);
        e = [];
        if (1 === n.length) {
            var q = n[0];
            var E = new rm;
            E.xa = q.xa;
            e.push(E);
            return e
        }
        var F = !m(n[0].il());
        F = d ? !F : F;
        E = [];
        var H = []
          , M = []
          , O = 0;
        H[O] = void 0;
        M[O] = [];
        for (var Q = 0, R = n.length; Q < R; Q++) {
            q = n[Q];
            var S = q.il();
            var W = m(S);
            (W = d ? !W : W) ? (!F && H[O] && O++,
            H[O] = {
                s: new rm,
                p: S
            },
            H[O].s.xa = q.xa,
            F && O++,
            M[O] = []) : M[O].push({
                h: q,
                p: S[0]
            })
        }
        if (!H[0])
            return k(n);
        if (H.length > 1) {
            Q = !1;
            d = [];
            m = 0;
            for (n = H.length; m < n; m++)
                E[m] = [];
            m = 0;
            for (n = H.length; m < n; m++)
                for (q = M[m],
                W = 0; W < q.length; W++) {
                    F = q[W];
                    O = !0;
                    for (S = 0; S < H.length; S++)
                        l(F.p, H[S].p) && (m !== S && d.push({
                            fCa: m,
                            jIa: S,
                            iDa: W
                        }),
                        O ? (O = !1,
                        E[S].push(F)) : Q = !0);
                    O && E[m].push(F)
                }
            d.length > 0 && (Q || (M = E))
        }
        Q = 0;
        for (m = H.length; Q < m; Q++)
            for (E = H[Q].s,
            e.push(E),
            d = M[Q],
            n = 0,
            q = d.length; n < q; n++)
                E.Qd.push(d[n].h);
        return e
    }
})