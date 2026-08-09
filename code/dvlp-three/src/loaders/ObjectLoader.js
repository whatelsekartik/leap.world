Zc();
wd();
Rd();
je();
nD();
TQ();
QQ();
mD();
hj();
jD();
Bi();
RQ();
Eg();
zD();
OQ();
NQ();
pR();
BD();
CD();
DD();
tR();
vR();
$w();
Zw();
ol();
KC();
Mw();
cg();
Tw();
ps();
lp();
xR();
ax();
AR();
O7();
eg();
Hh();
ZQ();
xD();
Ti.prototype = Object.assign(Object.create(re.prototype), {
    constructor: Ti,
    load: function(d, e, k, l) {
        var m = this
          , n = "" === this.path ? sl.rO(d) : this.path;
        this.Np = this.Np || n;
        n = new Qg(m.manager);
        n.Bg(this.path);
        n.load(d, function(q) {
            var E = null;
            try {
                E = JSON.parse(q)
            } catch (F) {
                void 0 !== l && l(F);
                console.error("THREE:ObjectLoader: Can't parse " + d + ".", F.message);
                return
            }
            q = E.metadata;
            void 0 === q || void 0 === q.type || "geometry" === q.type.toLowerCase() ? console.error("THREE.ObjectLoader: Can't load " + d) : m.parse(E, e)
        }, k, l)
    },
    parse: function(d, e) {
        var k = this.fqa(d.shapes);
        k = this.dqa(d.geometries, k);
        var l = this.p5(d.images, function() {
            void 0 !== e && e(m)
        });
        l = this.r5(d.textures, l);
        l = this.eqa(d.materials, l);
        var m = this.parseObject(d.object, k, l);
        d.animations && (m.animations = this.aqa(d.animations));
        void 0 !== d.images && 0 !== d.images.length || void 0 === e || e(m);
        return m
    },
    fqa: function(d) {
        var e = {};
        if (void 0 !== d)
            for (var k = 0, l = d.length; k < l; k++) {
                var m = (new rm).qb(d[k]);
                e[m.uuid] = m
            }
        return e
    },
    dqa: function(d, e) {
        var k = {};
        if (void 0 !== d)
            for (var l = new YI, m = new iA, n = 0, q = d.length; n < q; n++) {
                var E = d[n];
                switch (E.type) {
                case "PlaneGeometry":
                case "PlaneBufferGeometry":
                    var F = new Fg[E.type](E.width,E.height,E.Bk,E.heightSegments);
                    break;
                case "BoxGeometry":
                case "BoxBufferGeometry":
                case "CubeGeometry":
                    F = new Fg[E.type](E.width,E.height,E.depth,E.Bk,E.heightSegments,E.x0);
                    break;
                case "CircleGeometry":
                case "CircleBufferGeometry":
                    F = new Fg[E.type](E.radius,E.segments,E.thetaStart,E.thetaLength);
                    break;
                case "CylinderGeometry":
                case "CylinderBufferGeometry":
                    F = new Fg[E.type](E.radiusTop,E.radiusBottom,E.height,E.radialSegments,E.heightSegments,E.openEnded,E.thetaStart,E.thetaLength);
                    break;
                case "ConeGeometry":
                case "ConeBufferGeometry":
                    F = new Fg[E.type](E.radius,E.height,E.radialSegments,E.heightSegments,E.openEnded,E.thetaStart,E.thetaLength);
                    break;
                case "SphereGeometry":
                case "SphereBufferGeometry":
                    F = new Fg[E.type](E.radius,E.Bk,E.heightSegments,E.phiStart,E.phiLength,E.thetaStart,E.thetaLength);
                    break;
                case "DodecahedronGeometry":
                case "DodecahedronBufferGeometry":
                case "IcosahedronGeometry":
                case "IcosahedronBufferGeometry":
                case "OctahedronGeometry":
                case "OctahedronBufferGeometry":
                case "TetrahedronGeometry":
                case "TetrahedronBufferGeometry":
                    F = new Fg[E.type](E.radius,E.detail);
                    break;
                case "RingGeometry":
                case "RingBufferGeometry":
                    F = new Fg[E.type](E.innerRadius,E.outerRadius,E.thetaSegments,E.phiSegments,E.thetaStart,E.thetaLength);
                    break;
                case "TorusGeometry":
                case "TorusBufferGeometry":
                    F = new Fg[E.type](E.radius,E.tube,E.radialSegments,E.tubularSegments,E.arc);
                    break;
                case "TorusKnotGeometry":
                case "TorusKnotBufferGeometry":
                    F = new Fg[E.type](E.radius,E.tube,E.tubularSegments,E.radialSegments,E.p,E.q);
                    break;
                case "TubeGeometry":
                case "TubeBufferGeometry":
                    F = new Fg[E.type]((new Xw[E.path.type]).qb(E.path),E.tubularSegments,E.radius,E.radialSegments,E.closed);
                    break;
                case "LatheGeometry":
                case "LatheBufferGeometry":
                    F = new Fg[E.type](E.points,E.segments,E.phiStart,E.phiLength);
                    break;
                case "PolyhedronGeometry":
                case "PolyhedronBufferGeometry":
                    F = new Fg[E.type](E.vertices,E.indices,E.radius,E.details);
                    break;
                case "ShapeGeometry":
                case "ShapeBufferGeometry":
                    F = [];
                    for (var H = 0, M = E.shapes.length; H < M; H++) {
                        var O = e[E.shapes[H]];
                        F.push(O)
                    }
                    F = new Fg[E.type](F,E.curveSegments);
                    break;
                case "ExtrudeGeometry":
                case "ExtrudeBufferGeometry":
                    F = [];
                    H = 0;
                    for (M = E.shapes.length; H < M; H++)
                        O = e[E.shapes[H]],
                        F.push(O);
                    H = E.options.Wo;
                    void 0 !== H && (E.options.Wo = (new Xw[H.type]).qb(H));
                    F = new Fg[E.type](F,E.options);
                    break;
                case "BufferGeometry":
                case "InstancedBufferGeometry":
                    F = m.parse(E);
                    break;
                case "Geometry":
                    F = l.parse(E, this.BI).geometry;
                    break;
                default:
                    console.warn('THREE.ObjectLoader: Unsupported geometry type "' + E.type + '"');
                    continue
                }
                F.uuid = E.uuid;
                void 0 !== E.name && (F.name = E.name);
                !0 === F.isBufferGeometry && void 0 !== E.userData && (F.userData = E.userData);
                k[E.uuid] = F
            }
        return k
    },
    eqa: function(d, e) {
        var k = {}
          , l = {};
        if (void 0 !== d) {
            var m = new wu;
            m.P7(e);
            e = 0;
            for (var n = d.length; e < n; e++) {
                var q = d[e];
                if ("MultiMaterial" === q.type) {
                    for (var E = [], F = 0; F < q.materials.length; F++) {
                        var H = q.materials[F];
                        void 0 === k[H.uuid] && (k[H.uuid] = m.parse(H));
                        E.push(k[H.uuid])
                    }
                    l[q.uuid] = E
                } else
                    void 0 === k[q.uuid] && (k[q.uuid] = m.parse(q)),
                    l[q.uuid] = k[q.uuid]
            }
        }
        return l
    },
    aqa: function(d) {
        for (var e = [], k = 0; k < d.length; k++) {
            var l = d[k]
              , m = jh.parse(l);
            void 0 !== l.uuid && (m.uuid = l.uuid);
            e.push(m)
        }
        return e
    },
    p5: function(d, e) {
        function k(Q) {
            l.manager.itemStart(Q);
            return n.load(Q, function() {
                l.manager.itemEnd(Q)
            }, void 0, function() {
                l.manager.cj(Q);
                l.manager.itemEnd(Q)
            })
        }
        var l = this
          , m = {};
        if (void 0 !== d && d.length > 0) {
            e = new aA(e);
            var n = new Sw(e);
            n.El(this.crossOrigin);
            e = 0;
            for (var q = d.length; e < q; e++) {
                var E = d[e]
                  , F = E.url;
                if (Array.isArray(F)) {
                    m[E.uuid] = [];
                    for (var H = 0, M = F.length; H < M; H++) {
                        var O = F[H];
                        O = /^(\/\/)|([a-z]+:(\/\/)?)/i.test(O) ? O : l.Np + O;
                        m[E.uuid].push(k(O))
                    }
                } else
                    O = /^(\/\/)|([a-z]+:(\/\/)?)/i.test(E.url) ? E.url : l.Np + E.url,
                    m[E.uuid] = k(O)
            }
        }
        return m
    },
    r5: function(d, e) {
        function k(F, H) {
            if ("number" === typeof F)
                return F;
            console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.", F);
            return H[F]
        }
        var l = {};
        if (void 0 !== d)
            for (var m = 0, n = d.length; m < n; m++) {
                var q = d[m];
                void 0 === q.image && console.warn('THREE.ObjectLoader: No "image" specified for', q.uuid);
                void 0 === e[q.image] && console.warn("THREE.ObjectLoader: Undefined image", q.image);
                var E = new (Array.isArray(e[q.image]) ? wj : Td)(e[q.image]);
                E.needsUpdate = !0;
                E.uuid = q.uuid;
                void 0 !== q.name && (E.name = q.name);
                void 0 !== q.mapping && (E.mapping = k(q.mapping, BR));
                void 0 !== q.offset && E.offset.fromArray(q.offset);
                void 0 !== q.repeat && E.repeat.fromArray(q.repeat);
                void 0 !== q.center && E.center.fromArray(q.center);
                void 0 !== q.rotation && (E.rotation = q.rotation);
                void 0 !== q.wrap && (E.wrapS = k(q.wrap[0], ED),
                E.wrapT = k(q.wrap[1], ED));
                void 0 !== q.format && (E.format = q.format);
                void 0 !== q.type && (E.type = q.type);
                void 0 !== q.encoding && (E.encoding = q.encoding);
                void 0 !== q.minFilter && (E.minFilter = k(q.minFilter, FD));
                void 0 !== q.magFilter && (E.magFilter = k(q.magFilter, FD));
                void 0 !== q.anisotropy && (E.anisotropy = q.anisotropy);
                void 0 !== q.flipY && (E.flipY = q.flipY);
                void 0 !== q.premultiplyAlpha && (E.premultiplyAlpha = q.premultiplyAlpha);
                void 0 !== q.unpackAlignment && (E.unpackAlignment = q.unpackAlignment);
                l[q.uuid] = E
            }
        return l
    },
    parseObject: function(d, e, k) {
        function l(H) {
            void 0 === e[H] && console.warn("THREE.ObjectLoader: Undefined geometry", H);
            return e[H]
        }
        function m(H) {
            if (void 0 !== H) {
                if (Array.isArray(H)) {
                    for (var M = [], O = 0, Q = H.length; O < Q; O++) {
                        var R = H[O];
                        void 0 === k[R] && console.warn("THREE.ObjectLoader: Undefined material", R);
                        M.push(k[R])
                    }
                    return M
                }
                void 0 === k[H] && console.warn("THREE.ObjectLoader: Undefined material", H);
                return k[H]
            }
        }
        switch (d.type) {
        case "Scene":
            var n = new sj;
            void 0 !== d.background && Number.isInteger(d.background) && (n.background = new tc(d.background));
            void 0 !== d.fog && ("Fog" === d.fog.type ? n.fog = new Lz(d.fog.color,d.fog.near,d.fog.far) : "FogExp2" === d.fog.type && (n.fog = new Vt(d.fog.color,d.fog.density)));
            break;
        case "PerspectiveCamera":
            n = new Qe(d.fov,d.aspect,d.near,d.far);
            void 0 !== d.focus && (n.focus = d.focus);
            void 0 !== d.zoom && (n.zoom = d.zoom);
            void 0 !== d.filmGauge && (n.filmGauge = d.filmGauge);
            void 0 !== d.filmOffset && (n.filmOffset = d.filmOffset);
            void 0 !== d.view && (n.view = Object.assign({}, d.view));
            break;
        case "OrthographicCamera":
            n = new Si(d.left,d.right,d.top,d.bottom,d.near,d.far);
            void 0 !== d.zoom && (n.zoom = d.zoom);
            void 0 !== d.view && (n.view = Object.assign({}, d.view));
            break;
        case "AmbientLight":
            n = new vu(d.color,d.intensity);
            break;
        case "DirectionalLight":
            n = new tm(d.color,d.intensity);
            break;
        case "PointLight":
            n = new Ri(d.color,d.intensity,d.distance,d.decay);
            break;
        case "RectAreaLight":
            n = new uR(d.color,d.intensity,d.width,d.height);
            break;
        case "SpotLight":
            n = new Qi(d.color,d.intensity,d.distance,d.angle,d.penumbra,d.decay);
            break;
        case "HemisphereLight":
            n = new uu(d.color,d.groundColor,d.intensity);
            break;
        case "LightProbe":
            n = (new qi).qb(d);
            break;
        case "SkinnedMesh":
            console.warn("THREE.ObjectLoader.parseObject() does not support SkinnedMesh yet.");
        case "Mesh":
            n = l(d.geometry);
            var q = m(d.material);
            n = new vc(n,q);
            break;
        case "InstancedMesh":
            n = l(d.geometry);
            q = m(d.material);
            var E = d.instanceMatrix;
            n = new Oz(n,q,d.count);
            n.instanceMatrix = new mc(new Float32Array(E.array),16);
            break;
        case "LOD":
            n = new Nz;
            break;
        case "Line":
            n = new hf(l(d.geometry),m(d.material),d.mode);
            break;
        case "LineLoop":
            n = new Zt(l(d.geometry),m(d.material));
            break;
        case "LineSegments":
            n = new rf(l(d.geometry),m(d.material));
            break;
        case "PointCloud":
        case "Points":
            n = new tq(l(d.geometry),m(d.material));
            break;
        case "Sprite":
            n = new Wt(m(d.material));
            break;
        case "Group":
            n = new uq;
            break;
        default:
            n = new Ec
        }
        n.uuid = d.uuid;
        void 0 !== d.name && (n.name = d.name);
        void 0 !== d.matrix ? (n.matrix.fromArray(d.matrix),
        void 0 !== d.matrixAutoUpdate && (n.matrixAutoUpdate = d.matrixAutoUpdate),
        n.matrixAutoUpdate && n.matrix.decompose(n.position, n.quaternion, n.scale)) : (void 0 !== d.position && n.position.fromArray(d.position),
        void 0 !== d.rotation && n.rotation.fromArray(d.rotation),
        void 0 !== d.quaternion && n.quaternion.fromArray(d.quaternion),
        void 0 !== d.scale && n.scale.fromArray(d.scale));
        void 0 !== d.castShadow && (n.castShadow = d.castShadow);
        void 0 !== d.receiveShadow && (n.receiveShadow = d.receiveShadow);
        d.shadow && (void 0 !== d.shadow.bias && (n.shadow.bias = d.shadow.bias),
        void 0 !== d.shadow.radius && (n.shadow.radius = d.shadow.radius),
        void 0 !== d.shadow.Td && n.shadow.Td.fromArray(d.shadow.Td),
        void 0 !== d.shadow.fa) && (n.shadow.fa = this.parseObject(d.shadow.fa));
        void 0 !== d.visible && (n.visible = d.visible);
        void 0 !== d.frustumCulled && (n.frustumCulled = d.frustumCulled);
        void 0 !== d.renderOrder && (n.renderOrder = d.renderOrder);
        void 0 !== d.userData && (n.userData = d.userData);
        void 0 !== d.layers && (n.layers.mask = d.layers);
        if (void 0 !== d.children)
            for (E = d.children,
            q = 0; q < E.length; q++)
                n.add(this.parseObject(E[q], e, k));
        if ("LOD" === d.type)
            for (void 0 !== d.autoUpdate && (n.autoUpdate = d.autoUpdate),
            d = d.levels,
            E = 0; E < d.length; E++) {
                q = d[E];
                var F = n.Lu("uuid", q.object);
                void 0 !== F && n.addLevel(F, q.distance)
            }
        return n
    }
});
BR = {
    Tza: Wo,
    Uxa: fq,
    Vxa: kq,
    pya: az,
    qya: Et,
    Dza: bz,
    Wxa: dq,
    Xxa: Dt
};
ED = {
    oza: Me,
    Rxa: Jf,
    Rya: Zn
};
FD = {
    Tya: Ee,
    Vya: im,
    Uya: qq,
    Mya: Zd,
    Oya: rq,
    Nya: Xl
}