bk();
Zc();
we();
xG = 0;
od.prototype = Object.assign({}, hg.prototype, {
    constructor: od,
    gG: !0,
    Yf: function() {},
    setValues: function(d) {
        if (void 0 !== d)
            for (var e in d) {
                var k = d[e];
                if (void 0 === k)
                    console.warn("THREE.Material: '" + e + "' parameter is undefined.");
                else if ("shading" === e)
                    console.warn("THREE." + this.type + ": .shading has been removed. Use the boolean .flatShading instead."),
                    this.flatShading = k === xN;
                else {
                    var l = this[e];
                    void 0 !== l && (l && l.isColor ? l.set(k) : l && l.isVector3 && k && k.isVector3 ? l.copy(k) : this[e] = k)
                }
            }
    },
    toJSON: function(d) {
        function e(m) {
            var n = [], q;
            for (q in m) {
                var E = m[q];
                delete E.metadata;
                n.push(E)
            }
            return n
        }
        var k = void 0 === d || "string" === typeof d;
        k && (d = {
            textures: {},
            images: {}
        });
        var l = {
            metadata: {
                version: 4.5,
                type: "Material",
                generator: "Material.toJSON"
            }
        };
        l.uuid = this.uuid;
        l.type = this.type;
        "" !== this.name && (l.name = this.name);
        this.color && this.color.isColor && (l.color = this.color.getHex());
        void 0 !== this.roughness && (l.roughness = this.roughness);
        void 0 !== this.metalness && (l.metalness = this.metalness);
        this.sheen && this.sheen.isColor && (l.sheen = this.sheen.getHex());
        this.emissive && this.emissive.isColor && (l.emissive = this.emissive.getHex());
        this.emissiveIntensity && 1 !== this.emissiveIntensity && (l.emissiveIntensity = this.emissiveIntensity);
        this.specular && this.specular.isColor && (l.specular = this.specular.getHex());
        void 0 !== this.shininess && (l.shininess = this.shininess);
        void 0 !== this.clearcoat && (l.clearcoat = this.clearcoat);
        void 0 !== this.clearcoatRoughness && (l.clearcoatRoughness = this.clearcoatRoughness);
        this.clearcoatMap && this.clearcoatMap.isTexture && (l.clearcoatMap = this.clearcoatMap.toJSON(d).uuid);
        this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (l.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(d).uuid);
        this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (l.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(d).uuid,
        l.clearcoatNormalScale = this.clearcoatNormalScale.toArray());
        this.map && this.map.isTexture && (l.map = this.map.toJSON(d).uuid);
        this.matcap && this.matcap.isTexture && (l.matcap = this.matcap.toJSON(d).uuid);
        this.alphaMap && this.alphaMap.isTexture && (l.alphaMap = this.alphaMap.toJSON(d).uuid);
        this.lightMap && this.lightMap.isTexture && (l.lightMap = this.lightMap.toJSON(d).uuid);
        this.aoMap && this.aoMap.isTexture && (l.aoMap = this.aoMap.toJSON(d).uuid,
        l.aoMapIntensity = this.aoMapIntensity);
        this.bumpMap && this.bumpMap.isTexture && (l.bumpMap = this.bumpMap.toJSON(d).uuid,
        l.bumpScale = this.bumpScale);
        this.normalMap && this.normalMap.isTexture && (l.normalMap = this.normalMap.toJSON(d).uuid,
        l.Fd = this.Fd,
        l.normalScale = this.normalScale.toArray());
        this.displacementMap && this.displacementMap.isTexture && (l.displacementMap = this.displacementMap.toJSON(d).uuid,
        l.displacementScale = this.displacementScale,
        l.displacementBias = this.displacementBias);
        this.roughnessMap && this.roughnessMap.isTexture && (l.roughnessMap = this.roughnessMap.toJSON(d).uuid);
        this.metalnessMap && this.metalnessMap.isTexture && (l.metalnessMap = this.metalnessMap.toJSON(d).uuid);
        this.emissiveMap && this.emissiveMap.isTexture && (l.emissiveMap = this.emissiveMap.toJSON(d).uuid);
        this.specularMap && this.specularMap.isTexture && (l.specularMap = this.specularMap.toJSON(d).uuid);
        this.envMap && this.envMap.isTexture && (l.envMap = this.envMap.toJSON(d).uuid,
        l.reflectivity = this.reflectivity,
        l.refractionRatio = this.refractionRatio,
        void 0 !== this.combine && (l.combine = this.combine),
        void 0 !== this.envMapIntensity) && (l.envMapIntensity = this.envMapIntensity);
        this.gradientMap && this.gradientMap.isTexture && (l.gradientMap = this.gradientMap.toJSON(d).uuid);
        void 0 !== this.size && (l.size = this.size);
        void 0 !== this.sizeAttenuation && (l.sizeAttenuation = this.sizeAttenuation);
        this.blending !== uj && (l.blending = this.blending);
        !0 === this.flatShading && (l.flatShading = this.flatShading);
        this.side !== Pe && (l.side = this.side);
        this.vertexColors && (l.vertexColors = !0);
        this.opacity < 1 && (l.opacity = this.opacity);
        !0 === this.transparent && (l.transparent = this.transparent);
        l.depthFunc = this.depthFunc;
        l.depthTest = this.depthTest;
        l.depthWrite = this.depthWrite;
        l.stencilWrite = this.stencilWrite;
        l.stencilWriteMask = this.stencilWriteMask;
        l.stencilFunc = this.stencilFunc;
        l.stencilRef = this.stencilRef;
        l.stencilFuncMask = this.stencilFuncMask;
        l.stencilFail = this.stencilFail;
        l.stencilZFail = this.stencilZFail;
        l.stencilZPass = this.stencilZPass;
        this.rotation && 0 !== this.rotation && (l.rotation = this.rotation);
        !0 === this.polygonOffset && (l.polygonOffset = !0);
        0 !== this.polygonOffsetFactor && (l.polygonOffsetFactor = this.polygonOffsetFactor);
        0 !== this.polygonOffsetUnits && (l.polygonOffsetUnits = this.polygonOffsetUnits);
        this.linewidth && 1 !== this.linewidth && (l.linewidth = this.linewidth);
        void 0 !== this.dashSize && (l.dashSize = this.dashSize);
        void 0 !== this.gapSize && (l.gapSize = this.gapSize);
        void 0 !== this.scale && (l.scale = this.scale);
        !0 === this.dl && (l.dl = !0);
        this.alphaTest > 0 && (l.alphaTest = this.alphaTest);
        !0 === this.premultipliedAlpha && (l.premultipliedAlpha = this.premultipliedAlpha);
        !0 === this.wireframe && (l.wireframe = this.wireframe);
        this.wireframeLinewidth > 1 && (l.wireframeLinewidth = this.wireframeLinewidth);
        "round" !== this.wireframeLinecap && (l.wireframeLinecap = this.wireframeLinecap);
        "round" !== this.wireframeLinejoin && (l.wireframeLinejoin = this.wireframeLinejoin);
        !0 === this.morphTargets && (l.morphTargets = !0);
        !0 === this.morphNormals && (l.morphNormals = !0);
        !0 === this.skinning && (l.skinning = !0);
        !1 === this.visible && (l.visible = !1);
        !1 === this.sd && (l.sd = !1);
        "{}" !== JSON.stringify(this.userData) && (l.userData = this.userData);
        k && (k = e(d.textures),
        d = e(d.images),
        k.length > 0 && (l.textures = k),
        d.length > 0) && (l.images = d);
        return l
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    copy: function(d) {
        this.name = d.name;
        this.fog = d.fog;
        this.blending = d.blending;
        this.side = d.side;
        this.flatShading = d.flatShading;
        this.vertexColors = d.vertexColors;
        this.opacity = d.opacity;
        this.transparent = d.transparent;
        this.blendSrc = d.blendSrc;
        this.blendDst = d.blendDst;
        this.blendEquation = d.blendEquation;
        this.jE = d.jE;
        this.iE = d.iE;
        this.Ug = d.Ug;
        this.depthFunc = d.depthFunc;
        this.depthTest = d.depthTest;
        this.depthWrite = d.depthWrite;
        this.stencilWriteMask = d.stencilWriteMask;
        this.stencilFunc = d.stencilFunc;
        this.stencilRef = d.stencilRef;
        this.stencilFuncMask = d.stencilFuncMask;
        this.stencilFail = d.stencilFail;
        this.stencilZFail = d.stencilZFail;
        this.stencilZPass = d.stencilZPass;
        this.stencilWrite = d.stencilWrite;
        var e = d.$k
          , k = null;
        if (null !== e) {
            var l = e.length;
            k = Array(l);
            for (var m = 0; m !== l; ++m)
                k[m] = e[m].clone()
        }
        this.$k = k;
        this.Uy = d.Uy;
        this.fu = d.fu;
        this.kw = d.kw;
        this.colorWrite = d.colorWrite;
        this.precision = d.precision;
        this.polygonOffset = d.polygonOffset;
        this.polygonOffsetFactor = d.polygonOffsetFactor;
        this.polygonOffsetUnits = d.polygonOffsetUnits;
        this.dl = d.dl;
        this.alphaTest = d.alphaTest;
        this.premultipliedAlpha = d.premultipliedAlpha;
        this.visible = d.visible;
        this.sd = d.sd;
        this.needsRefresh = !0;
        this.userData = JSON.parse(JSON.stringify(d.userData));
        return this
    },
    dispose: function() {
        this.dispatchEvent({
            type: "dispose"
        })
    }
});
Object.defineProperty(od.prototype, "needsUpdate", {
    set: function(d) {
        !0 === d && (this.cacheKey = (this.id << 8) + this.version,
        this.version++,
        this.needsRefresh = !0,
        this.version > 255) && (this.version = 0)
    }
})