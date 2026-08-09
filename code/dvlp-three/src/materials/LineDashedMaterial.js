dg();
ro.prototype = Object.create(le.prototype);
ro.prototype.constructor = ro;
ro.prototype.sma = !0;
ro.prototype.copy = function(d) {
    le.prototype.copy.call(this, d);
    this.scale = d.scale;
    this.dashSize = d.dashSize;
    this.gapSize = d.gapSize;
    return this
}