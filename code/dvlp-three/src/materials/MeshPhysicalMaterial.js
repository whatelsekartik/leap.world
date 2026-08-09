Gd();
qD();
Rd();
oo.prototype = Object.create(hh.prototype);
oo.prototype.constructor = oo;
oo.prototype.wma = !0;
oo.prototype.copy = function(d) {
    hh.prototype.copy.call(this, d);
    this.defines = {
        STANDARD: "",
        PHYSICAL: ""
    };
    this.clearcoat = d.clearcoat;
    this.clearcoatMap = d.clearcoatMap;
    this.clearcoatRoughness = d.clearcoatRoughness;
    this.clearcoatRoughnessMap = d.clearcoatRoughnessMap;
    this.clearcoatNormalMap = d.clearcoatNormalMap;
    this.clearcoatNormalScale.copy(d.clearcoatNormalScale);
    this.reflectivity = d.reflectivity;
    d.sheen ? this.sheen = (this.sheen || new tc).copy(d.sheen) : this.sheen = null;
    this.transparency = d.transparency;
    return this
}