Hd();
wd();
Oc();
xm = pD = class extends qc {
    constructor(d, e, k, l, m, n, q) {
        d = void 0 === d ? 1 : d;
        e = void 0 === e ? 32 : e;
        k = void 0 === k ? 16 : k;
        l = void 0 === l ? 0 : l;
        m = void 0 === m ? 2 * Math.PI : m;
        n = void 0 === n ? 0 : n;
        q = void 0 === q ? Math.PI : q;
        super();
        this.type = "SphereGeometry";
        this.parameters = {
            radius: d,
            Bk: e,
            heightSegments: k,
            phiStart: l,
            phiLength: m,
            thetaStart: n,
            thetaLength: q
        };
        e = Math.max(3, Math.floor(e));
        k = Math.max(2, Math.floor(k));
        var E = Math.min(n + q, Math.PI)
          , F = 0
          , H = []
          , M = new pa
          , O = new pa
          , Q = []
          , R = []
          , S = []
          , W = [];
        for (let ba = 0; ba <= k; ba++) {
            let ca = []
              , fa = ba / k
              , la = 0;
            0 === ba && 0 === n ? la = .5 / e : ba === k && E === Math.PI && (la = -.5 / e);
            for (let Z = 0; Z <= e; Z++) {
                let ka = Z / e;
                M.x = -d * Math.cos(l + ka * m) * Math.sin(n + fa * q);
                M.y = d * Math.cos(n + fa * q);
                M.z = d * Math.sin(l + ka * m) * Math.sin(n + fa * q);
                R.push(M.x, M.y, M.z);
                O.copy(M).normalize();
                S.push(O.x, O.y, O.z);
                W.push(ka + la, 1 - fa);
                ca.push(F++)
            }
            H.push(ca)
        }
        for (d = 0; d < k; d++)
            for (l = 0; l < e; l++)
                m = H[d][l + 1],
                q = H[d][l],
                F = H[d + 1][l],
                M = H[d + 1][l + 1],
                (0 !== d || n > 0) && Q.push(m, q, M),
                (d !== k - 1 || E < Math.PI) && Q.push(q, F, M);
        this.setIndex(Q);
        this.setAttribute("position", new yc(R,3));
        this.setAttribute("normal", new yc(S,3));
        this.setAttribute("uv", new yc(W,2))
    }
    copy(d) {
        super.copy(d);
        this.parameters = Object.assign({}, d.parameters);
        return this
    }
    static qb(d) {
        return new pD(d.radius,d.Bk,d.heightSegments,d.phiStart,d.phiLength,d.thetaStart,d.thetaLength)
    }
}