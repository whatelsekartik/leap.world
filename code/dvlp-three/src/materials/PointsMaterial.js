Bg();
Rd();
Fj.prototype = Object.create(od.prototype);
Fj.prototype.constructor = Fj;
Fj.prototype.Bma = !0;
Fj.prototype.copy = function(d) {
    od.prototype.copy.call(this, d);
    this.color.copy(d.color);
    this.map = d.map;
    this.alphaMap = d.alphaMap;
    this.size = d.size;
    this.sizeAttenuation = d.sizeAttenuation;
    this.morphTargets = d.morphTargets;
    return this
}