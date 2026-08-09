wR();
hk();
qi.prototype = Object.assign(Object.create(jf.prototype), {
    constructor: qi,
    oma: !0,
    copy: function(d) {
        jf.prototype.copy.call(this, d);
        this.Hl.copy(d.Hl);
        return this
    },
    qb: function(d) {
        this.intensity = d.intensity;
        this.Hl.fromArray(d.Hl);
        return this
    },
    toJSON: function(d) {
        d = jf.prototype.toJSON.call(this, d);
        d.object.Hl = this.Hl.toArray();
        return d
    }
})