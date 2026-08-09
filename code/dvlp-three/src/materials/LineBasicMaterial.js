Bg();
Rd();
le.prototype = Object.create(od.prototype);
le.prototype.constructor = le;
le.prototype.pma = !0;
le.prototype.copy = function(d) {
    od.prototype.copy.call(this, d);
    this.color.copy(d.color);
    this.linewidth = d.linewidth;
    this.linecap = d.linecap;
    this.linejoin = d.linejoin;
    this.morphTargets = d.morphTargets;
    return this
}