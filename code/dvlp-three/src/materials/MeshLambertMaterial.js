Bg();
Zc();
Rd();
Ch.prototype = Object.create(od.prototype);
Ch.prototype.constructor = Ch;
Ch.prototype.hG = !0;
Ch.prototype.copy = function(d) {
    od.prototype.copy.call(this, d);
    this.color.copy(d.color);
    this.map = d.map;
    this.lightMap = d.lightMap;
    this.lightMapIntensity = d.lightMapIntensity;
    this.aoMap = d.aoMap;
    this.aoMapIntensity = d.aoMapIntensity;
    this.emissive.copy(d.emissive);
    this.emissiveMap = d.emissiveMap;
    this.emissiveIntensity = d.emissiveIntensity;
    this.specularMap = d.specularMap;
    this.alphaMap = d.alphaMap;
    this.envMap = d.envMap;
    this.combine = d.combine;
    this.reflectivity = d.reflectivity;
    this.refractionRatio = d.refractionRatio;
    this.wireframe = d.wireframe;
    this.wireframeLinewidth = d.wireframeLinewidth;
    this.wireframeLinecap = d.wireframeLinecap;
    this.wireframeLinejoin = d.wireframeLinejoin;
    this.skinning = d.skinning;
    this.morphTargets = d.morphTargets;
    this.morphNormals = d.morphNormals;
    return this
}