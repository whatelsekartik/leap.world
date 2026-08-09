Zc();
Bg();
Gd();
Rd();
hh.prototype = Object.create(od.prototype);
hh.prototype.constructor = hh;
hh.prototype.kl = !0;
hh.prototype.copy = function(d) {
    od.prototype.copy.call(this, d);
    this.defines = {
        STANDARD: ""
    };
    this.color.copy(d.color);
    this.roughness = d.roughness;
    this.metalness = d.metalness;
    this.map = d.map;
    this.lightMap = d.lightMap;
    this.lightMapIntensity = d.lightMapIntensity;
    this.aoMap = d.aoMap;
    this.aoMapIntensity = d.aoMapIntensity;
    this.emissive.copy(d.emissive);
    this.emissiveMap = d.emissiveMap;
    this.emissiveIntensity = d.emissiveIntensity;
    this.bumpMap = d.bumpMap;
    this.bumpScale = d.bumpScale;
    this.normalMap = d.normalMap;
    this.Fd = d.Fd;
    this.normalScale.copy(d.normalScale);
    this.displacementMap = d.displacementMap;
    this.displacementScale = d.displacementScale;
    this.displacementBias = d.displacementBias;
    this.roughnessMap = d.roughnessMap;
    this.metalnessMap = d.metalnessMap;
    this.alphaMap = d.alphaMap;
    this.envMap = d.envMap;
    this.envMapIntensity = d.envMapIntensity;
    this.refractionRatio = d.refractionRatio;
    this.wireframe = d.wireframe;
    this.wireframeLinewidth = d.wireframeLinewidth;
    this.wireframeLinecap = d.wireframeLinecap;
    this.wireframeLinejoin = d.wireframeLinejoin;
    this.skinning = d.skinning;
    this.morphTargets = d.morphTargets;
    this.morphNormals = d.morphNormals;
    this.vertexTangents = d.vertexTangents;
    return this
}