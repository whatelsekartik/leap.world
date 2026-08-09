Bi();
dg();
wd();
Hd();
Rd();
lJ.prototype = Object.assign(Object.create(rf.prototype), {
    constructor: lJ,
    copy: function(d) {
        rf.prototype.copy.call(this, d);
        this.geometry.copy(d.geometry);
        this.material.copy(d.material);
        return this
    },
    clone: function() {
        return (new this.constructor).copy(this)
    }
})