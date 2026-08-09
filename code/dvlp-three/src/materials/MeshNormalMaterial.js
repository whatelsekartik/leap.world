Zc();
Bg();
Gd();
qm.prototype = Object.create(od.prototype);
qm.prototype.constructor = qm;
qm.prototype.vma = !0;
qm.prototype.copy = function(d) {
    od.prototype.copy.call(this, d);
    this.bumpMap = d.bumpMap;
    this.bumpScale = d.bumpScale;
    this.normalMap = d.normalMap;
    this.Fd = d.Fd;
    this.normalScale.copy(d.normalScale);
    this.displacementMap = d.displacementMap;
    this.displacementScale = d.displacementScale;
    this.displacementBias = d.displacementBias;
    this.wireframe = d.wireframe;
    this.wireframeLinewidth = d.wireframeLinewidth;
    this.skinning = d.skinning;
    this.morphTargets = d.morphTargets;
    this.morphNormals = d.morphNormals;
    return this
}