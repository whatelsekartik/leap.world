$i();
Zc();
Re = {
    Sk: function(d, e, k) {
        return Re.B3(d) ? new d.constructor(d.subarray(e, void 0 !== k ? k : d.length)) : d.slice(e, k)
    },
    ku: function(d, e, k) {
        return !d || !k && d.constructor === e ? d : "number" === typeof e.BYTES_PER_ELEMENT ? new e(d) : Array.prototype.slice.call(d)
    },
    B3: function(d) {
        return ArrayBuffer.isView(d) && !(d instanceof DataView)
    },
    getKeyframeOrder: function(d) {
        for (var e = d.length, k = Array(e), l = 0; l !== e; ++l)
            k[l] = l;
        k.sort(function(m, n) {
            return d[m] - d[n]
        });
        return k
    },
    n8: function(d, e, k) {
        for (var l = d.length, m = new d.constructor(l), n = 0, q = 0; q !== l; ++n)
            for (var E = k[n] * e, F = 0; F !== e; ++F)
                m[q++] = d[E + F];
        return m
    },
    z1: function(d, e, k, l) {
        for (var m = 1, n = d[0]; void 0 !== n && void 0 === n[l]; )
            n = d[m++];
        if (void 0 !== n) {
            var q = n[l];
            if (void 0 !== q)
                if (Array.isArray(q))
                    do {
                        q = n[l],
                        void 0 !== q && (e.push(n.time),
                        k.push.apply(k, q)),
                        n = d[m++]
                    } while (void 0 !== n);
                else if (void 0 !== q.toArray)
                    do {
                        q = n[l],
                        void 0 !== q && (e.push(n.time),
                        q.toArray(k, k.length)),
                        n = d[m++]
                    } while (void 0 !== n);
                else
                    do {
                        q = n[l],
                        void 0 !== q && (e.push(n.time),
                        k.push(q)),
                        n = d[m++]
                    } while (void 0 !== n)
        }
    },
    VHa: function(d, e, k, l, m) {
        m = m || 30;
        d = d.clone();
        d.name = e;
        var n = [];
        for (e = 0; e < d.tracks.length; ++e) {
            for (var q = d.tracks[e], E = q.Qj(), F = [], H = [], M = 0; M < q.times.length; ++M) {
                var O = q.times[M] * m;
                if (!(O < k || O >= l))
                    for (F.push(q.times[M]),
                    O = 0; O < E; ++O)
                        H.push(q.values[M * E + O])
            }
            0 !== F.length && (q.times = Re.ku(F, q.times.constructor),
            q.values = Re.ku(H, q.values.constructor),
            n.push(q))
        }
        d.tracks = n;
        k = 1 / 0;
        for (e = 0; e < d.tracks.length; ++e)
            k > d.tracks[e].times[0] && (k = d.tracks[e].times[0]);
        for (e = 0; e < d.tracks.length; ++e)
            d.tracks[e].shift(-1 * k);
        d.b7();
        return d
    },
    zEa: function(d, e, k, l) {
        void 0 === e && (e = 0);
        void 0 === k && (k = d);
        (void 0 === l || l <= 0) && (l = 30);
        var m = d.tracks.length;
        e /= l;
        for (l = 0; l < m; ++l) {
            var n = k.tracks[l]
              , q = n.Hk;
            if ("bool" !== q && "string" !== q) {
                var E = d.tracks.find(function(S) {
                    return S.name === n.name && S.Hk === q
                });
                if (void 0 !== E) {
                    var F = n.Qj()
                      , H = n.times.length - 1;
                    H = e <= n.times[0] ? Re.Sk(n.values, 0, n.Oe) : e >= n.times[H] ? Re.Sk(n.values, H * F) : (H = n.No(),
                    H.evaluate(e),
                    H.Op);
                    "quaternion" === q && new Xc(H[0],H[1],H[2],H[3]).normalize().conjugate().toArray(H);
                    for (var M = E.times.length, O = 0; O < M; ++O) {
                        var Q = O * F;
                        if ("quaternion" === q)
                            Xc.D4(E.values, Q, H, 0, E.values, Q);
                        else
                            for (var R = 0; R < F; ++R)
                                E.values[Q + R] -= H[R]
                    }
                }
            }
        }
        d.Vc = xC;
        return d
    }
}