Zc();
lp();
dx();
tD();
uD();
vD();
Ow();
nD();
hj();
jD();
Bi();
Eg();
mD();
dD();
SQ();
nl();
Gd();
Oc();
Se();
yi();
Rd();
kp();
we();
je();
wd();
Hd();
ZC();
$C();
Hh();
eg();
jR();
ax();
DD();
BD();
CD();
Bg();
dg();
fj();
$Q();
aR();
qD();
kD();
UQ();
Zw();
ol();
y8();
XD = function() {
    function d(Ma) {
        re.call(this, Ma);
        this.LE = this.Xe = null
    }
    function e() {
        var Ma = {};
        return {
            get: function(La) {
                return Ma[La]
            },
            add: function(La, ta) {
                Ma[La] = ta
            },
            remove: function(La) {
                delete Ma[La]
            },
            HH: function() {
                Ma = {}
            }
        }
    }
    function k(Ma) {
        if (!Ma)
            throw Error("THREE.GLTFLoader: Attempting to load .dds texture without importing DDSLoader");
        this.name = xa.gt;
        this.LE = Ma
    }
    function l(Ma) {
        this.name = xa.nq;
        this.jna = (Ma.extensions && Ma.extensions[xa.nq] || {}).lights || []
    }
    function m() {
        this.name = xa.jC
    }
    function n() {
        this.name = xa.iC
    }
    function q(Ma) {
        this.name = xa.hC;
        this.body = this.content = null;
        var La = new DataView(Ma,0,Ba);
        this.$i = {
            Sna: sl.PE(new Uint8Array(Ma.slice(0, 4))),
            version: La.getUint32(4, !0),
            length: La.getUint32(8, !0)
        };
        if (this.$i.Sna !== va)
            throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
        if (this.$i.version < 2)
            throw Error("THREE.GLTFLoader: Legacy binary file detected.");
        La = new DataView(Ma,Ba);
        for (var ta = 0; ta < La.byteLength; ) {
            var Ea = La.getUint32(ta, !0);
            ta += 4;
            if (Ea) {
                var Ya = La.getUint32(ta, !0);
                ta += 4;
                Ya === Ja.JSON ? (Ya = new Uint8Array(Ma,Ba + ta,Ea),
                Ya = new WD.Inflate(Ya).decompress(),
                this.content = sl.PE(Ya)) : Ya === Ja.O9 && (Ya = Ba + ta,
                this.body = Ma.slice(Ya, Ya + Ea))
            } else
                console.log("DUPA: empty chunk"),
                ta += 4;
            ta += Ea
        }
        if (null === this.content)
            throw Error("THREE.GLTFLoader: JSON content not found.")
    }
    function E(Ma, La) {
        if (!La)
            throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
        this.name = xa.Qw;
        this.json = Ma;
        this.Xe = La;
        this.Xe.preload()
    }
    function F() {
        this.name = xa.Sw
    }
    function H(Ma) {
        hh.call(this);
        this.gma = !0;
        var La = {
            specular: {
                value: (new tc).setHex(16777215)
            },
            ep: {
                value: 1
            },
            specularMap: {
                value: null
            },
            fp: {
                value: null
            }
        };
        this.Yf = function(ta) {
            for (var Ea in La)
                ta.uniforms[Ea] = La[Ea];
            ta.fragmentShader = ta.fragmentShader.replace("uniform float roughness;", "uniform vec3 specular;");
            ta.fragmentShader = ta.fragmentShader.replace("uniform float metalness;", "uniform float glossiness;");
            ta.fragmentShader = ta.fragmentShader.replace("#include <roughnessmap_pars_fragment>", "#ifdef USE_SPECULARMAP\n\tuniform sampler2D specularMap;\n#endif");
            ta.fragmentShader = ta.fragmentShader.replace("#include <metalnessmap_pars_fragment>", "#ifdef USE_GLOSSINESSMAP\n\tuniform sampler2D glossinessMap;\n#endif");
            ta.fragmentShader = ta.fragmentShader.replace("#include <roughnessmap_fragment>", "vec3 specularFactor = specular;\n#ifdef USE_SPECULARMAP\n\tvec4 texelSpecular = texture2D( specularMap, vUv );\n\ttexelSpecular = sRGBToLinear( texelSpecular );\n\t// reads channel RGB, compatible with a glTF Specular-Glossiness (RGBA) texture\n\tspecularFactor *= texelSpecular.rgb;\n#endif");
            ta.fragmentShader = ta.fragmentShader.replace("#include <metalnessmap_fragment>", "float glossinessFactor = glossiness;\n#ifdef USE_GLOSSINESSMAP\n\tvec4 texelGlossiness = texture2D( glossinessMap, vUv );\n\t// reads channel A, compatible with a glTF Specular-Glossiness (RGBA) texture\n\tglossinessFactor *= texelGlossiness.a;\n#endif");
            ta.fragmentShader = ta.fragmentShader.replace("#include <lights_physical_fragment>", "PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nvec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( 1.0 - glossinessFactor, 0.0525 );// 0.0525 corresponds to the base mip of a 256 cubemap.\nmaterial.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\nmaterial.specularColor = specularFactor.rgb;")
        }
        ;
        Object.defineProperties(this, {
            specular: {
                get: function() {
                    return La.specular.value
                },
                set: function(ta) {
                    La.specular.value = ta
                }
            },
            specularMap: {
                get: function() {
                    return La.specularMap.value
                },
                set: function(ta) {
                    La.specularMap.value = ta
                }
            },
            ep: {
                get: function() {
                    return La.ep.value
                },
                set: function(ta) {
                    La.ep.value = ta
                }
            },
            fp: {
                get: function() {
                    return La.fp.value
                },
                set: function(ta) {
                    (La.fp.value = ta) ? (this.defines.bba = "",
                    this.defines.cba = "") : (delete this.defines.cba,
                    delete this.defines.bba)
                }
            }
        });
        delete this.metalness;
        delete this.roughness;
        delete this.metalnessMap;
        delete this.roughnessMap;
        this.setValues(Ma)
    }
    function M() {
        return {
            name: xa.Rw,
            LHa: "color map lightMap lightMapIntensity aoMap aoMapIntensity emissive emissiveIntensity emissiveMap bumpMap bumpScale normalMap normalMapType displacementMap displacementScale displacementBias specularMap specular glossinessMap glossiness alphaMap envMap envMapIntensity refractionRatio".split(" "),
            Bz: function() {
                throw Error("Do not use StandardSG material")
            },
            nz: function(Ma, La, ta) {
                var Ea = La.extensions[this.name];
                Ma.color = new tc(1,1,1);
                Ma.opacity = 1;
                La = [];
                if (Array.isArray(Ea.Cia)) {
                    var Ya = Ea.Cia;
                    Ma.color.fromArray(Ya);
                    Ma.opacity = Ya[3]
                }
                void 0 !== Ea.Dia && "undefined" !== typeof document && La.push(ta.Wh(Ma, "map", Ea.Dia));
                Ma.emissive = new tc(0,0,0);
                Ma.ep = void 0 !== Ea.ala ? Ea.ala : 1;
                Ma.specular = new tc(1,1,1);
                Array.isArray(Ea.sva) && Ma.specular.fromArray(Ea.sva);
                void 0 !== Ea.tva && (Ea = Ea.tva,
                "undefined" !== typeof document && La.push(ta.Wh(Ma, "glossinessMap", Ea)),
                "undefined" !== typeof document) && La.push(ta.Wh(Ma, "specularMap", Ea));
                return Promise.all(La)
            },
            createMaterial: function(Ma) {
                var La = new H(Ma);
                La.fog = !0;
                La.color = Ma.color;
                La.map = void 0 === Ma.map ? null : Ma.map;
                La.lightMap = null;
                La.lightMapIntensity = 1;
                La.aoMap = void 0 === Ma.aoMap ? null : Ma.aoMap;
                La.aoMapIntensity = 1;
                La.emissive = Ma.emissive;
                La.emissiveIntensity = 1;
                La.emissiveMap = void 0 === Ma.emissiveMap ? null : Ma.emissiveMap;
                La.bumpMap = void 0 === Ma.bumpMap ? null : Ma.bumpMap;
                La.bumpScale = 1;
                La.normalMap = void 0 === Ma.normalMap ? null : Ma.normalMap;
                La.Fd = Ek;
                Ma.normalScale && (La.normalScale = Ma.normalScale);
                La.displacementMap = null;
                La.displacementScale = 1;
                La.displacementBias = 0;
                La.specularMap = void 0 === Ma.specularMap ? null : Ma.specularMap;
                La.specular = Ma.specular;
                La.fp = void 0 === Ma.fp ? null : Ma.fp;
                La.ep = Ma.ep;
                La.alphaMap = null;
                La.envMap = void 0 === Ma.envMap ? null : Ma.envMap;
                La.envMapIntensity = 1;
                La.refractionRatio = .98;
                return La
            }
        }
    }
    function O() {
        this.name = xa.XU
    }
    function Q(Ma, La, ta, Ea) {
        ih.call(this, Ma, La, ta, Ea)
    }
    function R(Ma, La) {
        if ("string" !== typeof Ma || "" === Ma)
            return "";
        /^https?:\/\//i.test(La) && /^\//.test(Ma) && (La = La.replace(/(^https?:\/\/[^\/]+).*/i, "$1"));
        return /^(https?:)?\/\//i.test(Ma) || /^data:.*,.*$/i.test(Ma) || /^blob:.*$/i.test(Ma) ? Ma : La + Ma
    }
    function S(Ma) {
        void 0 === Ma.DefaultMaterial && (Ma.DefaultMaterial = new Xd({
            color: 16777215,
            emissive: 0,
            transparent: !1,
            depthTest: !0,
            side: Pe
        }));
        return Ma.DefaultMaterial
    }
    function W(Ma, La, ta) {
        for (var Ea in ta.extensions)
            void 0 === Ma[Ea] && (La.userData.l2 = La.userData.l2 || {},
            La.userData.l2[Ea] = ta.extensions[Ea])
    }
    function ba(Ma, La) {
        void 0 !== La.extras && ("object" === typeof La.extras ? Object.assign(Ma.userData, La.extras) : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + La.extras))
    }
    function ca(Ma, La, ta) {
        for (var Ea = !1, Ya = !1, Ga = 0, Oa = La.length; Ga < Oa; Ga++) {
            var bb = La[Ga];
            void 0 !== bb.POSITION && (Ea = !0);
            void 0 !== bb.NORMAL && (Ya = !0);
            if (Ea && Ya)
                break
        }
        if (!Ea && !Ya)
            return Promise.resolve(Ma);
        var cb = []
          , db = [];
        Ga = 0;
        for (Oa = La.length; Ga < Oa; Ga++) {
            bb = La[Ga];
            if (Ea) {
                var lb = void 0 !== bb.POSITION ? ta.Pc("accessor", bb.POSITION) : Ma.attributes.position;
                cb.push(lb)
            }
            Ya && (lb = void 0 !== bb.NORMAL ? ta.Pc("accessor", bb.NORMAL) : Ma.attributes.normal,
            db.push(lb))
        }
        return Promise.all([Promise.all(cb), Promise.all(db)]).then(function(Mb) {
            var Pb = Mb[0];
            Mb = Mb[1];
            Ea && (Ma.morphAttributes.position = Pb);
            Ya && (Ma.morphAttributes.normal = Mb);
            Ma.morphTargetsRelative = !0;
            return Ma
        })
    }
    function fa(Ma, La) {
        Ma.updateMorphTargets();
        if (void 0 !== La.weights)
            for (var ta = 0, Ea = La.weights.length; ta < Ea; ta++)
                Ma.morphTargetInfluences[ta] = La.weights[ta];
        if (La.extras && Array.isArray(La.extras.targetNames))
            if (La = La.extras.targetNames,
            Ma.morphTargetInfluences.length === La.length)
                for (Ma.morphTargetDictionary = {},
                ta = 0,
                Ea = La.length; ta < Ea; ta++)
                    Ma.morphTargetDictionary[La[ta]] = ta;
            else
                console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")
    }
    function la(Ma) {
        var La = Ma.extensions && Ma.extensions[xa.Qw];
        return La ? "draco:" + La.bufferView + ":" + La.indices + ":" + Z(La.attributes) : Ma.indices + ":" + Z(Ma.attributes) + ":" + Ma.mode
    }
    function Z(Ma) {
        for (var La = "", ta = Object.keys(Ma).sort(), Ea = 0, Ya = ta.length; Ea < Ya; Ea++)
            La += ta[Ea] + ":" + Ma[ta[Ea]] + ";";
        return La
    }
    function ka(Ma, La, ta) {
        this.json = Ma || {};
        this.extensions = La || {};
        this.options = ta || {};
        this.yw = ta.yw;
        this.cache = new e;
        this.Vq = new Map;
        this.Zqa = {};
        this.E8 = new ni(this.options.manager);
        this.E8.El(this.options.crossOrigin);
        this.yO = new Qg(this.options.manager);
        this.yO.Wp("arraybuffer");
        "use-credentials" === this.options.crossOrigin && this.yO.tB(!0)
    }
    function qa(Ma, La, ta) {
        var Ea = La.attributes
          , Ya = new Xe;
        if (void 0 !== Ea.POSITION) {
            var Ga = ta.json.accessors[Ea.POSITION];
            Ea = Ga.min;
            Ga = Ga.max;
            if (void 0 !== Ea && void 0 !== Ga) {
                Ya.set(new pa(Ea[0],Ea[1],Ea[2]), new pa(Ga[0],Ga[1],Ga[2]));
                La = La.bq;
                if (void 0 !== La) {
                    for (var Oa = new pa, bb = new pa, cb = 0, db = La.length; cb < db; cb++)
                        Ea = La[cb],
                        void 0 !== Ea.POSITION && (Ga = ta.json.accessors[Ea.POSITION],
                        Ea = Ga.min,
                        Ga = Ga.max,
                        void 0 !== Ea && void 0 !== Ga ? (bb.setX(Math.max(Math.abs(Ea[0]), Math.abs(Ga[0]))),
                        bb.setY(Math.max(Math.abs(Ea[1]), Math.abs(Ga[1]))),
                        bb.setZ(Math.max(Math.abs(Ea[2]), Math.abs(Ga[2]))),
                        Oa.max(bb)) : console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION."));
                    Ya.mO(Oa)
                }
                Ma.boundingBox = Ya;
                ta = new Ye;
                Ya.getCenter(ta.center);
                ta.radius = Ya.min.distanceTo(Ya.max) / 2;
                Ma.Z = ta
            } else
                console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")
        }
    }
    function ya(Ma, La, ta) {
        function Ea(cb, db) {
            return ta.Pc("accessor", cb).then(function(lb) {
                ("undefined" !== typeof document || Ta.includes(db)) && Ma.setAttribute(db, lb)
            })
        }
        var Ya = La.attributes, Ga = [], Oa;
        for (Oa in Ya) {
            var bb = ub[Oa] || Oa.toLowerCase();
            bb in Ma.attributes || Ga.push(Ea(Ya[Oa], bb))
        }
        void 0 === La.indices || Ma.index || (Ya = ta.Pc("accessor", La.indices).then(function(cb) {
            Ma.setIndex(cb)
        }),
        Ga.push(Ya));
        ba(Ma, La);
        qa(Ma, La, ta);
        return Promise.all(Ga).then(function() {
            return void 0 !== La.bq ? ca(Ma, La.bq, ta) : Ma
        })
    }
    function ja(Ma, La) {
        var ta = Ma.index;
        if (null === ta) {
            var Ea = [];
            ta = Ma.getAttribute("position");
            if (void 0 === ta)
                return console.error("THREE.GLTFLoader.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),
                Ma;
            for (var Ya = 0; Ya < ta.count; Ya++)
                Ea.push(Ya);
            Ma.setIndex(Ea);
            ta = Ma.index
        }
        var Ga = ta.count - 2;
        Ea = [];
        if (La === Mr)
            for (Ya = 1; Ya <= Ga; Ya++)
                Ea.push(ta.Gb(0)),
                Ea.push(ta.Gb(Ya)),
                Ea.push(ta.Gb(Ya + 1));
        else
            for (Ya = 0; Ya < Ga; Ya++)
                Ya % 2 === 0 ? (Ea.push(ta.Gb(Ya)),
                Ea.push(ta.Gb(Ya + 1)),
                Ea.push(ta.Gb(Ya + 2))) : (Ea.push(ta.Gb(Ya + 2)),
                Ea.push(ta.Gb(Ya + 1)),
                Ea.push(ta.Gb(Ya)));
        Ea.length / 3 !== Ga && console.error("THREE.GLTFLoader.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
        Ma = Ma.clone();
        Ma.setIndex(Ea);
        return Ma
    }
    function wa(Ma, La) {
        var ta = 0
          , Ea = La[0];
        for (let Ya = 0, Ga = La.length; Ya < Ga; Ya++)
            ta || La[Ya] === Ea || (ta = Ya);
        Ea = La.slice();
        La.length = 0;
        Ea.forEach(Ya => {
            !La.includes(Ya) && La.push(Ya)
        }
        );
        if (1 === La.length)
            La.length = 1,
            Ma.length = 0;
        else {
            if (2 !== La.length)
                throw Error("There should be either 1 or 2 materials in packed object (opaque and transparent)");
            {
                Ea = Ma[ta].start;
                let Ya = 0;
                for (let Ga = ta, Oa = Ma.length; Ga < Oa; Ga++)
                    Ya += Ma[Ga].count;
                Ma.length = 0;
                Ma.push({
                    start: 0,
                    count: Ea,
                    materialIndex: 0
                }, {
                    start: Ea,
                    count: Ya,
                    materialIndex: 1
                })
            }
        }
    }
    d.prototype = Object.assign(Object.create(re.prototype), {
        constructor: d,
        load: function(Ma, La, ta, Ea) {
            function Ya(cb) {
                Ea ? Ea(cb) : console.error(cb);
                Ga.manager.cj(Ma);
                Ga.manager.itemEnd(Ma)
            }
            var Ga = this;
            var Oa = "" !== this.Np ? this.Np : "" !== this.path ? this.path : sl.rO(Ma);
            Ga.manager.itemStart(Ma);
            var bb = new Qg(Ga.manager);
            bb.Bg(this.path);
            bb.Wp("arraybuffer");
            "use-credentials" === Ga.crossOrigin && bb.tB(!0);
            bb.load(Ma, function(cb) {
                try {
                    Ga.parse(cb, Oa, function(db) {
                        La(db);
                        Ga.manager.itemEnd(Ma)
                    }, Ya)
                } catch (db) {
                    Ya(db)
                }
            }, ta, Ya)
        },
        WH: function(Ma) {
            this.Xe = Ma;
            return this
        },
        PGa: function(Ma) {
            this.LE = Ma;
            return this
        },
        parse: function(Ma, La, ta, Ea) {
            var Ya = {};
            if ("string" === typeof Ma)
                var Ga = Ma;
            else if (sl.PE(new Uint8Array(Ma,0,4)) === va) {
                try {
                    Ya[xa.hC] = new q(Ma)
                } catch (db) {
                    Ea && Ea(db);
                    return
                }
                Ga = Ya[xa.hC].content
            } else
                Ga = sl.PE(new Uint8Array(Ma));
            Ga = JSON.parse(Ga);
            if (void 0 === Ga.asset || Ga.asset.version[0] < 2)
                Ea && Ea(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
            else {
                if (Ga.extensionsUsed)
                    for (var Oa = 0; Oa < Ga.extensionsUsed.length; ++Oa) {
                        var bb = Ga.extensionsUsed[Oa]
                          , cb = Ga.WBa || [];
                        switch (bb) {
                        case xa.nq:
                            Ya[bb] = new l(Ga);
                            break;
                        case xa.iC:
                            Ya[bb] = new n;
                            break;
                        case xa.jC:
                            Ya[bb] = new m;
                            break;
                        case xa.Rw:
                            Ya[bb] = new M;
                            break;
                        case xa.Qw:
                            Ya[bb] = new E(Ga,this.Xe);
                            break;
                        case xa.gt:
                            Ya[bb] = new k(this.LE);
                            break;
                        case xa.Sw:
                            Ya[bb] = new F;
                            break;
                        case xa.XU:
                            Ya[bb] = new O;
                            break;
                        default:
                            cb.indexOf(bb) >= 0 && console.warn('THREE.GLTFLoader: Unknown extension "' + bb + '".')
                        }
                    }
                new ka(Ga,Ya,{
                    path: La || this.Np || "",
                    crossOrigin: this.crossOrigin,
                    manager: this.manager,
                    yw: Ma
                }).parse(ta, Ea)
            }
        }
    });
    var xa = {
        hC: "KHR_binary_glTF",
        Qw: "KHR_draco_mesh_compression",
        nq: "KHR_lights_punctual",
        iC: "KHR_materials_clearcoat",
        Rw: "KHR_materials_pbrSpecularGlossiness",
        jC: "KHR_materials_unlit",
        Sw: "KHR_texture_transform",
        XU: "KHR_mesh_quantization",
        gt: "MSFT_texture_dds"
    };
    l.prototype.Bna = function(Ma) {
        var La = this.jna[Ma];
        var ta = new tc(16777215);
        void 0 !== La.color && ta.fromArray(La.color);
        var Ea = void 0 !== La.range ? La.range : 0;
        switch (La.type) {
        case "directional":
            ta = new tm(ta);
            ta.target.position.set(0, 0, -1);
            ta.add(ta.target);
            break;
        case "point":
            ta = new Ri(ta);
            ta.distance = Ea;
            break;
        case "spot":
            ta = new Qi(ta);
            ta.distance = Ea;
            La.spot = La.spot || {};
            La.spot.jP = void 0 !== La.spot.jP ? La.spot.jP : 0;
            La.spot.jH = void 0 !== La.spot.jH ? La.spot.jH : Math.PI / 4;
            ta.angle = La.spot.jH;
            ta.penumbra = 1 - La.spot.jP / La.spot.jH;
            ta.target.position.set(0, 0, -1);
            ta.add(ta.target);
            break;
        default:
            throw Error('THREE.GLTFLoader: Unexpected light type, "' + La.type + '".')
        }
        ta.position.set(0, 0, 0);
        ta.decay = 2;
        void 0 !== La.intensity && (ta.intensity = La.intensity);
        ta.name = La.name || "light_" + Ma;
        return Promise.resolve(ta)
    }
    ;
    m.prototype.Bz = function() {
        return Id
    }
    ;
    m.prototype.nz = function(Ma, La, ta) {
        var Ea = [];
        Ma.color = new tc(1,1,1);
        Ma.opacity = 1;
        if (La = La.pbrMetallicRoughness) {
            if (Array.isArray(La.baseColorFactor)) {
                var Ya = La.baseColorFactor;
                Ma.color.fromArray(Ya);
                Ma.opacity = Ya[3]
            }
            void 0 !== La.baseColorTexture && "undefined" !== typeof document && Ea.push(ta.Wh(Ma, "map", La.baseColorTexture))
        }
        return Promise.all(Ea)
    }
    ;
    n.prototype.Bz = function() {
        throw Error("Do not use physical material")
    }
    ;
    n.prototype.nz = function(Ma, La, ta) {
        var Ea = [];
        La = La.extensions[this.name];
        void 0 !== La.Gga && (Ma.clearcoat = La.Gga);
        void 0 !== La.Jga && "undefined" !== typeof document && Ea.push(ta.Wh(Ma, "clearcoatMap", La.Jga));
        void 0 !== La.Hga && (Ma.clearcoatRoughness = La.Hga);
        void 0 !== La.Iga && "undefined" !== typeof document && Ea.push(ta.Wh(Ma, "clearcoatRoughnessMap", La.Iga));
        void 0 !== La.jN && ("undefined" !== typeof document && Ea.push(ta.Wh(Ma, "clearcoatNormalMap", La.jN)),
        void 0 !== La.jN.scale) && (ta = La.jN.scale,
        Ma.clearcoatNormalScale = new Cb(ta,ta));
        return Promise.all(Ea)
    }
    ;
    var va = "glTF"
      , Ba = 12
      , Ja = {
        JSON: 1313821514,
        O9: 5130562
    }
      , Ta = ["position", "skinIndex", "skinWeight"];
    E.prototype.fia = function(Ma, La) {
        var ta = this.json, Ea = this.Xe, Ya = Ma.extensions[this.name].bufferView, Ga = Ma.extensions[this.name].attributes, Oa = {}, bb = {}, cb = {}, db;
        for (db in Ga) {
            var lb = ub[db] || db.toLowerCase();
            ("undefined" !== typeof document || Ta.includes(lb)) && (Oa[lb] = Ga[db])
        }
        for (db in Ma.attributes)
            if (lb = ub[db] || db.toLowerCase(),
            void 0 !== Ga[db]) {
                var Mb = ta.accessors[Ma.attributes[db]];
                cb[lb] = Ia[Mb.componentType];
                bb[lb] = !0 === Mb.normalized
            }
        return La.Pc("bufferViewDraco", Ya).then(function(Pb) {
            return new Promise(function(Zb) {
                Ea.u0(Pb, function(Hb) {
                    for (var Rb in Hb.attributes) {
                        if ("undefined" === typeof document && !Ta.includes(Rb))
                            throw Error("Attribute should be already removed: " + Rb);
                        var fb = Hb.attributes[Rb]
                          , Rb = bb[Rb];
                        void 0 !== Rb && (fb.normalized = Rb)
                    }
                    Zb(Hb)
                }, Oa, cb)
            }
            )
        })
    }
    ;
    F.prototype.tja = function(Ma, La) {
        Ma = Ma.clone();
        void 0 !== La.offset && Ma.offset.fromArray(La.offset);
        void 0 !== La.rotation && (Ma.rotation = La.rotation);
        void 0 !== La.scale && Ma.repeat.fromArray(La.scale);
        void 0 !== La.zI && console.warn('THREE.GLTFLoader: Custom UV sets in "' + this.name + '" extension not yet supported.');
        Ma.needsUpdate = !0;
        return Ma
    }
    ;
    H.prototype = Object.create(hh.prototype);
    H.prototype.constructor = H;
    H.prototype.copy = function(Ma) {
        hh.prototype.copy.call(this, Ma);
        this.specularMap = Ma.specularMap;
        this.specular.copy(Ma.specular);
        this.fp = Ma.fp;
        this.ep = Ma.ep;
        delete this.metalness;
        delete this.roughness;
        delete this.metalnessMap;
        delete this.roughnessMap;
        return this
    }
    ;
    Q.prototype = Object.create(ih.prototype);
    Q.prototype.constructor = Q;
    Q.prototype.lu = function(Ma) {
        var La = this.Op
          , ta = this.Pp
          , Ea = this.Oe;
        Ma = Ma * Ea * 3 + Ea;
        for (var Ya = 0; Ya !== Ea; Ya++)
            La[Ya] = ta[Ma + Ya];
        return La
    }
    ;
    Q.prototype.EM = Q.prototype.lu;
    Q.prototype.nM = Q.prototype.lu;
    Q.prototype.Vu = function(Ma, La, ta, Ea) {
        var Ya = this.Op
          , Ga = this.Pp
          , Oa = this.Oe
          , bb = 2 * Oa
          , cb = 3 * Oa;
        Ea -= La;
        La = (ta - La) / Ea;
        ta = La * La;
        var db = ta * La;
        Ma *= cb;
        cb = Ma - cb;
        var lb = -2 * db + 3 * ta;
        db -= ta;
        var Mb = 1 - lb;
        La = db - ta + La;
        for (ta = 0; ta !== Oa; ta++)
            Ya[ta] = Mb * Ga[cb + ta + Oa] + Ga[cb + ta + bb] * Ea * La + lb * Ga[Ma + ta + Oa] + Ga[Ma + ta] * Ea * db;
        return Ya
    }
    ;
    var Ia = {
        5120: Int8Array,
        5121: Uint8Array,
        5122: Int16Array,
        5123: Uint16Array,
        5125: Uint32Array,
        5126: Float32Array
    }
      , eb = {
        9728: Ee,
        9729: Zd,
        9984: im,
        9985: rq,
        9986: qq,
        9987: Xl
    }
      , mb = {
        33071: Jf,
        33648: Zn,
        10497: Me
    }
      , sb = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
    }
      , ub = {
        POSITION: "position",
        NORMAL: "normal",
        Fza: "tangent",
        TEXCOORD_0: "uv",
        TEXCOORD_1: "uv2",
        COLOR_0: "color",
        WEIGHTS_0: "skinWeight",
        JOINTS_0: "skinIndex"
    }
      , Ab = {
        scale: "scale",
        translation: "position",
        rotation: "quaternion",
        weights: "morphTargetInfluences"
    }
      , $a = {
        Oxa: void 0,
        LINEAR: Vm,
        wza: Xo
    }
      , kb = {
        "image/png": Ef,
        "image/jpeg": xj
    };
    ka.prototype.parse = function(Ma, La) {
        var ta = this
          , Ea = this.json
          , Ya = this.extensions
          , Ga = this.yw;
        this.cache.HH();
        this.boa();
        Promise.all([this.NO("scene"), this.NO("animation"), this.NO("camera")]).then(function(Oa) {
            Oa = {
                scene: Oa[0][Ea.scene || 0],
                scenes: Oa[0],
                animations: Oa[1],
                Xk: Oa[2],
                asset: Ea.asset,
                vFa: ta,
                yw: Ga,
                userData: {}
            };
            W(Ya, Oa, Ea);
            ba(Oa, Ea);
            Ma(Oa)
        }).catch(La)
    }
    ;
    ka.prototype.boa = function() {
        for (var Ma = this.json.nodes || [], La = this.json.skins || [], ta = this.json.meshes || [], Ea = {}, Ya = {}, Ga = 0, Oa = La.length; Ga < Oa; Ga++)
            for (var bb = La[Ga].joints, cb = 0, db = bb.length; cb < db; cb++)
                null === bb[cb] && console.warn("GLTF LOADER: joint is null!!!"),
                Ma[bb[cb]].isBone = !0;
        La = 0;
        for (Ga = Ma.length; La < Ga; La++)
            Oa = Ma[La],
            void 0 !== Oa.mesh && (void 0 === Ea[Oa.mesh] && (Ea[Oa.mesh] = Ya[Oa.mesh] = 0),
            Ea[Oa.mesh]++,
            void 0 !== Oa.skin) && (ta[Oa.mesh].Uf = !0);
        this.json.xoa = Ea;
        this.json.zoa = Ya
    }
    ;
    ka.prototype.Pc = function(Ma, La) {
        var ta = Ma + ":" + La
          , Ea = this.cache.get(ta);
        if (!Ea) {
            switch (Ma) {
            case "scene":
                Ea = this.Hna(La);
                break;
            case "node":
                Ea = this.Ena(La);
                break;
            case "mesh":
                Ea = this.Dna(La);
                break;
            case "accessor":
                Ea = this.qna(La);
                break;
            case "bufferView":
                Ea = this.wna(La);
                break;
            case "bufferViewDraco":
                Ea = this.T3(La);
                break;
            case "bufferViewImage":
                Ea = this.T3(La);
                break;
            case "buffer":
                Ea = this.una(La);
                break;
            case "material":
                Ea = this.Cna(La);
                break;
            case "texture":
                "undefined" !== typeof document && (Ea = this.Jna(La));
                break;
            case "skin":
                Ea = this.Ina(La);
                break;
            case "animation":
                Ea = this.rna(La);
                break;
            case "camera":
                Ea = this.xna(La);
                break;
            case "light":
                Ea = this.extensions[xa.nq].Bna(La);
                break;
            default:
                throw Error("Unknown type: " + Ma)
            }
            this.cache.add(ta, Ea)
        }
        return Ea
    }
    ;
    ka.prototype.NO = function(Ma) {
        var La = this.cache.get(Ma);
        if (!La) {
            var ta = this;
            La = Promise.all((this.json[Ma + ("mesh" === Ma ? "es" : "s")] || []).map(function(Ea, Ya) {
                return ta.Pc(Ma, Ya)
            }));
            this.cache.add(Ma, La)
        }
        return La
    }
    ;
    ka.prototype.una = function(Ma) {
        var La = this.json.buffers[Ma]
          , ta = this.yO;
        if (La.type && "arraybuffer" !== La.type)
            throw Error("THREE.GLTFLoader: " + La.type + " buffer type is not supported.");
        if (void 0 === La.uri && 0 === Ma)
            return Promise.resolve(this.extensions[xa.hC].body);
        var Ea = this.options;
        return new Promise(function(Ya, Ga) {
            ta.load(R(La.uri, Ea.path), Ya, void 0, function() {
                Ga(Error('THREE.GLTFLoader: Failed to load buffer "' + La.uri + '".'))
            })
        }
        )
    }
    ;
    ka.prototype.T3 = function(Ma) {
        var La = this.json.bufferViews[Ma];
        return this.Pc("buffer", La.buffer).then(function(ta) {
            var Ea = La.byteOffset || 0;
            return ta.slice(Ea, Ea + (La.byteLength || 0))
        })
    }
    ;
    ka.prototype.wna = function(Ma) {
        var La = this.json.bufferViews[Ma];
        return this.Pc("buffer", La.buffer).then(function(ta) {
            var Ea = La.byteOffset || 0;
            ta = new Uint8Array(ta.slice(Ea, Ea + (La.byteLength || 0)));
            return new WD.Inflate(ta).decompress().buffer
        })
    }
    ;
    ka.prototype.qna = function(Ma) {
        var La = this
          , ta = this.json
          , Ea = this.json.accessors[Ma];
        if (void 0 === Ea.bufferView && void 0 === Ea.Jn)
            return Promise.resolve(null);
        Ma = [];
        void 0 !== Ea.bufferView ? Ma.push(this.Pc("bufferView", Ea.bufferView)) : Ma.push(null);
        void 0 !== Ea.Jn && (Ma.push(this.Pc("bufferView", Ea.Jn.indices.bufferView)),
        Ma.push(this.Pc("bufferView", Ea.Jn.values.bufferView)));
        return Promise.all(Ma).then(function(Ya) {
            var Ga = Ya[0]
              , Oa = sb[Ea.type]
              , bb = Ia[Ea.componentType]
              , cb = bb.BYTES_PER_ELEMENT
              , db = Ea.byteOffset || 0
              , lb = void 0 !== Ea.bufferView ? ta.bufferViews[Ea.bufferView].byteStride : void 0
              , Mb = !0 === Ea.normalized;
            if (lb && lb !== cb * Oa) {
                var Pb = Math.floor(db / lb);
                var Zb = "InterleavedBuffer:" + Ea.bufferView + ":" + Ea.componentType + ":" + Pb + ":" + Ea.count
                  , Hb = La.cache.get(Zb);
                Hb || (Pb = new bb(Ga,Pb * lb,Ea.count * lb / cb),
                Hb = new sq(Pb,lb / cb),
                La.cache.add(Zb, Hb));
                cb = new ao(Hb,Oa,db % lb / cb,Mb)
            } else
                Pb = null === Ga ? new bb(Ea.count * Oa) : new bb(Ga,0,Ea.count * Oa),
                cb = new mc(Pb,Oa,Mb);
            if (void 0 !== Ea.Jn)
                for (lb = Ea.Jn.values.byteOffset || 0,
                db = new Ia[Ea.Jn.indices.componentType](Ya[1],Ea.Jn.indices.byteOffset || 0,Ea.Jn.count * sb.rza),
                Ya = new bb(Ya[2],lb,Ea.Jn.count * Oa),
                null !== Ga && (cb = new mc(cb.array.slice(),cb.itemSize,cb.normalized)),
                Ga = 0,
                bb = db.length; Ga < bb; Ga++)
                    if (lb = db[Ga],
                    cb.setX(lb, Ya[Ga * Oa]),
                    Oa >= 2 && cb.setY(lb, Ya[Ga * Oa + 1]),
                    Oa >= 3 && cb.setZ(lb, Ya[Ga * Oa + 2]),
                    Oa >= 4 && cb.sS(lb, Ya[Ga * Oa + 3]),
                    Oa >= 5)
                        throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
            return cb
        })
    }
    ;
    ka.prototype.Jna = function(Ma) {
        var La = this;
        return my(function*() {
            function ta(Rb) {
                !0 === Pb && bb.revokeObjectURL(Mb);
                Rb.flipY = !1;
                Rb.format = lb.format || Rb.format;
                cb.name && (Rb.name = cb.name);
                lb.mimeType in kb && (Rb.format = kb[lb.mimeType]);
                var fb = (Ya.samplers || {})[cb.sampler] || {};
                Rb.magFilter = eb[fb.magFilter] || Zd;
                Rb.minFilter = eb[fb.minFilter] || Xl;
                Rb.wrapS = mb[fb.wrapS] || Me;
                Rb.wrapT = mb[fb.wrapT] || Me;
                Ea.Vq.set(Rb, {
                    type: "textures",
                    index: Ma
                });
                return Rb
            }
            var Ea = La
              , Ya = La.json
              , Ga = La.options
              , Oa = La.E8
              , bb = self.URL || self.webkitURL
              , cb = Ya.textures[Ma]
              , db = cb.extensions || {};
            var lb = db[xa.gt] ? Ya.images[db[xa.gt].source] : (cb.isVideo ? Ya.videos : Ya.images)[cb.source];
            var Mb = lb.uri
              , Pb = !1
              , Zb = null;
            if (void 0 !== lb.bufferView && !cb.isVideo && (Oa.dG("astc") || Oa.dG("dxt"))) {
                var Hb = yield Ea.Pc("bufferViewImage", lb.bufferView);
                Hb = yield Oa.vna(Hb);
                let Rb = ta(Hb)
                  , fb = Hb.mipmaps.length > 1;
                Hb.minFilter = fb ? rq : Zd;
                Hb.magFilter = fb ? Ee : Hb.magFilter;
                return Promise.resolve(Rb)
            }
            void 0 !== lb.bufferView && (Mb = Ea.Pc("bufferViewImage", lb.bufferView).then(function(Rb) {
                Pb = !0;
                Rb = new Blob([Rb],{
                    type: lb.mimeType
                });
                Mb = bb.createObjectURL(Rb);
                Zb = bb.createObjectURL(Rb);
                return Mb
            }));
            return Promise.resolve(Mb).then(function(Rb) {
                var fb = Ga.manager.S1 && Ga.manager.S1(Rb);
                fb = fb || (db[xa.gt] ? Ea.extensions[xa.gt].LE : Oa);
                return cb.isVideo ? new Promise(function(qb) {
                    var Nb = document.createElement("video");
                    Nb.src = Zb;
                    Nb.setAttribute("loop", "loop");
                    Nb.setAttribute("controls", "controls");
                    Nb.setAttribute("onloadedmetadata", "this.muted = true;");
                    Nb.onloadeddata = () => {
                        var $b = new Qz(Nb);
                        $b.needsUpdate = !0;
                        qb($b);
                        Nb.play()
                    }
                }
                ) : new Promise(function(qb, Nb) {
                    fb.load(R(Rb, Ga.path), qb, void 0, Nb)
                }
                )
            }).then(ta)
        })
    }
    ;
    ka.prototype.Wh = function(Ma, La, ta) {
        var Ea = this;
        return this.Pc("texture", ta.index).then(function(Ya) {
            if (!Ya.$F)
                switch (La) {
                case "aoMap":
                case "emissiveMap":
                case "metalnessMap":
                case "normalMap":
                case "roughnessMap":
                    Ya.format = xj
                }
            void 0 === ta.zI || 0 == ta.zI || "aoMap" === La && 1 == ta.zI || console.warn("THREE.GLTFLoader: Custom UV set " + ta.zI + " for texture " + La + " not yet supported.");
            if (Ea.extensions[xa.Sw]) {
                var Ga = void 0 !== ta.extensions ? ta.extensions[xa.Sw] : void 0;
                if (Ga) {
                    var Oa = Ea.Vq.get(Ya);
                    Ya = Ea.extensions[xa.Sw].tja(Ya, Ga);
                    Ea.Vq.set(Ya, Oa)
                }
            }
            Ma[La] = Ya
        })
    }
    ;
    ka.prototype.qfa = function(Ma) {
        var La = Ma.geometry
          , ta = Ma.material
          , Ea = void 0 !== La.attributes.tangent
          , Ya = void 0 !== La.attributes.color
          , Ga = !0 === Ma.Uf
          , Oa = Object.keys(La.morphAttributes).length > 0
          , bb = Oa && void 0 !== La.morphAttributes.normal;
        if (Ma.np) {
            var cb = "PointsMaterial:" + ta.uuid
              , db = this.cache.get(cb);
            db || (db = new Fj,
            od.prototype.copy.call(db, ta),
            db.color.copy(ta.color),
            db.map = ta.map,
            db.sizeAttenuation = !1,
            this.cache.add(cb, db));
            ta = db
        } else
            Ma.lp && (cb = "LineBasicMaterial:" + ta.uuid,
            db = this.cache.get(cb),
            db || (db = new le,
            od.prototype.copy.call(db, ta),
            db.color.copy(ta.color),
            this.cache.add(cb, db)),
            ta = db);
        (Ea || Ya || Ga || Oa) && (cb = "ClonedMaterial:" + ta.uuid + ":",
        ta.gma && (cb += "specular-glossiness:"),
        Ga && (cb += "skinning:"),
        Ea && (cb += "vertex-tangents:"),
        Ya && (cb += "vertex-colors:"),
        Oa && (cb += "morph-targets:"),
        bb && (cb += "morph-normals:"),
        db = this.cache.get(cb),
        db || (db = ta.clone(),
        Ga && (db.skinning = !0),
        Ea && (db.vertexTangents = !0),
        Ya && (db.vertexColors = !0),
        Oa && (db.morphTargets = !0),
        bb && (db.morphNormals = !0),
        this.cache.add(cb, db),
        this.Vq.set(db, this.Vq.get(ta))),
        ta = db);
        ta.aoMap && void 0 === La.attributes.uv2 && void 0 !== La.attributes.uv && La.setAttribute("uv2", La.attributes.uv);
        ta.normalScale && !Ea && (ta.normalScale.y = -ta.normalScale.y);
        ta.clearcoatNormalScale && !Ea && (ta.clearcoatNormalScale.y = -ta.clearcoatNormalScale.y);
        Ma.material = ta
    }
    ;
    ka.prototype.Cna = function(Ma) {
        var La = this
          , ta = this.extensions
          , Ea = this.json.materials[Ma]
          , Ya = {}
          , Ga = Ea.extensions || {}
          , Oa = [];
        if (Ga[xa.Rw]) {
            var bb = ta[xa.Rw];
            var cb = bb.Bz();
            Oa.push(bb.nz(Ya, Ea, La))
        } else if (Ga[xa.jC])
            bb = ta[xa.jC],
            cb = bb.Bz(),
            Oa.push(bb.nz(Ya, Ea, La));
        else {
            cb = Xd;
            bb = Ea.pbrMetallicRoughness || {};
            Ya.color = new tc(1,1,1);
            Ya.opacity = 1;
            if (Array.isArray(bb.baseColorFactor)) {
                var db = bb.baseColorFactor;
                Ya.color.fromArray(db);
                Ya.opacity = db[3]
            }
            void 0 !== bb.baseColorTexture && "undefined" !== typeof document && Oa.push(La.Wh(Ya, "map", bb.baseColorTexture));
            Ya.metalness = void 0 !== bb.metallicFactor ? bb.metallicFactor : 1;
            Ya.roughness = void 0 !== bb.roughnessFactor ? bb.roughnessFactor : 1;
            void 0 !== bb.metallicRoughnessTexture && ("undefined" !== typeof document && Oa.push(La.Wh(Ya, "metalnessMap", bb.metallicRoughnessTexture)),
            "undefined" !== typeof document) && Oa.push(La.Wh(Ya, "roughnessMap", bb.metallicRoughnessTexture))
        }
        !0 === Ea.doubleSided && (Ya.side = Ud);
        bb = Ea.alphaMode || "OPAQUE";
        "BLEND" === bb ? (Ya.transparent = !0,
        Ya.depthWrite = !1) : (Ya.transparent = !1,
        "MASK" === bb && (Ya.alphaTest = void 0 !== Ea.cfa ? Ea.cfa : .5));
        void 0 !== Ea.UG && cb !== Id && ("undefined" !== typeof document && Oa.push(La.Wh(Ya, "normalMap", Ea.UG)),
        Ya.normalScale = new Cb(1,1),
        void 0 !== Ea.UG.scale) && Ya.normalScale.set(Ea.UG.scale, Ea.UG.scale);
        void 0 !== Ea.HQ && cb !== Id && ("undefined" !== typeof document && Oa.push(La.Wh(Ya, "aoMap", Ea.HQ)),
        void 0 !== Ea.HQ.strength) && (Ya.aoMapIntensity = Ea.HQ.strength);
        void 0 !== Ea.Wia && cb !== Id && (Ya.emissive = (new tc).fromArray(Ea.Wia));
        void 0 !== Ea.Xia && cb !== Id && "undefined" !== typeof document && Oa.push(La.Wh(Ya, "emissiveMap", Ea.Xia));
        Ga[xa.iC] && (bb = ta[xa.iC],
        cb = bb.Bz(),
        Oa.push(bb.nz(Ya, {
            extensions: Ga
        }, La)));
        Ea.blending && (Ya.blending = Ea.blending,
        1 !== Ea.blending) && (Ya.transparent = !0);
        return Promise.all(Oa).then(function() {
            var lb;
            lb = cb === H ? ta[xa.Rw].createMaterial(Ya) : (lb = Ya,
            Ya.kl || (lb = Object.assign({}, lb),
            delete lb.metalness,
            delete lb.roughness),
            new cb(lb));
            Ea.name && (lb.name = Ea.name);
            lb.map && (lb.map.encoding = Yl);
            lb.emissiveMap && (lb.emissiveMap.encoding = Yl);
            ba(lb, Ea);
            La.Vq.set(lb, {
                type: "materials",
                index: Ma
            });
            Ea.extensions && W(ta, lb, Ea);
            return lb
        })
    }
    ;
    ka.prototype.zna = function(Ma) {
        function La(Mb) {
            return Ea[xa.Qw].fia(Mb, ta).then(function(Pb) {
                return ya(Pb, Mb, ta)
            })
        }
        for (var ta = this, Ea = this.extensions, Ya = this.Zqa, Ga = [], Oa = 0, bb = Ma.length; Oa < bb; Oa++) {
            var cb = Ma[Oa]
              , db = la(cb)
              , lb = Ya[db];
            lb ? Ga.push(lb.promise) : (lb = cb.extensions && cb.extensions[xa.Qw] ? La(cb) : ya(new qc, cb, ta),
            Ya[db] = {
                IFa: cb,
                promise: lb
            },
            Ga.push(lb))
        }
        return Promise.all(Ga)
    }
    ;
    ka.prototype.Dna = function(Ma) {
        for (var La = this, ta = this.json, Ea = ta.meshes[Ma], Ya = Ea.primitives, Ga = [], Oa = 0, bb = Ya.length; Oa < bb; Oa++) {
            var cb = void 0 === Ya[Oa].material ? S(this.cache) : this.Pc("material", Ya[Oa].material);
            Ga.push(cb)
        }
        Ga.push(La.zna(Ya));
        return Promise.all(Ga).then(function(db) {
            var lb = db.slice(0, db.length - 1);
            db = db[db.length - 1];
            for (var Mb = [], Pb = 0, Zb = db.length; Pb < Zb; Pb++) {
                var Hb = db[Pb]
                  , Rb = Ya[Pb]
                  , fb = lb[Pb];
                if (4 === Rb.mode || 5 === Rb.mode || 6 === Rb.mode || void 0 === Rb.mode)
                    Hb = new (!0 === Ea.Uf ? ki : vc)(Hb,fb),
                    !0 !== Hb.Uf || Hb.geometry.attributes.skinWeight.normalized || Hb.normalizeSkinWeights(),
                    5 === Rb.mode ? Hb.geometry = ja(Hb.geometry, yC) : 6 === Rb.mode && (Hb.geometry = ja(Hb.geometry, Mr));
                else if (1 === Rb.mode)
                    Hb = new rf(Hb,fb);
                else if (3 === Rb.mode)
                    Hb = new hf(Hb,fb);
                else if (2 === Rb.mode)
                    Hb = new Zt(Hb,fb);
                else {
                    if (0 !== Rb.mode)
                        throw Error("THREE.GLTFLoader: Primitive mode unsupported: " + Rb.mode);
                    Hb = new tq(Hb,fb)
                }
                Object.keys(Hb.geometry.morphAttributes).length > 0 && fa(Hb, Ea);
                Hb.name = Ea.name || "mesh_" + Ma;
                db.length > 1 && (Hb.name += "_" + Pb);
                ba(Hb, Ea);
                La.qfa(Hb);
                Mb.push(Hb)
            }
            if (1 === Mb.length)
                return Mb[0];
            db = new qc;
            var qb = {};
            Object.keys(Mb[0].geometry.attributes).forEach(ec => {
                if (!qb[ec]) {
                    var Ib = Mb[0].geometry.attributes[ec]
                      , Fb = Mb.reduce( (Lb, Sb) => Lb + Sb.geometry.attributes[ec].array.length, 0);
                    qb[ec] = new mc(new Ib.array.constructor(Fb),Ib.itemSize)
                }
                Ib = qb[ec];
                Pb = Fb = 0;
                for (Zb = Mb.length; Pb < Zb; Pb++) {
                    let Lb = Mb[Pb].geometry.attributes[ec];
                    Ib.set(Lb.array, Fb);
                    Fb += Lb.array.length
                }
            }
            );
            db.attributes = qb;
            Pb = Rb = 0;
            for (Zb = Mb.length; Pb < Zb; Pb++)
                Hb = (Mb[Pb].geometry.index || Mb[Pb].geometry.attributes.position).count,
                db.groups.push({
                    start: Rb,
                    count: Hb,
                    materialIndex: Pb
                }),
                Rb += Hb;
            (Hb = ta.nodes.find(ec => ec.mesh === Ma).extras) && Hb.atlasGroups && (wa(db.groups, lb),
            1 === lb.length) && (lb = lb[0]);
            fb = Hb = !1;
            var Nb = 0;
            Pb = 0;
            for (Zb = Mb.length; Pb < Zb; Pb++) {
                let ec = Mb[Pb].geometry.index;
                ec && (ec.array.find(Ib => Ib + Nb > 65500) ? Hb = !0 : ec.array.find(Ib => Ib + Nb > 255) && (fb = !0),
                Nb += Mb[Pb].geometry.attributes.position.count)
            }
            var $b;
            $b = new (Hb ? Uint32Array : fb ? Uint16Array : Uint8Array)(Rb);
            Pb = Nb = Rb = 0;
            for (Zb = Mb.length; Pb < Zb; Pb++)
                if (Mb[Pb].geometry.index) {
                    Hb = Mb[Pb].geometry.index.array;
                    for (let ec = 0, Ib = Hb.length; ec < Ib; ec++)
                        $b[Rb + ec] = Hb[ec] + Nb;
                    Nb += Mb[Pb].geometry.attributes.position.count;
                    Rb += Mb[Pb].geometry.index.count
                }
            db.setIndex(new mc($b,1));
            lb = new (Mb[0].Uf ? ki : vc)(db,lb);
            Mb[0].Uf && (lb.bind(Mb[0].skeleton, Mb[0].bindMatrix),
            (Array.isArray(lb.material) ? lb.material : [lb.material]).forEach(ec => ec.skinning = !0));
            return lb
        })
    }
    ;
    ka.prototype.xna = function(Ma) {
        var La;
        Ma = this.json.Xk[Ma];
        var ta = Ma[Ma.type];
        if (ta)
            return "perspective" === Ma.type ? La = new Qe(Tc.r6(ta.VIa),ta.aspectRatio || 1,ta.yxa || 1,ta.xxa || 2e6) : "orthographic" === Ma.type && (La = new Si(-ta.sxa,ta.sxa,ta.uxa,-ta.uxa,ta.yxa,ta.xxa)),
            Ma.name && (La.name = Ma.name),
            ba(La, Ma),
            Promise.resolve(La);
        console.warn("THREE.GLTFLoader: Missing camera parameters.")
    }
    ;
    ka.prototype.Ina = function(Ma) {
        Ma = this.json.skins[Ma];
        var La = {
            joints: Ma.joints
        };
        return void 0 === Ma.inverseBindMatrices ? Promise.resolve(La) : this.Pc("accessor", Ma.inverseBindMatrices).then(function(ta) {
            La.inverseBindMatrices = ta;
            return La
        })
    }
    ;
    ka.prototype.rna = function(Ma) {
        for (var La = this.json.animations[Ma], ta = [], Ea = [], Ya = [], Ga = [], Oa = [], bb = 0, cb = La.channels.length; bb < cb; bb++) {
            var db = La.channels[bb]
              , lb = La.samplers[db.sampler];
            db = db.target;
            var Mb = void 0 !== La.parameters ? La.parameters[lb.input] : lb.input
              , Pb = void 0 !== La.parameters ? La.parameters[lb.output] : lb.output;
            ta.push(this.Pc("node", void 0 !== db.node ? db.node : db.id));
            Ea.push(this.Pc("accessor", Mb));
            Ya.push(this.Pc("accessor", Pb));
            Ga.push(lb);
            Oa.push(db)
        }
        return Promise.all([Promise.all(ta), Promise.all(Ea), Promise.all(Ya), Promise.all(Ga), Promise.all(Oa)]).then(function(Zb) {
            var Hb = Zb[0]
              , Rb = Zb[1]
              , fb = Zb[2]
              , qb = Zb[3];
            Zb = Zb[4];
            for (var Nb = [], $b = 0, ec = Hb.length; $b < ec; $b++) {
                var Ib = Hb[$b]
                  , Fb = Rb[$b]
                  , Lb = fb[$b]
                  , Sb = qb[$b]
                  , Db = Zb[$b];
                if (void 0 !== Ib) {
                    Ib.Na();
                    Ib.matrixAutoUpdate = !0;
                    switch (Ab[Db.path]) {
                    case Ab.weights:
                        var Xb = so;
                        break;
                    case Ab.rotation:
                        Xb = Jq;
                        break;
                    default:
                        Xb = uo
                    }
                    var Ob = Ib.name || Ib.uuid
                      , Ub = void 0 !== Sb.Qz ? $a[Sb.Qz] : Vm
                      , ac = [];
                    Ab[Db.path] === Ab.weights ? Ib.traverse(function(zd) {
                        !0 === zd.isMesh && zd.morphTargetInfluences && ac.push(zd.name || zd.uuid)
                    }) : ac.push(Ob);
                    Ib = Lb.array;
                    if (Lb.normalized) {
                        if (Ib.constructor === Int8Array)
                            var Fc = 1 / 127;
                        else if (Ib.constructor === Uint8Array)
                            Fc = 1 / 255;
                        else if (Ib.constructor == Int16Array)
                            Fc = 1 / 32767;
                        else {
                            if (Ib.constructor !== Uint16Array)
                                throw Error("THREE.GLTFLoader: Unsupported output accessor component type.");
                            Fc = 1 / 65535
                        }
                        var Ic = new Float32Array(Ib.length);
                        Lb = 0;
                        for (Ob = Ib.length; Lb < Ob; Lb++)
                            Ic[Lb] = Ib[Lb] * Fc;
                        Ib = Ic
                    }
                    Lb = 0;
                    for (Ob = ac.length; Lb < Ob; Lb++)
                        Fc = new Xb(ac[Lb] + "." + Ab[Db.path],Fb.array,Ib,Ub),
                        "CUBICSPLINE" === Sb.Qz && (Fc.No = function(zd) {
                            return new Q(this.times,this.values,this.Qj() / 3,zd)
                        }
                        ,
                        Fc.No.SDa = !0),
                        Nb.push(Fc)
                }
            }
            return new jh(La.name || "animation_" + Ma,void 0,Nb)
        })
    }
    ;
    ka.prototype.Ena = function(Ma) {
        var La = this.json
          , ta = this.extensions
          , Ea = this
          , Ya = La.xoa
          , Ga = La.zoa
          , Oa = La.nodes[Ma];
        return function() {
            var bb = [];
            void 0 !== Oa.mesh && bb.push(Ea.Pc("mesh", Oa.mesh).then(function(cb) {
                if (Ya[Oa.mesh] > 1) {
                    var db = Ga[Oa.mesh]++;
                    cb = cb.clone();
                    cb.name += "_instance_" + db
                }
                void 0 !== Oa.weights && cb.traverse(function(lb) {
                    if (lb.isMesh)
                        for (var Mb = 0, Pb = Oa.weights.length; Mb < Pb; Mb++)
                            lb.morphTargetInfluences[Mb] = Oa.weights[Mb]
                });
                return cb
            }));
            void 0 !== Oa.fa && bb.push(Ea.Pc("camera", Oa.fa));
            Oa.extensions && Oa.extensions[xa.nq] && void 0 !== Oa.extensions[xa.nq].Ba && bb.push(Ea.Pc("light", Oa.extensions[xa.nq].Ba));
            return Promise.all(bb)
        }().then(function(bb) {
            var cb = !0 === Oa.isBone ? new mm : bb.length > 1 ? new uq : 1 === bb.length ? bb[0] : new Ec;
            if (cb !== bb[0])
                for (var db = 0, lb = bb.length; db < lb; db++)
                    cb.add(bb[db]);
            Oa.name && (cb.userData.name = Oa.name,
            cb.name = vg.rta(Oa.name));
            ba(cb, Oa);
            Oa.extensions && W(ta, cb, Oa);
            void 0 !== Oa.matrix ? (bb = new fc,
            bb.fromArray(Oa.matrix),
            cb.applyMatrix4(bb)) : (void 0 !== Oa.translation && cb.position.fromArray(Oa.translation),
            void 0 !== Oa.rotation && cb.quaternion.fromArray(Oa.rotation),
            void 0 !== Oa.scale && cb.scale.fromArray(Oa.scale));
            Ea.Vq.set(cb, {
                type: "nodes",
                index: Ma
            });
            return cb
        })
    }
    ;
    ka.prototype.Hna = function() {
        function Ma(La, ta, Ea, Ya) {
            var Ga = Ea.nodes[La];
            return Ya.Pc("node", La).then(function(Oa) {
                if (void 0 === Ga.skin)
                    return Oa;
                var bb;
                return Ya.Pc("skin", Ga.skin).then(function(cb) {
                    bb = cb;
                    cb = [];
                    for (var db = 0, lb = bb.joints.length; db < lb; db++)
                        cb.push(Ya.Pc("node", bb.joints[db]));
                    return Promise.all(cb)
                }).then(function(cb) {
                    Oa.traverse(function(db) {
                        if (db.isMesh) {
                            for (var lb = [], Mb = [], Pb = 0, Zb = cb.length; Pb < Zb; Pb++) {
                                var Hb = cb[Pb];
                                Hb ? (lb.push(Hb),
                                Hb = new fc,
                                void 0 !== bb.inverseBindMatrices && Hb.fromArray(bb.inverseBindMatrices.array, 16 * Pb),
                                Mb.push(Hb)) : console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', bb.joints[Pb])
                            }
                            db.bind(new Yt(lb,Mb), db.H)
                        }
                    });
                    return Oa
                })
            }).then(function(Oa) {
                ta.add(Oa);
                var bb = [];
                if (Ga.children)
                    for (var cb = Ga.children, db = 0, lb = cb.length; db < lb; db++)
                        bb.push(Ma(cb[db], Oa, Ea, Ya));
                return Promise.all(bb)
            })
        }
        return function(La) {
            var ta = this.json
              , Ea = this.extensions;
            La = this.json.scenes[La];
            var Ya = new uq;
            La.name && (Ya.name = La.name);
            ba(Ya, La);
            La.extensions && W(Ea, Ya, La);
            Ea = La.nodes || [];
            La = [];
            for (var Ga = 0, Oa = Ea.length; Ga < Oa; Ga++)
                La.push(Ma(Ea[Ga], Ya, ta, this));
            return Promise.all(La).then(function() {
                return Ya
            })
        }
    }();
    return d
}()