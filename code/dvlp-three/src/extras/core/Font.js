CR();
Object.assign(aJ.prototype, {
    fma: !0,
    lka: function(d, e) {
        void 0 === e && (e = 100);
        var k = []
          , l = e;
        e = this.data;
        var m = Array.from ? Array.from(d) : String(d).split("");
        l /= e.resolution;
        var n = (e.boundingBox.yMax - e.boundingBox.yMin + e.underlineThickness) * l;
        d = [];
        for (var q = 0, E = 0, F = 0; F < m.length; F++) {
            var H = m[F];
            if ("\n" === H)
                q = 0,
                E -= n;
            else {
                var M = H;
                H = l;
                var O = q
                  , Q = E
                  , R = e
                  , S = R.glyphs[M] || R.glyphs["?"];
                if (S) {
                    M = new $I;
                    if (S.o) {
                        R = S.Iba || (S.Iba = S.o.split(" "));
                        for (var W = 0, ba = R.length; W < ba; )
                            switch (R[W++]) {
                            case "m":
                                var ca = R[W++] * H + O;
                                var fa = R[W++] * H + Q;
                                M.moveTo(ca, fa);
                                break;
                            case "l":
                                ca = R[W++] * H + O;
                                fa = R[W++] * H + Q;
                                M.lineTo(ca, fa);
                                break;
                            case "q":
                                var la = R[W++] * H + O;
                                var Z = R[W++] * H + Q;
                                var ka = R[W++] * H + O;
                                var qa = R[W++] * H + Q;
                                M.quadraticCurveTo(ka, qa, la, Z);
                                break;
                            case "b":
                                la = R[W++] * H + O,
                                Z = R[W++] * H + Q,
                                ka = R[W++] * H + O,
                                qa = R[W++] * H + Q,
                                ca = R[W++] * H + O,
                                fa = R[W++] * H + Q,
                                M.bezierCurveTo(ka, qa, ca, fa, la, Z)
                            }
                    }
                    H = {
                        offsetX: S.sla * H,
                        path: M
                    }
                } else
                    console.error('THREE.Font: character "' + M + '" does not exists in font family ' + R.familyName + "."),
                    H = void 0;
                q += H.offsetX;
                d.push(H.path)
            }
        }
        e = 0;
        for (m = d.length; e < m; e++)
            Array.prototype.push.apply(k, d[e].$va());
        return k
    }
})