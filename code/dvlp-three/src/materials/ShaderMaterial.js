Bg();
dp();
Z3();
$3();
Ce.prototype = Object.create(od.prototype);
Ce.prototype.constructor = Ce;
Ce.prototype.ml = !0;
Ce.prototype.copy = function(d) {
    od.prototype.copy.call(this, d);
    this.fragmentShader = d.fragmentShader;
    this.vertexShader = d.vertexShader;
    this.uniforms = bq(d.uniforms);
    var e = d.W8
      , k = [];
    for (let l = 0; l < e.length; l++)
        k.push(e[l].clone());
    this.W8 = k;
    this.defines = Object.assign({}, d.defines);
    this.wireframe = d.wireframe;
    this.wireframeLinewidth = d.wireframeLinewidth;
    this.lights = d.lights;
    this.gu = d.gu;
    this.skinning = d.skinning;
    this.morphTargets = d.morphTargets;
    this.morphNormals = d.morphNormals;
    this.extensions = Object.assign({}, d.extensions);
    return this
}
;
Ce.prototype.toJSON = function(d) {
    var e = od.prototype.toJSON.call(this, d);
    e.uniforms = {};
    for (var k in this.uniforms) {
        var l = this.uniforms[k].value;
        e.uniforms[k] = l && l.isTexture ? {
            type: "t",
            value: l.toJSON(d).uuid
        } : l && l.isColor ? {
            type: "c",
            value: l.getHex()
        } : l && l.isVector2 ? {
            type: "v2",
            value: l.toArray()
        } : l && l.isVector3 ? {
            type: "v3",
            value: l.toArray()
        } : l && l.$z ? {
            type: "v4",
            value: l.toArray()
        } : l && l.isMatrix3 ? {
            type: "m3",
            value: l.toArray()
        } : l && l.uP ? {
            type: "m4",
            value: l.toArray()
        } : {
            value: l
        }
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines);
    e.vertexShader = this.vertexShader;
    e.fragmentShader = this.fragmentShader;
    d = {};
    for (var m in this.extensions)
        !0 === this.extensions[m] && (d[m] = !0);
    Object.keys(d).length > 0 && (e.extensions = d);
    return e
}