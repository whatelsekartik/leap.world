dx();
we();
Object.assign(eY.prototype, {
    Yla: !0,
    add: function() {
        for (var d = this.fD, e = d.length, k = this.ak, l = this.MK, m = this.yL, n = this.xL, q = this.Kf, E = q.length, F = void 0, H = 0, M = arguments.length; H !== M; ++H) {
            var O = arguments[H]
              , Q = O.uuid
              , R = l[Q];
            if (void 0 === R) {
                R = e++;
                l[Q] = R;
                d.push(O);
                Q = 0;
                for (var S = E; Q !== S; ++Q)
                    q[Q].push(new vg(O,m[Q],n[Q]))
            } else if (R < k) {
                F = d[R];
                var W = --k;
                S = d[W];
                l[S.uuid] = R;
                d[R] = S;
                l[Q] = W;
                d[W] = O;
                Q = 0;
                for (S = E; Q !== S; ++Q) {
                    var ba = q[Q]
                      , ca = ba[R];
                    ba[R] = ba[W];
                    void 0 === ca && (ca = new vg(O,m[Q],n[Q]));
                    ba[W] = ca
                }
            } else
                d[R] !== F && console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")
        }
        this.ak = k
    },
    remove: function() {
        for (var d = this.fD, e = this.ak, k = this.MK, l = this.Kf, m = l.length, n = 0, q = arguments.length; n !== q; ++n) {
            var E = arguments[n]
              , F = E.uuid
              , H = k[F];
            if (void 0 !== H && H >= e) {
                var M = e++
                  , O = d[M];
                k[O.uuid] = H;
                d[H] = O;
                k[F] = M;
                d[M] = E;
                E = 0;
                for (F = m; E !== F; ++E) {
                    O = l[E];
                    var Q = O[H];
                    O[H] = O[M];
                    O[M] = Q
                }
            }
        }
        this.ak = e
    },
    vIa: function() {
        for (var d = this.fD, e = d.length, k = this.ak, l = this.MK, m = this.Kf, n = m.length, q = 0, E = arguments.length; q !== E; ++q) {
            var F = arguments[q].uuid
              , H = l[F];
            if (void 0 !== H)
                if (delete l[F],
                H < k) {
                    F = --k;
                    var M = d[F]
                      , O = --e
                      , Q = d[O];
                    l[M.uuid] = H;
                    d[H] = M;
                    l[Q.uuid] = F;
                    d[F] = Q;
                    d.pop();
                    M = 0;
                    for (Q = n; M !== Q; ++M) {
                        var R = m[M]
                          , S = R[O];
                        R[H] = R[F];
                        R[F] = S;
                        R.pop()
                    }
                } else
                    for (O = --e,
                    Q = d[O],
                    l[Q.uuid] = H,
                    d[H] = Q,
                    d.pop(),
                    M = 0,
                    Q = n; M !== Q; ++M)
                        R = m[M],
                        R[H] = R[O],
                        R.pop()
        }
        this.ak = k
    },
    subscribe_: function(d, e) {
        var k = this.tW
          , l = k[d]
          , m = this.Kf;
        if (void 0 !== l)
            return m[l];
        var n = this.yL
          , q = this.xL
          , E = this.fD
          , F = this.ak
          , H = Array(E.length);
        l = m.length;
        k[d] = l;
        n.push(d);
        q.push(e);
        m.push(H);
        k = F;
        for (l = E.length; k !== l; ++k)
            H[k] = new vg(E[k],d,e);
        return H
    },
    AIa: function(d) {
        var e = this.tW
          , k = e[d];
        if (void 0 !== k) {
            var l = this.yL
              , m = this.xL
              , n = this.Kf
              , q = n.length - 1
              , E = n[q];
            e[d[q]] = k;
            n[k] = E;
            n.pop();
            m[k] = m[q];
            m.pop();
            l[k] = l[q];
            l.pop()
        }
    }
})