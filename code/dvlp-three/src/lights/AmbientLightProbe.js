Rd();
$w();
dJ.prototype = Object.assign(Object.create(qi.prototype), {
    constructor: dJ,
    FDa: !0,
    copy: function(d) {
        qi.prototype.copy.call(this, d);
        return this
    },
    toJSON: function(d) {
        return qi.prototype.toJSON.call(this, d)
    }
})