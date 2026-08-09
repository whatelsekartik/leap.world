Bg();
Rd();
Kk.prototype = Object.create(od.prototype);
Kk.prototype.constructor = Kk;
Kk.prototype.zP = !0;
Kk.prototype.copy = function(d) {
    od.prototype.copy.call(this, d);
    this.color.copy(d.color);
    this.map = d.map;
    this.alphaMap = d.alphaMap;
    this.rotation = d.rotation;
    this.sizeAttenuation = d.sizeAttenuation;
    return this
}