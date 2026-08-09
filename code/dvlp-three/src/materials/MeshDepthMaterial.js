Bg();
Zc();
zj.prototype = Object.create(od.prototype);
zj.prototype.constructor = zj;
zj.prototype.Wz = !0;
zj.prototype.copy = function(d) {
    od.prototype.copy.call(this, d);
    this.depthPacking = d.depthPacking;
    this.skinning = d.skinning;
    this.morphTargets = d.morphTargets;
    this.map = d.map;
    this.alphaMap = d.alphaMap;
    this.displacementMap = d.displacementMap;
    this.displacementScale = d.displacementScale;
    this.displacementBias = d.displacementBias;
    this.wireframe = d.wireframe;
    this.wireframeLinewidth = d.wireframeLinewidth;
    return this
}