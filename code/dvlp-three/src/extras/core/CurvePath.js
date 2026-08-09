Ci();
xD();
Nk.prototype = Object.assign(Object.create(jd.prototype), {
    constructor: Nk,
    add: function(d) {
        this.xa.push(d)
    },
    closePath: function() {
        var d = this.xa[0].getPoint(0)
          , e = this.xa[this.xa.length - 1].getPoint(1);
        d.equals(e) || this.xa.push(new ug(e,d))
    },
    getPoint: function(d) {
        var e = d * this.getLength()
          , k = this.MO();
        for (d = 0; d < k.length; ) {
            if (k[d] >= e)
                return e = k[d] - e,
                d = this.xa[d],
                k = d.getLength(),
                d.Fz(0 === k ? 0 : 1 - e / k);
            d++
        }
        return null
    },
    getLength: function() {
        var d = this.MO();
        return d[d.length - 1]
    },
    Z8: function() {
        this.needsUpdate = !0;
        this.oE = null;
        this.MO()
    },
    MO: function() {
        if (this.oE && this.oE.length === this.xa.length)
            return this.oE;
        for (var d = [], e = 0, k = 0, l = this.xa.length; k < l; k++)
            e += this.xa[k].getLength(),
            d.push(e);
        return this.oE = d
    },
    SO: function(d) {
        void 0 === d && (d = 40);
        for (var e = [], k = 0; k <= d; k++)
            e.push(this.getPoint(k / d));
        this.autoClose && e.push(e[0]);
        return e
    },
    il: function(d) {
        d = d || 12;
        for (var e = [], k, l = 0, m = this.xa; l < m.length; l++) {
            var n = m[l];
            n = n.il(n && n.cma ? 2 * d : n && (n.qma || n.rma) ? 1 : n && n.Fma ? d * n.points.length : d);
            for (var q = 0; q < n.length; q++) {
                var E = n[q];
                k && k.equals(E) || (e.push(E),
                k = E)
            }
        }
        this.autoClose && e.length > 1 && !e[e.length - 1].equals(e[0]) && e.push(e[0]);
        return e
    },
    copy: function(d) {
        jd.prototype.copy.call(this, d);
        this.xa = [];
        for (var e = 0, k = d.xa.length; e < k; e++)
            this.xa.push(d.xa[e].clone());
        this.autoClose = d.autoClose;
        return this
    },
    toJSON: function() {
        var d = jd.prototype.toJSON.call(this);
        d.autoClose = this.autoClose;
        d.xa = [];
        for (var e = 0, k = this.xa.length; e < k; e++)
            d.xa.push(this.xa[e].toJSON());
        return d
    },
    qb: function(d) {
        jd.prototype.qb.call(this, d);
        this.autoClose = d.autoClose;
        this.xa = [];
        for (var e = 0, k = d.xa.length; e < k; e++) {
            var l = d.xa[e];
            this.xa.push((new Xw[l.type]).qb(l))
        }
        return this
    }
})