yD();
we();
rm.prototype = Object.assign(Object.create(Ij.prototype), {
    constructor: rm,
    Mka: function(d) {
        for (var e = [], k = 0, l = this.Qd.length; k < l; k++)
            e[k] = this.Qd[k].il(d);
        return e
    },
    pO: function(d) {
        return {
            shape: this.il(d),
            Qd: this.Mka(d)
        }
    },
    copy: function(d) {
        Ij.prototype.copy.call(this, d);
        this.Qd = [];
        for (var e = 0, k = d.Qd.length; e < k; e++)
            this.Qd.push(d.Qd[e].clone());
        return this
    },
    toJSON: function() {
        var d = Ij.prototype.toJSON.call(this);
        d.uuid = this.uuid;
        d.Qd = [];
        for (var e = 0, k = this.Qd.length; e < k; e++)
            d.Qd.push(this.Qd[e].toJSON());
        return d
    },
    qb: function(d) {
        Ij.prototype.qb.call(this, d);
        this.uuid = d.uuid;
        this.Qd = [];
        for (var e = 0, k = d.Qd.length; e < k; e++) {
            var l = d.Qd[e];
            this.Qd.push((new Ij).qb(l))
        }
        return this
    }
})