Zc();
kp();
Zc();
Uz.prototype = Object.assign(Object.create(ih.prototype), {
    constructor: Uz,
    HU: {
        hF: vm,
        gF: vm
    },
    e3: function(d, e, k) {
        var l = this.Dv
          , m = d - 2
          , n = d + 1
          , q = l[m]
          , E = l[n];
        if (void 0 === q)
            switch (this.b2().hF) {
            case Wm:
                m = d;
                q = 2 * e - k;
                break;
            case Lr:
                m = l.length - 2;
                q = e + l[m] - l[m + 1];
                break;
            default:
                m = d,
                q = k
            }
        if (void 0 === E)
            switch (this.b2().gF) {
            case Wm:
                n = d;
                E = 2 * k - e;
                break;
            case Lr:
                n = 1;
                E = k + l[1] - l[0];
                break;
            default:
                n = d - 1,
                E = e
            }
        d = .5 * (k - e);
        l = this.Oe;
        this.zZ = d / (e - q);
        this.yZ = d / (E - k);
        this.gY = m * l;
        this.fY = n * l
    },
    Vu: function(d, e, k, l) {
        var m = this.Op
          , n = this.Pp
          , q = this.Oe;
        d *= q;
        var E = d - q
          , F = this.gY
          , H = this.fY
          , M = this.zZ
          , O = this.yZ
          , Q = (k - e) / (l - e);
        k = Q * Q;
        l = k * Q;
        e = -M * l + 2 * M * k - M * Q;
        M = (1 + M) * l + (-1.5 - 2 * M) * k + (-.5 + M) * Q + 1;
        Q = (-1 - O) * l + (1.5 + O) * k + .5 * Q;
        O = O * l - O * k;
        for (k = 0; k !== q; ++k)
            m[k] = e * n[F + k] + M * n[E + k] + Q * n[d + k] + O * n[H + k];
        return m
    }
})