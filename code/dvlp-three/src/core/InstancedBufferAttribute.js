wd();
um.prototype = Object.assign(Object.create(mc.prototype), {
    constructor: um,
    tP: !0,
    copy: function(d) {
        mc.prototype.copy.call(this, d);
        this.ov = d.ov;
        return this
    },
    toJSON: function() {
        var d = mc.prototype.toJSON.call(this);
        d.ov = this.ov;
        d.tP = !0;
        return d
    }
})