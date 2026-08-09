Rd();
Gd();
Oc();
Gh();
Qf();
Se();
Hh();
eg();
cR();
wu.prototype = Object.assign(Object.create(re.prototype), {
    constructor: wu,
    load: function(d, e, k, l) {
        var m = this
          , n = new Qg(m.manager);
        n.Bg(m.path);
        n.load(d, function(q) {
            try {
                e(m.parse(JSON.parse(q)))
            } catch (E) {
                l ? l(E) : console.error(E),
                m.manager.cj(d)
            }
        }, k, l)
    },
    parse: function(d) {
        function e(E) {
            void 0 === k[E] && console.warn("THREE.MaterialLoader: Undefined texture", E);
            return k[E]
        }
        var k = this.textures
          , l = new bR[d.type];
        void 0 !== d.uuid && (l.uuid = d.uuid);
        void 0 !== d.name && (l.name = d.name);
        void 0 !== d.color && l.color.setHex(d.color);
        void 0 !== d.roughness && (l.roughness = d.roughness);
        void 0 !== d.metalness && (l.metalness = d.metalness);
        void 0 !== d.sheen && (l.sheen = (new tc).setHex(d.sheen));
        void 0 !== d.emissive && l.emissive.setHex(d.emissive);
        void 0 !== d.specular && l.specular.setHex(d.specular);
        void 0 !== d.shininess && (l.shininess = d.shininess);
        void 0 !== d.clearcoat && (l.clearcoat = d.clearcoat);
        void 0 !== d.clearcoatRoughness && (l.clearcoatRoughness = d.clearcoatRoughness);
        void 0 !== d.fog && (l.fog = d.fog);
        void 0 !== d.flatShading && (l.flatShading = d.flatShading);
        void 0 !== d.blending && (l.blending = d.blending);
        void 0 !== d.combine && (l.combine = d.combine);
        void 0 !== d.side && (l.side = d.side);
        void 0 !== d.opacity && (l.opacity = d.opacity);
        void 0 !== d.transparent && (l.transparent = d.transparent);
        void 0 !== d.alphaTest && (l.alphaTest = d.alphaTest);
        void 0 !== d.depthTest && (l.depthTest = d.depthTest);
        void 0 !== d.depthWrite && (l.depthWrite = d.depthWrite);
        void 0 !== d.colorWrite && (l.colorWrite = d.colorWrite);
        void 0 !== d.stencilWrite && (l.stencilWrite = d.stencilWrite);
        void 0 !== d.stencilWriteMask && (l.stencilWriteMask = d.stencilWriteMask);
        void 0 !== d.stencilFunc && (l.stencilFunc = d.stencilFunc);
        void 0 !== d.stencilRef && (l.stencilRef = d.stencilRef);
        void 0 !== d.stencilFuncMask && (l.stencilFuncMask = d.stencilFuncMask);
        void 0 !== d.stencilFail && (l.stencilFail = d.stencilFail);
        void 0 !== d.stencilZFail && (l.stencilZFail = d.stencilZFail);
        void 0 !== d.stencilZPass && (l.stencilZPass = d.stencilZPass);
        void 0 !== d.wireframe && (l.wireframe = d.wireframe);
        void 0 !== d.wireframeLinewidth && (l.wireframeLinewidth = d.wireframeLinewidth);
        void 0 !== d.wireframeLinecap && (l.wireframeLinecap = d.wireframeLinecap);
        void 0 !== d.wireframeLinejoin && (l.wireframeLinejoin = d.wireframeLinejoin);
        void 0 !== d.rotation && (l.rotation = d.rotation);
        1 !== d.linewidth && (l.linewidth = d.linewidth);
        void 0 !== d.dashSize && (l.dashSize = d.dashSize);
        void 0 !== d.gapSize && (l.gapSize = d.gapSize);
        void 0 !== d.scale && (l.scale = d.scale);
        void 0 !== d.polygonOffset && (l.polygonOffset = d.polygonOffset);
        void 0 !== d.polygonOffsetFactor && (l.polygonOffsetFactor = d.polygonOffsetFactor);
        void 0 !== d.polygonOffsetUnits && (l.polygonOffsetUnits = d.polygonOffsetUnits);
        void 0 !== d.skinning && (l.skinning = d.skinning);
        void 0 !== d.morphTargets && (l.morphTargets = d.morphTargets);
        void 0 !== d.morphNormals && (l.morphNormals = d.morphNormals);
        void 0 !== d.dl && (l.dl = d.dl);
        void 0 !== d.vertexTangents && (l.vertexTangents = d.vertexTangents);
        void 0 !== d.visible && (l.visible = d.visible);
        void 0 !== d.sd && (l.sd = d.sd);
        void 0 !== d.userData && (l.userData = d.userData);
        void 0 !== d.vertexColors && ("number" === typeof d.vertexColors ? l.vertexColors = d.vertexColors > 0 : l.vertexColors = d.vertexColors);
        if (void 0 !== d.uniforms)
            for (var m in d.uniforms) {
                var n = d.uniforms[m];
                l.uniforms[m] = {};
                switch (n.type) {
                case "t":
                    l.uniforms[m].value = e(n.value);
                    break;
                case "c":
                    l.uniforms[m].value = (new tc).setHex(n.value);
                    break;
                case "v2":
                    l.uniforms[m].value = (new Cb).fromArray(n.value);
                    break;
                case "v3":
                    l.uniforms[m].value = (new pa).fromArray(n.value);
                    break;
                case "v4":
                    l.uniforms[m].value = (new Le).fromArray(n.value);
                    break;
                case "m3":
                    l.uniforms[m].value = (new Oe).fromArray(n.value);
                case "m4":
                    l.uniforms[m].value = (new fc).fromArray(n.value);
                    break;
                default:
                    l.uniforms[m].value = n.value
                }
            }
        void 0 !== d.defines && (l.defines = d.defines);
        void 0 !== d.vertexShader && (l.vertexShader = d.vertexShader);
        void 0 !== d.fragmentShader && (l.fragmentShader = d.fragmentShader);
        if (void 0 !== d.extensions)
            for (var q in d.extensions)
                l.extensions[q] = d.extensions[q];
        void 0 !== d.shading && (l.flatShading = 1 === d.shading);
        void 0 !== d.size && (l.size = d.size);
        void 0 !== d.sizeAttenuation && (l.sizeAttenuation = d.sizeAttenuation);
        void 0 !== d.map && (l.map = e(d.map));
        void 0 !== d.matcap && (l.matcap = e(d.matcap));
        void 0 !== d.alphaMap && (l.alphaMap = e(d.alphaMap));
        void 0 !== d.bumpMap && (l.bumpMap = e(d.bumpMap));
        void 0 !== d.bumpScale && (l.bumpScale = d.bumpScale);
        void 0 !== d.normalMap && (l.normalMap = e(d.normalMap));
        void 0 !== d.Fd && (l.Fd = d.Fd);
        void 0 !== d.normalScale && (m = d.normalScale,
        !1 === Array.isArray(m) && (m = [m, m]),
        l.normalScale = (new Cb).fromArray(m));
        void 0 !== d.displacementMap && (l.displacementMap = e(d.displacementMap));
        void 0 !== d.displacementScale && (l.displacementScale = d.displacementScale);
        void 0 !== d.displacementBias && (l.displacementBias = d.displacementBias);
        void 0 !== d.roughnessMap && (l.roughnessMap = e(d.roughnessMap));
        void 0 !== d.metalnessMap && (l.metalnessMap = e(d.metalnessMap));
        void 0 !== d.emissiveMap && (l.emissiveMap = e(d.emissiveMap));
        void 0 !== d.emissiveIntensity && (l.emissiveIntensity = d.emissiveIntensity);
        void 0 !== d.specularMap && (l.specularMap = e(d.specularMap));
        void 0 !== d.envMap && (l.envMap = e(d.envMap));
        void 0 !== d.envMapIntensity && (l.envMapIntensity = d.envMapIntensity);
        void 0 !== d.reflectivity && (l.reflectivity = d.reflectivity);
        void 0 !== d.refractionRatio && (l.refractionRatio = d.refractionRatio);
        void 0 !== d.lightMap && (l.lightMap = e(d.lightMap));
        void 0 !== d.lightMapIntensity && (l.lightMapIntensity = d.lightMapIntensity);
        void 0 !== d.aoMap && (l.aoMap = e(d.aoMap));
        void 0 !== d.aoMapIntensity && (l.aoMapIntensity = d.aoMapIntensity);
        void 0 !== d.gradientMap && (l.gradientMap = e(d.gradientMap));
        void 0 !== d.clearcoatMap && (l.clearcoatMap = e(d.clearcoatMap));
        void 0 !== d.clearcoatRoughnessMap && (l.clearcoatRoughnessMap = e(d.clearcoatRoughnessMap));
        void 0 !== d.clearcoatNormalMap && (l.clearcoatNormalMap = e(d.clearcoatNormalMap));
        void 0 !== d.clearcoatNormalScale && (l.clearcoatNormalScale = (new Cb).fromArray(d.clearcoatNormalScale));
        return l
    },
    P7: function(d) {
        this.textures = d;
        return this
    }
})