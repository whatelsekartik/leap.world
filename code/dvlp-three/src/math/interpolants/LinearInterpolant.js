kp();
su.prototype = Object.assign(Object.create(ih.prototype), {
    constructor: su,
    Vu: function(d, e, k, l) {
        var m = this.Op
          , n = this.Pp
          , q = this.Oe;
        d *= q;
        var E = d - q;
        e = (k - e) / (l - e);
        k = 1 - e;
        for (l = 0; l !== q; ++l)
            m[l] = n[E + l] * k + n[d + l] * e;
        return m
    }
})