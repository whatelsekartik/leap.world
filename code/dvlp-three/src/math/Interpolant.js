Object.assign(ih.prototype, {
    evaluate: function(d) {
        var e = this.Dv
          , k = this.vt
          , l = e[k]
          , m = e[k - 1];
        a: {
            b: {
                c: {
                    d: if (!(d < l)) {
                        for (var n = k + 2; ; ) {
                            if (void 0 === l) {
                                if (d < m)
                                    break d;
                                this.vt = k = e.length;
                                return this.nM(k - 1, d, m)
                            }
                            if (k === n)
                                break;
                            m = l;
                            l = e[++k];
                            if (d < l)
                                break b
                        }
                        l = e.length;
                        break c
                    }
                    if (d >= m)
                        break a;
                    n = e[1];
                    d < n && (k = 2,
                    m = n);
                    for (n = k - 2; ; ) {
                        if (void 0 === m)
                            return this.vt = 0,
                            this.EM(0, d, l);
                        if (k === n)
                            break;
                        l = m;
                        m = e[--k - 1];
                        if (d >= m)
                            break b
                    }
                    l = k;
                    k = 0
                }
                for (; k < l; )
                    m = k + l >>> 1,
                    d < e[m] ? l = m : k = m + 1;
                l = e[k];
                m = e[k - 1];
                if (void 0 === m)
                    return this.vt = 0,
                    this.EM(0, d, l);
                if (void 0 === l)
                    return this.vt = k = e.length,
                    this.nM(k - 1, m, d)
            }
            this.vt = k;
            this.e3(k, m, l)
        }
        return this.Vu(k, m, d, l)
    },
    da: null,
    HU: {},
    b2: function() {
        return this.da || this.HU
    },
    lu: function(d) {
        var e = this.Op
          , k = this.Pp
          , l = this.Oe;
        d *= l;
        for (var m = 0; m !== l; ++m)
            e[m] = k[d + m];
        return e
    },
    Vu: function() {
        throw Error("call to abstract method")
    },
    e3: function() {}
});
Object.assign(ih.prototype, {
    EM: ih.prototype.lu,
    nM: ih.prototype.lu
})