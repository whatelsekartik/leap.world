o7();
WQ = class {
    static mT(d, e, k) {
        {
            k = void 0 === k ? 2 : k;
            k = void 0 === k ? 2 : k;
            var l = e && e.length;
            let O = l ? e[0] * k : d.length;
            var m = II(d, 0, O, k, !0);
            let Q = [];
            if (m && m.next !== m.ia) {
                var n, q;
                if (l) {
                    l = m;
                    var E = k;
                    m = [];
                    for (let R = 0, S = e.length; R < S; R++) {
                        let W = II(d, e[R] * E, R < S - 1 ? e[R + 1] * E : d.length, E, !1);
                        W === W.next && (W.xB = !0);
                        var F = m
                          , H = F.push;
                        let ba = W
                          , ca = W;
                        do {
                            (ba.x < ca.x || ba.x === ca.x && ba.y < ca.y) && (ca = ba);
                            ba = ba.next
                        } while (ba !== W);
                        H.call(F, ca)
                    }
                    m.sort(XX);
                    for (e = 0; e < m.length; e++)
                        b: {
                            E = m[e];
                            F = l;
                            l = YX(E, F);
                            if (!l) {
                                l = F;
                                break b
                            }
                            E = LI(l, E);
                            om(E, E.next);
                            l = om(l, l.next)
                        }
                    m = l
                }
                if (d.length > 80 * k) {
                    var M = n = 1 / 0;
                    e = q = -1 / 0;
                    for (l = k; l < O; l += k)
                        E = d[l],
                        F = d[l + 1],
                        E < n && (n = E),
                        F < M && (M = F),
                        E > q && (q = E),
                        F > e && (e = F);
                    q = Math.max(q - n, e - M);
                    q = 0 !== q ? 32767 / q : 0
                }
                Aq(m, Q, k, n, M, q, 0)
            }
            d = Q
        }
        return d
    }
}