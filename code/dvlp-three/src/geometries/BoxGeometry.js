wf();
Hd();
wd();
Oc();
Zr = class extends td {
    constructor(d, e, k, l, m, n) {
        super();
        this.type = "BoxGeometry";
        this.parameters = {
            width: d,
            height: e,
            depth: k,
            Bk: l,
            heightSegments: m,
            x0: n
        };
        this.De(new Kf(d,e,k,l,m,n));
        this.pd()
    }
}
;
Kf = class extends qc {
    constructor(d, e, k, l, m, n) {
        function q(S, W, ba, ca, fa, la, Z, ka, qa, ya, ja) {
            var wa = la / qa
              , xa = Z / ya
              , va = la / 2
              , Ba = Z / 2
              , Ja = ka / 2;
            Z = qa + 1;
            var Ta = ya + 1
              , Ia = la = 0
              , eb = new pa;
            for (let mb = 0; mb < Ta; mb++) {
                let sb = mb * xa - Ba;
                for (let ub = 0; ub < Z; ub++)
                    eb[S] = (ub * wa - va) * ca,
                    eb[W] = sb * fa,
                    eb[ba] = Ja,
                    H.push(eb.x, eb.y, eb.z),
                    eb[S] = 0,
                    eb[W] = 0,
                    eb[ba] = ka > 0 ? 1 : -1,
                    M.push(eb.x, eb.y, eb.z),
                    O.push(ub / qa),
                    O.push(1 - mb / ya),
                    la += 1
            }
            for (S = 0; S < ya; S++)
                for (W = 0; W < qa; W++)
                    ba = Q + W + Z * (S + 1),
                    ca = Q + (W + 1) + Z * (S + 1),
                    fa = Q + (W + 1) + Z * S,
                    F.push(Q + W + Z * S, ba, fa),
                    F.push(ba, ca, fa),
                    Ia += 6;
            E.qg(R, Ia, ja);
            R += Ia;
            Q += la
        }
        super();
        this.type = "BoxBufferGeometry";
        this.parameters = {
            width: d,
            height: e,
            depth: k,
            Bk: l,
            heightSegments: m,
            x0: n
        };
        var E = this;
        d = d || 1;
        e = e || 1;
        k = k || 1;
        l = Math.floor(l) || 1;
        m = Math.floor(m) || 1;
        n = Math.floor(n) || 1;
        var F = []
          , H = []
          , M = []
          , O = []
          , Q = 0
          , R = 0;
        q("z", "y", "x", -1, -1, k, e, d, n, m, 0);
        q("z", "y", "x", 1, -1, k, e, -d, n, m, 1);
        q("x", "z", "y", 1, 1, d, k, e, l, n, 2);
        q("x", "z", "y", 1, -1, d, k, -e, l, n, 3);
        q("x", "y", "z", 1, -1, d, e, k, l, m, 4);
        q("x", "y", "z", -1, -1, d, e, -k, l, m, 5);
        this.setIndex(F);
        this.setAttribute("position", new yc(H,3));
        this.setAttribute("normal", new yc(M,3));
        this.setAttribute("uv", new yc(O,2))
    }
}