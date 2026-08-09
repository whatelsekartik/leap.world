Zc();
Bg();
Gd();
Rd();
qo.prototype = Object.create(od.prototype);
qo.prototype.constructor = qo;
qo.prototype.uma = !0;
qo.prototype.copy = function(d) {
    od.prototype.copy.call(this, d);
    this.defines = {
        MATCAP: ""
    };
    this.color.copy(d.color);
    this.matcap = d.matcap;
    this.map = d.map;
    this.bumpMap = d.bumpMap;
    this.bumpScale = d.bumpScale;
    this.normalMap = d.normalMap;
    this.Fd = d.Fd;
    this.normalScale.copy(d.normalScale);
    this.displacementMap = d.displacementMap;
    this.displacementScale = d.displacementScale;
    this.displacementBias = d.displacementBias;
    this.alphaMap = d.alphaMap;
    this.skinning = d.skinning;
    this.morphTargets = d.morphTargets;
    this.morphNormals = d.morphNormals;
    return this
}