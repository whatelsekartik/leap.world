Hd();
Nq.prototype = Object.assign(Object.create(qc.prototype), {
    constructor: Nq,
    Uz: !0,
    copy: function(d) {
        qc.prototype.copy.call(this, d);
        this.dn = d.dn;
        return this
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    toJSON: function() {
        var d = qc.prototype.toJSON.call(this);
        d.dn = this.dn;
        d.Uz = !0;
        return d
    }
})