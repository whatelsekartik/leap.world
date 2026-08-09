$i();
Object.assign(fJ.prototype, {
    Eea: function(d, e) {
        var k = this.buffer
          , l = this.Oe;
        d = d * l + l;
        var m = this.Yy;
        if (0 === m) {
            for (m = 0; m !== l; ++m)
                k[d + m] = k[m];
            m = e
        } else
            m += e,
            this.aY(k, d, 0, e / m, l);
        this.Yy = m
    },
    Fea: function(d) {
        var e = this.buffer
          , k = this.Oe
          , l = k * this.qx;
        0 === this.ru && this.$Y();
        this.bY(e, l, 0, d, k);
        this.ru += d
    },
    apply: function(d) {
        var e = this.Oe
          , k = this.buffer;
        d = d * e + e;
        var l = this.Yy
          , m = this.ru
          , n = this.My;
        this.ru = this.Yy = 0;
        l < 1 && this.aY(k, d, e * this.sL, 1 - l, e);
        m > 0 && this.bY(k, d, this.qx * e, 1, e);
        l = e;
        for (m = e + e; l !== m; ++l)
            if (k[l] !== k[l + e]) {
                n.setValue(k, d);
                break
            }
    },
    saveOriginalState: function() {
        var d = this.buffer
          , e = this.Oe
          , k = e * this.sL;
        this.My.bp(d, k);
        for (var l = e; l !== k; ++l)
            d[l] = d[k + l % e];
        this.$Y();
        this.ru = this.Yy = 0
    },
    g7: function() {
        this.My.setValue(this.buffer, 3 * this.Oe)
    },
    XY: function() {
        for (var d = this.qx * this.Oe, e = d + this.Oe; d < e; d++)
            this.buffer[d] = 0
    },
    Sda: function() {
        this.XY();
        this.buffer[4 * this.qx + 3] = 1
    },
    Rda: function() {
        for (var d = this.sL * this.Oe, e = this.qx * this.Oe, k = 0; k < this.Oe; k++)
            this.buffer[e + k] = this.buffer[d + k]
    },
    WY: function(d, e, k, l, m) {
        if (l >= .5)
            for (l = 0; l !== m; ++l)
                d[e + l] = d[k + l]
    },
    bea: function(d, e, k, l) {
        Xc.IS(d, e, d, e, d, k, l)
    },
    cea: function(d, e, k, l, m) {
        m = this.wea * m;
        Xc.D4(d, m, d, e, d, k);
        Xc.IS(d, e, d, e, d, m, l)
    },
    Zca: function(d, e, k, l, m) {
        for (var n = 1 - l, q = 0; q !== m; ++q) {
            var E = e + q;
            d[E] = d[E] * n + d[k + q] * l
        }
    },
    $ca: function(d, e, k, l, m) {
        for (var n = 0; n !== m; ++n) {
            var q = e + n;
            d[q] += d[k + n] * l
        }
    }
})