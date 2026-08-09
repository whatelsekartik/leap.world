Bg();
Oc();
dm.prototype = Object.create(od.prototype);
dm.prototype.constructor = dm;
dm.prototype.x3 = !0;
dm.prototype.copy = function(d) {
    od.prototype.copy.call(this, d);
    this.referencePosition.copy(d.referencePosition);
    this.nearDistance = d.nearDistance;
    this.farDistance = d.farDistance;
    this.skinning = d.skinning;
    this.morphTargets = d.morphTargets;
    this.map = d.map;
    this.alphaMap = d.alphaMap;
    this.displacementMap = d.displacementMap;
    this.displacementScale = d.displacementScale;
    this.displacementBias = d.displacementBias;
    return this
}