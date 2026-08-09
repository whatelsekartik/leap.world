$i();
Oc();
PN();
Se();
bk();
rw();
FC();
Qf();
we();
uG = 0;
GC = new pa;
Ym = new Xc;
Ag = new fc;
Pr = new pa;
Zo = new pa;
QN = new pa;
RN = new Xc;
HC = new pa(1,0,0);
IC = new pa(0,1,0);
JC = new pa(0,0,1);
Ec.jJ = new pa(0,1,0);
Ec.v$ = !0;
Object.assign(Ec.prototype, hg.prototype, {
    constructor: Ec,
    Er: !0,
    gk: Tc.Tr,
    ZG: Tc.Tr,
    zy: function() {
        this.jy = this.HD && !this.SC && !this.UC && (this.wL || null === this.parent) && !this.vL
    },
    Lca: function() {
        return !this.gn && !this.Tz && "Object3D" !== this.type && !this.isBone && !this.nG && !this.pP
    },
    Sq: function() {
        if (!this.objectMatrices) {
            var d = new ArrayBuffer(1292);
            this.objectMatrices = new Float32Array(d,0,18);
            this.vectorPack = new Float32Array(d,72,273);
            this.modelMatrices4 = new Float32Array(d,1164,32);
            this.modelMatrices4[15] = 1;
            this.matrixWorldInverse = new fc;
            Object.defineProperties(this, {
                modelViewOffset: {
                    value: new pa
                },
                normalMatrix: {
                    value: new Oe(!0)
                }
            })
        }
    },
    applyMatrix4: function(d) {
        this.matrixAutoUpdate && this.Na();
        this.matrix.premultiply(d);
        this.matrix.decompose(this.position, this.quaternion, this.Re)
    },
    Cz: function() {
        this.matrixWorldInverse || (this.matrixWorldInverse = new fc);
        this.matrixWorldInverse.version !== this.H.version && (this.matrixWorldInverse.version = this.H.version,
        this.matrixWorldInverse.getInverse(this.H));
        return this.matrixWorldInverse
    },
    applyQuaternion: function(d) {
        this.quaternion.premultiply(d);
        return this
    },
    SZ: function(d) {
        this.position.set(...d.position);
        this.quaternion._x = d.quaternion[0];
        this.quaternion._y = d.quaternion[1];
        this.quaternion._z = d.quaternion[2];
        this.quaternion._w = d.quaternion[3];
        this.Re.set(...d.scale);
        this.matrix.compose(this.position, this.quaternion, this.Re);
        this.matrix.incrementVersion();
        this.parent ? this.Nl() : (this.H.copy(this.matrix),
        this.H.incrementVersion())
    },
    Zi: function() {
        if (this.Fr())
            return !1;
        for (var d = this.parent; null !== d && !d.Fr(); )
            d = d.parent;
        return d
    },
    Fr: function() {
        if (!this.parent)
            return !0
    },
    Ska: function() {
        return (this.Fr() ? this : this.Zi()).parent
    },
    kHa: function(d, e) {
        this.quaternion.ys(d, e)
    },
    qua: function(d) {
        this.quaternion.wi(d, !0)
    },
    lHa: function(d) {
        this.quaternion.Ef(d)
    },
    mHa: function(d) {
        this.quaternion.copy(d)
    },
    rotateOnAxis: function(d, e) {
        Ym.ys(d, e);
        this.quaternion.multiply(Ym);
        return this
    },
    wGa: function(d, e) {
        Ym.ys(d, e);
        this.quaternion.premultiply(Ym);
        return this
    },
    ts: function(d) {
        return this.rotateOnAxis(HC, d)
    },
    fB: function(d) {
        return this.rotateOnAxis(IC, d)
    },
    $R: function(d) {
        return this.rotateOnAxis(JC, d)
    },
    translateOnAxis: function(d, e) {
        GC.copy(d).applyQuaternion(this.quaternion);
        this.position.add(GC.multiplyScalar(e));
        return this
    },
    pIa: function(d) {
        return this.translateOnAxis(HC, d)
    },
    qIa: function(d) {
        return this.translateOnAxis(IC, d)
    },
    lT: function(d) {
        return this.translateOnAxis(JC, d)
    },
    Zj: function(d) {
        return d.applyMatrix4(this.H)
    },
    SIa: function(d) {
        return d.applyMatrix4(Ag.getInverse(this.H))
    },
    lookAt: function(d, e, k) {
        d.isVector3 ? Pr.copy(d) : Pr.set(d, e, k);
        d = this.parent;
        this.Mn(!0, !1);
        Zo.setFromMatrixPosition(this.H);
        this.pP || this.gn ? Ag.lookAt(Zo, Pr, this.up) : Ag.lookAt(Pr, Zo, this.up);
        this.quaternion.Ef(Ag);
        d && (Ag.qO(d.H),
        Ym.Ef(Ag),
        this.quaternion.premultiply(Ym.inverse()))
    },
    lga: function(d) {
        Ag.Ona(this.position, d);
        this.matrix.rN(Ag);
        this.H.rN(Ag);
        this.quaternion.Ef(Ag)
    },
    add: function(d) {
        if (!d.Er)
            throw Error("Bad object");
        var e = this.Zi() || this;
        d.sceneController && d.sceneController.scene.remove(d);
        this.matrix.incrementVersion();
        this.H.incrementVersion();
        if (arguments.length > 1) {
            for (e = 0; e < arguments.length; e++)
                this.add(arguments[e]);
            return this
        }
        if (d === this)
            return console.error("THREE.Object3D.add: object can't be added as a child of itself.", d),
            this;
        e.sceneController && e.sceneController.renderer.JT(e.sceneController.scene, d);
        if (d && d.Er) {
            null !== d.parent && d.parent.remove(d);
            d.parent = this;
            this.children.push(d);
            if (d.wl) {
                d.matrix = d.wl;
                d.rotation && (d.Ip.x = d.Ip.y = d.Ip.z = -9999999,
                d.yH = 2,
                d.Na());
                if (d.matrix === d.H)
                    throw Error("Matices not separate");
                d.wl = null
            }
            e.sceneController && e.sceneController.scene.children.includes(e) && (e.sceneController.scene.kM(d),
            e.sceneController.renderer.JT(e.sceneController.scene, d))
        } else
            console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", d);
        this.a7();
        return this
    },
    remove: function(d) {
        if (arguments.length > 1) {
            for (var e = 0; e < arguments.length; e++)
                this.remove(arguments[e]);
            return this
        }
        e = this.Zi() || this;
        var k = this.children.indexOf(d);
        -1 !== k && (e.sceneController && e.sceneController.scene.M6(d),
        d.parent = null,
        d.wl || (d.wl = d.matrix,
        d.matrix = d.H),
        this.children.splice(k, 1));
        this.a7();
        return this
    },
    cE: function(d) {
        this.Mn(!0, !1);
        Ag.getInverse(this.H);
        null !== d.parent && (d.parent.Mn(!0, !1),
        Ag.multiply(d.parent.H));
        d.applyMatrix4(Ag);
        d.Mn(!1, !1);
        this.add(d);
        return this
    },
    detach: function(d) {
        this.Mn(!0, !1);
        Ag.multiply(this.H);
        d.applyMatrix4(Ag);
        d.Mn(!1, !1);
        this.remove(d);
        return this
    },
    Z1: function(d) {
        return this.Lu("id", d)
    },
    Yi: function(d) {
        return this.Lu("name", d)
    },
    Ez: function(d) {
        var e = this.children.find(k => k.uuid === d);
        if (e)
            return e;
        for (let k = 0, l = this.children.length; k < l; k++)
            if (e = this.children[k].Ez(d),
            void 0 !== e)
                return e
    },
    Lu: function(d, e) {
        if (this[d] === e)
            return this;
        for (var k = 0, l = this.children.length; k < l; k++) {
            var m = this.children[k].Lu(d, e);
            if (void 0 !== m)
                return m
        }
    },
    he: function(d) {
        d.copy(this.position);
        this.parent && d.applyMatrix4(this.parent.H);
        return d
    },
    $Ca: function(d) {
        this.Nl();
        this.H.decompose(Zo, d, QN);
        return d
    },
    aDa: function(d) {
        this.Nl();
        this.H.decompose(Zo, RN, d);
        return d
    },
    getWorldDirection: function(d) {
        this.Nl();
        var e = this.H.elements;
        return d.set(e[8], e[9], e[10]).normalize()
    },
    raycast: function() {},
    traverse: function(d) {
        d(this);
        for (var e = this.children, k = 0, l = e.length; k < l; k++)
            e[k].traverse(d)
    },
    jwa: function(d) {
        if (!1 !== this.visible) {
            d(this);
            for (var e = this.children, k = 0, l = e.length; k < l; k++)
                e[k].jwa(d)
        }
    },
    iwa: function(d) {
        var e = this.parent;
        null !== e && (d(e),
        e.iwa(d))
    },
    zBa: function() {
        var d = this.Ip
          , e = this.position.x
          , k = this.position.y
          , l = this.position.z;
        return (d.x !== e || d.y !== k || d.z !== l) && (d.set(e, k, l),
        !0)
    },
    Na: function() {
        var d = this.Re
          , e = d.LB
          , k = this.quaternion
          , l = this.position
          , m = this.Ip
          , n = this.matrix
          , q = n.elements;
        false;
        var E = !1
          , F = l.x
          , H = l.y;
        l = l.z;
        m.x !== F | m.y !== H | m.z !== l && (m.x = F,
        m.y = H,
        m.z = l,
        q[12] = F,
        q[13] = H,
        q[14] = l,
        q[15] = 1,
        E = !0);
        m = !1;
        if (k._w !== this.yH)
            if (this.yH = k._w,
            F = Math.trunc(32768 * k._w),
            F !== this.d6)
                this.d6 = F,
                m = !0;
            else {
                F = this.Uqa;
                H = Math.trunc(2048 * this.rotation._x);
                l = Math.trunc(2048 * this.rotation._y);
                var M = Math.trunc(2048 * this.rotation._z);
                F.x === H && F.y === l && F.z === M || (F.x = H,
                F.y = l,
                F.z = M,
                m = !0)
            }
        F = this.cS !== d.version;
        if (E || m || F) {
            this.UC && null !== this.lP && (this.lP.kQ = !0);
            F && (this.cS = d.version,
            this.LB = e);
            if (m | F) {
                H = k._x;
                var O = k._y
                  , Q = k._z;
                m = k._w;
                var R = H + H;
                M = O + O;
                F = Q + Q;
                k = H * R;
                E = H * M;
                H *= F;
                l = O * M;
                O *= F;
                Q *= F;
                R *= m;
                M *= m;
                m *= F;
                q[0] = 1 - (l + Q);
                q[1] = E + m;
                q[2] = H - M;
                q[3] = 0;
                q[4] = E - m;
                q[5] = 1 - (k + Q);
                q[6] = O + R;
                q[7] = 0;
                q[8] = H + M;
                q[9] = O - R;
                q[10] = 1 - (k + l);
                q[11] = 0;
                e && (e = d.x,
                k = d.y,
                d = d.z,
                q[0] *= e,
                q[1] *= e,
                q[2] *= e,
                q[4] *= k,
                q[5] *= k,
                q[6] *= k,
                q[8] *= d,
                q[9] *= d,
                q[10] *= d)
            }
            q = n.version + 1;
            q > 99 && (q = 1);
            n.version = q;
            n.WI = 128 * q
        }
    },
    $: function() {
        if (null !== this.parent && this.isBone)
            return this.Iwa(),
            !0;
        for (var d = this.Nl(), e = this.children, k = 0, l = e.length; k < l; k++)
            e[k].$();
        return d
    },
    Iwa: function() {
        this.Nl();
        if (this.Em > 100) {
            (!(this.Em > 200) || this.Em > 300) && (this.Em = 0);
            this.gr || (this.gr = []);
            let l = 0;
            this.traverse(m => {
                m !== this && (this.gr[l] !== m && (this.gr[l] = m),
                l++)
            }
            );
            this.gr.length > l && (this.gr.length = l)
        }
        this.Em++;
        for (var d = this.gr, e = 0, k = d.length; e < k; e++)
            d[e].Nl()
    },
    a7: function() {
        for (var d = this; d; )
            d.Em < 200 && (d.Em = 0),
            d = d.parent
    },
    sT: function() {
        if (this.Md)
            this.uf.copy(this.Md.center).applyQuaternion(this.quaternion),
            this.rg = this.Md.radius * this.W1();
        else {
            let d = this.geometry.Z || this.geometry.La();
            this.uf.copy(d.center).applyMatrix4(this.H);
            this.rg = d.radius * this.W1()
        }
        this.Pf = 2 * this.rg;
        this.Ho = this.Pf * this.Pf * 2
    },
    W1: function() {
        return this.parent ? this.H.X1() : this.Re.rA
    },
    Mn: function(d, e) {
        e ? this.$() : this.Nl()
    },
    Nl: function() {
        this.matrixAutoUpdate && this.Na();
        var d = this.matrix.version;
        this.parent && (d += this.parent.H.WI);
        var e = !1
          , k = this.H;
        if (k.Ql !== d) {
            if (null === this.parent)
                this.matrix !== this.H && k.copy(this.matrix);
            else {
                false;
                k.wg(this.parent.H, this.matrix)
            }
            e = !0;
            k.incrementVersion();
            k.Ql = d
        }
        this.hg && this.k_ !== d && (this.k_ = d,
        this.sT());
        return e
    },
    DIa: function() {
        var d = this.matrix
          , e = this.H;
        if (this.parent) {
            var k = this.parent.H
              , l = this.position
              , m = this.quaternion
              , n = this.Re
              , q = d.elements
              , E = m._x
              , F = m._y
              , H = m._z
              , M = m._w
              , O = E + E
              , Q = F + F
              , R = H + H;
            m = E * O;
            var S = E * Q;
            E *= R;
            var W = F * Q;
            F *= R;
            H *= R;
            O *= M;
            Q *= M;
            M *= R;
            q[0] = 1 - (W + H);
            q[1] = S + M;
            q[2] = E - Q;
            q[3] = 0;
            q[4] = S - M;
            q[5] = 1 - (m + H);
            q[6] = F + O;
            q[7] = 0;
            q[8] = E + Q;
            q[9] = F - O;
            q[10] = 1 - (m + W);
            q[11] = 0;
            this.LB && (m = n.x,
            S = n.y,
            n = n.z,
            q[0] *= m,
            q[1] *= m,
            q[2] *= m,
            q[4] *= S,
            q[5] *= S,
            q[6] *= S,
            q[8] *= n,
            q[9] *= n,
            q[10] *= n);
            q[12] = l.x;
            q[13] = l.y;
            q[14] = l.z;
            q[15] = 1;
            e.Voa(k, d);
            l = e.version + 1;
            l > 99 && (l = 1);
            e.version = l;
            e.Ql = d.version + k.WI
        }
    },
    toJSON: function(d) {
        function e(M, O) {
            void 0 === M[O.uuid] && (M[O.uuid] = O.toJSON(d));
            return O.uuid
        }
        function k(M) {
            var O = [], Q;
            for (Q in M) {
                var R = M[Q];
                delete R.metadata;
                O.push(R)
            }
            return O
        }
        var l = void 0 === d || "string" === typeof d
          , m = {};
        l && (d = {
            geometries: {},
            materials: {},
            textures: {},
            images: {},
            shapes: {}
        },
        m.metadata = {
            version: 4.5,
            type: "Object",
            generator: "Object3D.toJSON"
        });
        var n = {};
        n.uuid = this.uuid;
        n.type = this.type;
        "" !== this.name && (n.name = this.name);
        !0 === this.castShadow && (n.castShadow = !0);
        !0 === this.receiveShadow && (n.receiveShadow = !0);
        !1 === this.visible && (n.visible = !1);
        !1 === this.frustumCulled && (n.frustumCulled = !1);
        0 !== this.renderOrder && (n.renderOrder = this.renderOrder);
        "{}" !== JSON.stringify(this.userData) && (n.userData = this.userData);
        n.matrix = this.matrix.toArray();
        !1 === this.matrixAutoUpdate && (n.matrixAutoUpdate = !1);
        this.eG && (n.type = "InstancedMesh",
        n.count = this.count,
        n.instanceMatrix = this.instanceMatrix.toJSON());
        if (this.isMesh || this.lp || this.np) {
            n.geometry = e(d.geometries, this.geometry);
            var q = this.geometry.parameters;
            if (void 0 !== q && void 0 !== q.shapes)
                if (q = q.shapes,
                Array.isArray(q))
                    for (var E = 0, F = q.length; E < F; E++)
                        e(d.shapes, q[E]);
                else
                    e(d.shapes, q)
        }
        if (void 0 !== this.material)
            if (Array.isArray(this.material)) {
                q = [];
                E = 0;
                for (F = this.material.length; E < F; E++)
                    q.push(e(d.materials, this.material[E]));
                n.material = q
            } else
                n.material = e(d.materials, this.material);
        if (this.children.length > 0)
            for (n.children = [],
            E = 0; E < this.children.length; E++)
                n.children.push(this.children[E].toJSON(d).object);
        if (l) {
            l = k(d.geometries);
            E = k(d.materials);
            F = k(d.textures);
            var H = k(d.images);
            q = k(d.shapes);
            l.length > 0 && (m.geometries = l);
            E.length > 0 && (m.materials = E);
            F.length > 0 && (m.textures = F);
            H.length > 0 && (m.images = H);
            q.length > 0 && (m.shapes = q)
        }
        m.object = n;
        return m
    },
    clone: function(d) {
        return (new this.constructor).copy(this, d)
    },
    copy: function(d, e) {
        void 0 === e && (e = !0);
        this.name = d.name;
        this.up.copy(d.up);
        this.position.copy(d.position);
        this.quaternion.copy(d.quaternion);
        this.scale.copy(d.scale);
        this.matrix.copy(d.matrix);
        this.H.copy(d.H);
        this.matrixAutoUpdate = d.matrixAutoUpdate;
        this.visible = d.visible;
        this.castShadow = d.castShadow;
        this.receiveShadow = d.receiveShadow;
        this.frustumCulled = d.frustumCulled;
        this.renderOrder = d.renderOrder;
        this.userData = JSON.parse(JSON.stringify(d.userData || {}));
        if (!0 === e)
            for (e = 0; e < d.children.length; e++)
                this.add(d.children[e].clone());
        return this
    }
})