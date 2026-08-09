oc();
rC = class extends qc {
    constructor(d, e, k, l, m, n) {
        d = void 0 === d ? 1 : d;
        e = void 0 === e ? 1 : e;
        k = void 0 === k ? 1 : k;
        l = void 0 === l ? 1 : l;
        m = void 0 !== m && m;
        n = void 0 !== n && n;
        super();
        this.type = "PlaneGeometry";
        this.parameters = {
            width: d,
            height: e,
            Bk: k,
            heightSegments: l
        };
        var q = d / 2
          , E = e / 2;
        k = Math.floor(k);
        l = Math.floor(l);
        var F = k + 1
          , H = l + 1
          , M = d / k
          , O = e / l
          , Q = F * H
          , R = k * l * 6;
        e = new Float32Array(3 * Q);
        d = new Float32Array(3 * Q);
        var S = new Float32Array(2 * Q);
        R = new ((Q = Q > 65535) ? Uint32Array : Uint16Array)(R);
        if (!n)
            if (m) {
                n = m = 0;
                for (var W = 0; W < H; W++) {
                    var ba = W * O - E;
                    for (var ca = 0; ca < F; ca++)
                        e[m] = ca * M - q,
                        e[m + 1] = 0,
                        e[m + 2] = ba,
                        d[m] = 0,
                        d[m + 1] = 1,
                        d[m + 2] = 0,
                        S[n] = ca / k,
                        S[n + 1] = 1 - W / l,
                        m += 3,
                        n += 2
                }
            } else
                for (n = m = 0,
                W = 0; W < H; W++)
                    for (ba = W * O - E,
                    ca = 0; ca < F; ca++)
                        e[m] = ca * M - q,
                        e[m + 1] = -ba,
                        e[m + 2] = 0,
                        d[m] = 0,
                        d[m + 1] = 0,
                        d[m + 2] = 1,
                        S[n] = ca / k,
                        S[n + 1] = 1 - W / l,
                        m += 3,
                        n += 2;
        q = 0;
        for (M = 0; M < l; M++)
            for (E = F * M,
            H = E + F,
            O = 0; O < k; O++)
                m = O + H,
                n = O + 1 + H,
                W = O + 1 + E,
                R[q] = O + E,
                R[q + 1] = m,
                R[q + 2] = W,
                R[q + 3] = m,
                R[q + 4] = n,
                R[q + 5] = W,
                q += 6;
        this.setIndex(new (Q ? Nn : Zl)(R.buffer,1));
        this.setAttribute("position", new yc(e.buffer,3));
        this.setAttribute("normal", new yc(d.buffer,3));
        this.setAttribute("uv", new yc(S.buffer,2))
    }
    copy(d) {
        super.copy(d);
        this.parameters = Object.assign({}, d.parameters);
        return this
    }
    static qb(d) {
        return new rC(d.width,d.height,d.Bk,d.heightSegments)
    }
}