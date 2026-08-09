kp();
$i();
Yz.prototype = Object.assign(Object.create(ih.prototype), {
    constructor: Yz,
    Vu: function(d, e, k, l) {
        var m = this.Op
          , n = this.Pp
          , q = this.Oe;
        d *= q;
        e = (k - e) / (l - e);
        for (k = d + q; d !== k; d += 4)
            Xc.IS(m, 0, n, d - q, n, d, e);
        return m
    }
})