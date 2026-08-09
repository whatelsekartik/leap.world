Bg();
Zc();
Rd();
Id.prototype = Object.create(od.prototype);
Id.prototype.constructor = Id;
Id.prototype.vP = !0;
Id.prototype.copy = function(d) {
    od.prototype.copy.call(this, d);
    this.color.copy(d.color);
    this.map = d.map;
    this.lightMap = d.lightMap;
    this.lightMapIntensity = d.lightMapIntensity;
    this.aoMap = d.aoMap;
    this.aoMapIntensity = d.aoMapIntensity;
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
    return this
}