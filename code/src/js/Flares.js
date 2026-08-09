oc();
Ac();
O8();
Mc();
GA = {
    from: "#include <common>",
    to: "#include <common>\nuniform vec3 data;\nvarying float vFlareNoise;\nvarying float vFlareFacing;"
};
HA = {
    from: "#include <project_vertex>",
    to: "float flareOmni = data.y;\nfloat flareBackSide = data.z;\nif (flareOmni < 0.5) {\n  vec3 flareWorldPosition = (modelMatrix * vec4(0.0, 0.0, transformed.z, 1.0)).xyz;\n  vec3 toCamera = cameraPosition - flareWorldPosition;\n  float toCameraLenSq = max(dot(toCamera, toCamera), 0.000001);\n  toCamera *= inversesqrt(toCameraLenSq);\n  vec3 forwardWorld = normalize(modelMatrix[2].xyz);\n  float frontFacing = max(dot(forwardWorld, toCamera), 0.0);\n  float backFacing = max(-dot(forwardWorld, toCamera), 0.0);\n  vFlareFacing = flareBackSide > 0.5 ? backFacing : frontFacing;\n} else {\n  vFlareFacing = 1.0;\n}\nfloat flareTimeTick = floor(iTime * 60.0);\nfloat flareHashSeed = dot(modelMatrix[3].xyz, vec3(0.0131, 0.117, 0.071)) + flareTimeTick;\nvFlareNoise = rand(vec2(flareHashSeed, flareHashSeed * 1.37));\nfloat billboardScaleX = length(modelMatrix[0].xyz);\nfloat billboardScaleY = length(modelMatrix[1].xyz);\nvec3 billboardOffsetView = vec3(transformed.x * billboardScaleX, transformed.y * billboardScaleY, 0.0);\nvec3 transformedBillboard = vec3(dot(normalMatrix[0], billboardOffsetView), dot(normalMatrix[1], billboardOffsetView), dot(normalMatrix[2], billboardOffsetView) + transformed.z);\ngl_Position = modelViewProjMatrix * vec4(transformedBillboard, 1.0);\nfloat flareDepthBias = 0.005;\ngl_Position.z -= flareDepthBias * gl_Position.w;\nvec3 mvPosition = vec3(billboardOffsetView.x, billboardOffsetView.y, transformed.z) + modelViewOffset;"
};
IA = {
    from: "uniform float opacity;",
    to: "uniform float opacity;\nuniform vec3 data;\nvarying float vFlareNoise;\nvarying float vFlareFacing;"
};
JA = {
    from: "vec4 diffuseColor = vec4( diffuse, opacity );",
    to: "vec4 diffuseColor = vec4( diffuse, opacity );\nfloat flareSideOpacity = data.y < 0.5 ? sqrt(clamp(vFlareFacing, 0.0, 1.0)) : 1.0;\nfloat flareNoiseFactor = 0.85 + vFlareNoise * 0.3;\nfloat flareOpacity = flareSideOpacity * data.x * flareNoiseFactor;\ndiffuseColor.a *= clamp(flareOpacity, 0.0, 1.0);"
};
kk = class {
    constructor(d) {
        this.ld = [];
        this.parent = d.parent;
        this.Xq = d.Xq || !1;
        this.intensity = d.intensity || 1;
        this.yv = d.yv || !1;
        this.n5 = d.n5 || 1.5;
        this.m5 = d.m5 || 1.5;
        if (d.material) {
            let k = Ka.textures.lensFlare;
            var e = this.n5 / k.image.width;
            let l = this.m5 / k.image.height;
            k.repeat.set(1 - 2 * e, 1 - 2 * l);
            k.offset.set(e, l);
            e = {};
            _.defaults(e, d.material, {
                side: Pe,
                blending: mg,
                transparent: !0,
                map: k,
                depthWrite: !1,
                polygonOffset: !0,
                polygonOffsetFactor: -200
            });
            this.material = new Id(e);
            MJ(this.material, this.intensity, this.yv, this.Xq)
        } else
            this.material = null
    }
}
;
kk.prototype.oS = function(d) {
    d !== this.intensity && (this.intensity = d);
    this.update()
}
;
kk.prototype.create = function(d) {
    d.parent = this.parent;
    d.Oqa = this.material;
    var e = new gE(d);
    MJ(e.material, this.intensity, this.yv, this.Xq);
    this.ld.push(e);
    Ra.P(Za.yg, e, () => {
        this.ld.includes(e) && this.parent.add(e)
    }
    )
}
;
kk.prototype.destroy = function() {
    for (let d = 0; d < this.ld.length; d++) {
        let e = this.ld[d];
        e.parent && e.parent.remove(e);
        this.parent && this.parent.remove(e)
    }
}
;
kk.prototype.update = function() {
    NJ(this.material, this.intensity, this.yv, this.Xq);
    if (!this.material)
        for (let d = 0, e = this.ld.length; d < e; d++) {
            let k = this.ld[d];
            NJ(k.material, this.intensity, this.yv, this.Xq);
            k.update()
        }
}