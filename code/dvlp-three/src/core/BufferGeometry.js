Oc();
Gh();
nl();
bk();
wd();
yi();
Y3();
je();
Se();
Qf();
we();
Dw();
({HO: dn, H8: Fw} = Tc);
BG = 1;
OC = "undefined" !== typeof Float16Array;
zi = new fc;
Gw = new Ec;
en = new pa;
Wg = new Xe;
bp = new Xe;
Bf = new pa;
qc.prototype = Object.assign({}, hg.prototype, {
    constructor: qc,
    isBufferGeometry: !0,
    ACa: function() {
        return this.index
    },
    setIndex: function(d) {
        if (Array.isArray(d)) {
            if (0 === d.length)
                var e = -1 / 0;
            else {
                e = d[0];
                for (let k = 1, l = d.length; k < l; ++k)
                    d[k] > e && (e = d[k])
            }
            this.index = new (e > 65535 ? Nn : Zl)(d,1)
        } else
            this.index = d
    },
    getAttribute: function(d) {
        return this.attributes[d]
    },
    setAttribute: function(d, e) {
        this.attributes[d] = e;
        return this
    },
    az: function(d) {
        delete this.attributes[d];
        return this
    },
    qg: function(d, e, k) {
        this.groups.push({
            start: d,
            count: e,
            materialIndex: void 0 !== k ? k : 0
        })
    },
    U_: function() {
        this.groups = []
    },
    SGa: function(d, e) {
        this.Jj.start = d;
        this.Jj.count = e
    },
    applyMatrix4: function(d) {
        var e = this.attributes.position;
        void 0 !== e && (e.applyMatrix4(d),
        e.needsUpdate = !0);
        e = this.attributes.normal;
        var k = this.attributes.tangent;
        if (e || k) {
            var l = (new Oe).getNormalMatrix(d);
            (new Oe).equals(l) || (void 0 !== e && (e.applyNormalMatrix(l),
            e.needsUpdate = !0),
            void 0 !== k && (k.transformDirection(d),
            k.needsUpdate = !0))
        }
        null !== this.boundingBox && this.Ra();
        null !== this.Z && this.La();
        return this
    },
    ts: function(d) {
        zi.oA(d);
        this.applyMatrix4(zi);
        return this
    },
    fB: function(d) {
        zi.YP(d);
        this.applyMatrix4(zi);
        return this
    },
    $R: function(d) {
        zi.FG(d);
        this.applyMatrix4(zi);
        return this
    },
    translate: function(d, e, k) {
        zi.rn(d, e, k);
        this.applyMatrix4(zi);
        return this
    },
    scale: function(d, e, k) {
        zi.GG(d, e, k);
        this.applyMatrix4(zi);
        return this
    },
    lookAt: function(d) {
        Gw.lookAt(d);
        Gw.Na();
        this.applyMatrix4(Gw.matrix);
        return this
    },
    center: function() {
        this.Ra();
        this.boundingBox.getCenter(en).negate();
        this.translate(en.x, en.y, en.z);
        return this
    },
    zs: function(d) {
        var e = d.geometry;
        if (d.np || d.lp) {
            d = new yc(3 * e.vertices.length,3);
            var k = new yc(3 * e.colors.length,3);
            this.setAttribute("position", d.mu(e.vertices));
            this.setAttribute("color", k.qN(e.colors));
            e.lineDistances && e.lineDistances.length === e.vertices.length && (d = new yc(e.lineDistances.length,1),
            this.setAttribute("lineDistance", d.h0(e.lineDistances)));
            null !== e.Z && (this.Z = e.Z.clone());
            null !== e.boundingBox && (this.boundingBox = e.boundingBox.clone())
        } else
            d.isMesh && e && e.isGeometry && this.xr(e);
        return this
    },
    yb: function(d) {
        for (var e = [], k = 0, l = d.length; k < l; k++) {
            var m = d[k];
            e.push(m.x, m.y, m.z || 0)
        }
        this.setAttribute("position", new yc(e,3));
        return this
    },
    Rwa: function() {
        var d = this.attributes
          , e = -7
          , k = 0;
        for (var l in d)
            k += d[l].version * (1 << (e += 7));
        this.zM = k
    },
    update: function(d, e) {
        if (this.zM !== this.v8) {
            this.v8 = this.zM;
            var k = this.attributes, l;
            for (l in k)
                d.update(k[l], e.ARRAY_BUFFER)
        }
    },
    CIa: function(d) {
        var e = d.geometry;
        if (d.isMesh) {
            var k = e.eW;
            !0 === e.dF && (k = void 0,
            e.dF = !1);
            if (void 0 === k)
                return this.xr(e);
            k.Ch = e.Ch;
            k.kh = e.kh;
            k.al = e.al;
            k.zk = e.zk;
            k.Rj = e.Rj;
            e.Ch = !1;
            e.kh = !1;
            e.al = !1;
            e.zk = !1;
            e.Rj = !1;
            e = k
        }
        !0 === e.Ch && (k = this.attributes.position,
        void 0 !== k && (k.mu(e.vertices),
        k.needsUpdate = !0),
        e.Ch = !1);
        !0 === e.kh && (k = this.attributes.normal,
        void 0 !== k && (k.mu(e.normals),
        k.needsUpdate = !0),
        e.kh = !1);
        !0 === e.al && (k = this.attributes.color,
        void 0 !== k && (k.qN(e.colors),
        k.needsUpdate = !0),
        e.al = !1);
        e.zk && (k = this.attributes.uv,
        void 0 !== k && (k.sN(e.uvs),
        k.needsUpdate = !0),
        e.zk = !1);
        e.CG && (k = this.attributes.lineDistance,
        void 0 !== k && (k.h0(e.lineDistances),
        k.needsUpdate = !0),
        e.CG = !1);
        e.Rj && (e.c0(d.geometry),
        this.groups = e.groups,
        e.Rj = !1);
        return this
    },
    xr: function(d) {
        d.eW = (new AG).xr(d);
        return this.gka(d.eW)
    },
    gka: function(d) {
        var e = new Float32Array(3 * d.vertices.length);
        this.setAttribute("position", new mc(e,3).mu(d.vertices));
        d.normals.length > 0 && (e = new Float32Array(3 * d.normals.length),
        this.setAttribute("normal", new mc(e,3).mu(d.normals)));
        d.colors.length > 0 && (e = new Float32Array(3 * d.colors.length),
        this.setAttribute("color", new mc(e,3).qN(d.colors)));
        d.uvs.length > 0 && (e = new Float32Array(2 * d.uvs.length),
        this.setAttribute("uv", new mc(e,2).sN(d.uvs)));
        d.MB.length > 0 && (e = new Float32Array(2 * d.MB.length),
        this.setAttribute("uv2", new mc(e,2).sN(d.MB)));
        this.groups = d.groups;
        d.OG || (d.OG = DW(d.morphTargets));
        d.OG.forEach(function(k, l) {
            for (var m = [], n = 0, q = k.length; n < q; n++) {
                var E = k[n]
                  , F = new yc(3 * E.data.length,3);
                F.name = E.name;
                m.push(F.mu(E.data))
            }
            this.morphAttributes[l] = m
        });
        d.skinIndices.length > 0 && (e = new yc(4 * d.skinIndices.length,4),
        this.setAttribute("skinIndex", e.i0(d.skinIndices)));
        d.skinWeights.length > 0 && (e = new yc(4 * d.skinWeights.length,4),
        this.setAttribute("skinWeight", e.i0(d.skinWeights)));
        null !== d.Z && (this.Z = d.Z.clone());
        null !== d.boundingBox && (this.boundingBox = d.boundingBox.clone());
        return this
    },
    Ra: function(d) {
        this.attributes.skinWeight && !d && false;
        null === this.boundingBox && (this.boundingBox = new Xe);
        var e = this.attributes.position
          , k = this.morphAttributes.position;
        if (void 0 !== e) {
            if (d ? this.boundingBox.mB(this.jj) : this.boundingBox.mB(e),
            k)
                for (d = 0,
                e = k.length; d < e; d++)
                    Wg.mB(k[d]),
                    this.morphTargetsRelative ? (Bf.addVectors(this.boundingBox.min, Wg.min),
                    this.boundingBox.Lj(Bf),
                    Bf.addVectors(this.boundingBox.max, Wg.max),
                    this.boundingBox.Lj(Bf)) : (this.boundingBox.Lj(Wg.min),
                    this.boundingBox.Lj(Wg.max))
        } else
            this.boundingBox.qn();
        k = this.boundingBox.min;
        d = this.boundingBox.max;
        (isNaN(k.x) || isNaN(k.y) || isNaN(k.z) || isNaN(d.x) || isNaN(d.y) || isNaN(d.z)) && console.error('THREE.BufferGeometry.computeBoundingBox: Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this)
    },
    La: function(d) {
        this.attributes.skinWeight && !d && false;
        null === this.Z && (this.Z = new Ye);
        var e = this.attributes.position
          , k = this.morphAttributes.position;
        if (e) {
            var l = e.array;
            e.Ee && OC && (l = new Float16Array(l.buffer));
            var m = this.Z.center;
            d ? Wg.copy(d) : Wg.mB(e);
            if (k) {
                d = 0;
                for (var n = k.length; d < n; d++) {
                    var q = k[d];
                    bp.mB(q);
                    this.morphTargetsRelative ? (Bf.addVectors(Wg.min, bp.min),
                    Wg.Lj(Bf),
                    Bf.addVectors(Wg.max, bp.max),
                    Wg.Lj(Bf)) : (Wg.Lj(bp.min),
                    Wg.Lj(bp.max))
                }
            }
            Wg.getCenter(m);
            var E = 0;
            if (e.Ee && !OC)
                for (d = 0,
                n = e.count; d < n; d++)
                    Bf.x = dn(l[3 * d]),
                    Bf.y = dn(l[3 * d + 1]),
                    Bf.z = dn(l[3 * d + 2]),
                    E = Math.max(E, m.distanceToSquared(Bf));
            else
                for (d = 0,
                n = e.count; d < n; d++)
                    Bf.x = l[3 * d],
                    Bf.y = l[3 * d + 1],
                    Bf.z = l[3 * d + 2],
                    E = Math.max(E, m.distanceToSquared(Bf));
            if (k)
                for (d = 0,
                n = k.length; d < n; d++) {
                    q = k[d];
                    l = this.morphTargetsRelative;
                    for (var F = 0, H = q.count; F < H; F++)
                        Bf.fromBufferAttribute(q, F),
                        l && (en.fromBufferAttribute(e, F),
                        Bf.add(en)),
                        E = Math.max(E, m.distanceToSquared(Bf))
                }
            this.Z.radius = Math.sqrt(E);
            isNaN(this.Z.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this)
        }
        return this.Z
    },
    Fm: function() {},
    computeVertexNormals: function() {
        if (this.attributes.normal && this.attributes.normal.Ee)
            throw Error("Cannot computeVertexNormals on HALF_FLOAT normals attribute. Delete normal attribute first.");
        var d = this.index
          , e = this.attributes;
        if (e.position) {
            var k = e.position.array;
            if (void 0 === e.normal)
                this.setAttribute("normal", new mc(new Float32Array(k.length),3));
            else
                for (var l = e.normal.array, m = 0, n = l.length; m < n; m++)
                    l[m] = 0;
            l = e.normal.array;
            var q = new pa;
            var E = new pa;
            var F = new pa;
            var H = new pa
              , M = new pa;
            if (d)
                for (q = d.array,
                m = 0,
                n = d.count; m < n; m += 3) {
                    d = 3 * q[m];
                    E = 3 * q[m + 1];
                    F = 3 * q[m + 2];
                    var O = k[E];
                    var Q = k[E + 1];
                    var R = k[E + 2];
                    H = k[F] - O;
                    M = k[F + 1] - Q;
                    var S = k[F + 2] - R;
                    O = k[d] - O;
                    Q = k[d + 1] - Q;
                    var W = k[d + 2] - R;
                    R = M * W - S * Q;
                    S = S * O - H * W;
                    H = H * Q - M * O;
                    l[d] += R;
                    l[d + 1] += S;
                    l[d + 2] += H;
                    l[E] += R;
                    l[E + 1] += S;
                    l[E + 2] += H;
                    l[F] += R;
                    l[F + 1] += S;
                    l[F + 2] += H
                }
            else
                for (m = 0,
                n = k.length; m < n; m += 9)
                    q.fromArray(k, m),
                    E.fromArray(k, m + 3),
                    F.fromArray(k, m + 6),
                    H.subVectors(F, E),
                    M.subVectors(q, E),
                    H.cross(M),
                    l[m] = H.x,
                    l[m + 1] = H.y,
                    l[m + 2] = H.z,
                    l[m + 3] = H.x,
                    l[m + 4] = H.y,
                    l[m + 5] = H.z,
                    l[m + 6] = H.x,
                    l[m + 7] = H.y,
                    l[m + 8] = H.z;
            qc.prototype.normalizeNormals.call(this);
            e.normal.needsUpdate = !0
        }
    },
    merge: function(d, e) {
        if (d && d.isBufferGeometry) {
            void 0 === e && (e = 0,
            console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));
            var k = this.attributes
              , l = this.attributes.position.count
              , m = []
              , n = [];
            this.index.array.forEach( (S, W) => {
                void 0 === n[S] ? n[S] = [W] : n[S].push(W)
            }
            );
            var q = [];
            d.index.array.forEach( (S, W) => {
                void 0 === q[S] ? q[S] = [W] : q[S].push(W)
            }
            );
            for (var E in k)
                if (void 0 !== d.attributes[E]) {
                    var F = k[E].array
                      , H = d.attributes[E]
                      , M = H.array
                      , O = H.itemSize * e;
                    H = Math.min(M.length, F.length - O);
                    for (var Q = 0; Q < H; Q++,
                    O++)
                        F[O] = M[Q]
                }
            this.groups.forEach(S => {
                var W = S.start
                  , ba = S.count
                  , ca = d.groups.find(wa => wa.materialIndex === S.materialIndex)
                  , fa = ca.start;
                ca = ca.count;
                for (var la = W + fa, Z = 0; Z < ba; Z++)
                    for (var ka = this.index.array[W + Z], qa = n[ka].length, ya = 0; ya < qa; ya++) {
                        var ja = n[ka][ya];
                        ja -= W;
                        m[la + ja] = ka
                    }
                for (Z = 0; Z < ca; Z++)
                    for (ka = d.index.array[fa + Z],
                    qa = q[ka].length,
                    ya = 0; ya < qa; ya++)
                        ja = q[ka][ya],
                        ja -= fa,
                        m[la + ba + ja] = ka + l
            }
            );
            e = this.groups;
            var R = d.groups;
            this.U_();
            e.forEach(S => {
                var W = R.find(ba => ba.materialIndex === S.materialIndex);
                this.qg(S.start + W.start, S.count + W.count, S.materialIndex)
            }
            );
            this.setIndex(m);
            return this
        }
        console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.", d)
    },
    normalizeNormals: function() {
        var d = this.attributes.normal
          , e = d.array;
        if (d.Ee) {
            var k = 0;
            for (d = d.array.length; k < d; k += 3) {
                var l = dn(e[k])
                  , m = dn(e[k + 1])
                  , n = dn(e[k + 2])
                  , q = 1 / Math.sqrt(l * l + m * m + n * n);
                e[k] = Fw(l * q);
                e[k + 1] = Fw(m * q);
                e[k + 2] = Fw(n * q)
            }
        } else
            for (k = 0,
            d = d.array.length; k < d; k += 3)
                l = e[k],
                m = e[k + 1],
                n = e[k + 2],
                q = 1 / Math.sqrt(l * l + m * m + n * n),
                e[k] = l * q,
                e[k + 1] = m * q,
                e[k + 2] = n * q
    },
    fIa: function() {
        function d(q, E, F, H) {
            q = Math.floor(q * k) + "_" + Math.floor(E * k) + "_" + Math.floor(F * k);
            void 0 === m[q] && (m[q] = l.length,
            l.push(H));
            return new mc(n,3,!1)
        }
        function e(q, E) {
            var F = q.attributes.position.array
              , H = F.length / 3 / 3
              , M = new (3 * H > 65536 ? Uint32Array : Uint16Array)(3 * H);
            for (let R = 0, S = H; R < S; R++)
                H = 9 * R,
                M[3 * R] = d(F[H], F[H + 1], F[H + 2], 3 * R),
                M[3 * R + 1] = d(F[H + 3], F[H + 4], F[H + 5], 3 * R + 1),
                M[3 * R + 2] = d(F[H + 6], F[H + 7], F[H + 8], 3 * R + 2);
            E.index = new mc(M,1);
            F = l.length;
            for (var R in q.attributes) {
                var O = q.attributes[R];
                M = new mc(new O.array.constructor(F * O.itemSize),O.itemSize);
                H = M.array;
                let S = O.array;
                switch (O.itemSize) {
                case 1:
                    for (let W = 0, ba = l.length; W < ba; W++)
                        H[W] = S[l[W]];
                    break;
                case 2:
                    for (let W = 0, ba = l.length; W < ba; W++) {
                        O = 2 * l[W];
                        var Q = 2 * W;
                        H[Q] = S[O];
                        H[Q + 1] = S[O + 1]
                    }
                    break;
                case 3:
                    for (let W = 0, ba = l.length; W < ba; W++)
                        O = 3 * l[W],
                        Q = 3 * W,
                        H[Q] = S[O],
                        H[Q + 1] = S[O + 1],
                        H[Q + 2] = S[O + 2];
                    break;
                case 4:
                    for (let W = 0, ba = l.length; W < ba; W++)
                        O = 4 * l[W],
                        Q = 4 * W,
                        H[Q] = S[O],
                        H[Q + 1] = S[O + 1],
                        H[Q + 2] = S[O + 2],
                        H[Q + 3] = S[O + 3]
                }
                E.attributes[R] = M
            }
            E.La();
            E.Ra();
            q.groups.forEach(R => {
                E.qg(R.start / 3, R.count / 3, R.materialIndex)
            }
            );
            m = {};
            l = []
        }
        var k = 0
          , l = []
          , m = {}
          , n = [];
        return function(q) {
            k = Math.pow(10, q || 6);
            q = new qc;
            e(this, q);
            return q
        }
    }(),
    EI: function() {
        function d(M, O) {
            var Q = M.array;
            M = M.itemSize;
            for (var R = new Q.constructor(O.length * M), S, W = 0, ba = 0, ca = O.length; ba < ca; ba++) {
                S = O[ba] * M;
                for (var fa = 0; fa < M; fa++)
                    R[W++] = Q[S++]
            }
            return new mc(R,M)
        }
        if (null === this.index)
            return console.warn("THREE.BufferGeometry.toNonIndexed(): Geometry is already non-indexed."),
            this;
        var e = new qc, k = this.index.array, l = this.attributes, m;
        for (m in l) {
            var n = l[m];
            n = d(n, k);
            e.setAttribute(m, n)
        }
        var q = this.morphAttributes;
        for (m in q) {
            var E = []
              , F = q[m];
            l = 0;
            for (var H = F.length; l < H; l++)
                n = F[l],
                n = d(n, k),
                E.push(n);
            e.morphAttributes[m] = E
        }
        e.morphTargetsRelative = this.morphTargetsRelative;
        k = this.groups;
        l = 0;
        for (m = k.length; l < m; l++)
            n = k[l],
            e.qg(n.start, n.count, n.materialIndex);
        return e
    },
    toJSON: function() {
        var d = {
            metadata: {
                version: 4.5,
                type: "BufferGeometry",
                generator: "BufferGeometry.toJSON"
            }
        };
        d.uuid = this.uuid;
        d.type = this.type;
        "" !== this.name && (d.name = this.name);
        Object.keys(this.userData).length > 0 && (d.userData = this.userData);
        if (void 0 !== this.parameters) {
            var e = this.parameters;
            for (H in e)
                void 0 !== e[H] && (d[H] = e[H]);
            return d
        }
        d.data = {
            attributes: {}
        };
        e = this.index;
        null !== e && (d.data.index = {
            type: e.array.constructor.name,
            array: Array.prototype.slice.call(e.array)
        });
        var k = this.attributes;
        for (H in k) {
            e = k[H];
            var l = e.toJSON();
            "" !== e.name && (l.name = e.name);
            d.data.attributes[H] = l
        }
        k = {};
        var m = !1;
        for (H in this.morphAttributes) {
            for (var n = this.morphAttributes[H], q = [], E = 0, F = n.length; E < F; E++)
                e = n[E],
                l = e.toJSON(),
                "" !== e.name && (l.name = e.name),
                q.push(l);
            q.length > 0 && (k[H] = q,
            m = !0)
        }
        m && (d.data.morphAttributes = k,
        d.data.morphTargetsRelative = this.morphTargetsRelative);
        var H = this.groups;
        H.length > 0 && (d.data.groups = JSON.parse(JSON.stringify(H)));
        H = this.Z;
        null !== H && (d.data.Z = {
            center: H.center.toArray(),
            radius: H.radius
        });
        return d
    },
    clone: function() {
        return (new qc).copy(this)
    },
    copy: function(d) {
        var e;
        this.index = null;
        this.attributes = {};
        this.morphAttributes = {};
        this.groups = [];
        this.Z = this.boundingBox = null;
        this.name = d.name;
        var k = d.index;
        null !== k && this.setIndex(k.clone());
        k = d.attributes;
        for (q in k)
            this.setAttribute(q, k[q].clone());
        var l = d.morphAttributes;
        for (q in l) {
            var m = []
              , n = l[q];
            k = 0;
            for (e = n.length; k < e; k++)
                m.push(n[k].clone());
            this.morphAttributes[q] = m
        }
        this.morphTargetsRelative = d.morphTargetsRelative;
        var q = d.groups;
        k = 0;
        for (e = q.length; k < e; k++)
            l = q[k],
            this.qg(l.start, l.count, l.materialIndex);
        q = d.boundingBox;
        null !== q && (this.boundingBox = q.clone());
        q = d.Z;
        null !== q && (this.Z = q.clone());
        this.Jj.start = d.Jj.start;
        this.Jj.count = d.Jj.count;
        this.userData = d.userData;
        return this
    },
    dispose: function() {
        this.dispatchEvent({
            type: "dispose"
        })
    },
    UBa: function(d) {
        for (var e = d.skeleton.bones, k = e.length, l = [], m = d.skeleton.boneInverses, n = 0; n < k; n++) {
            var q = e[n].H.elements
              , E = m[n].elements
              , F = q[0]
              , H = q[4]
              , M = q[8]
              , O = q[1]
              , Q = q[5]
              , R = q[9]
              , S = q[2]
              , W = q[6]
              , ba = q[10]
              , ca = E[0]
              , fa = E[4]
              , la = E[8]
              , Z = E[12]
              , ka = E[1]
              , qa = E[5]
              , ya = E[9]
              , ja = E[13]
              , wa = E[2]
              , xa = E[6]
              , va = E[10];
            E = E[14];
            l[n] = [F * ca + H * ka + M * wa, O * ca + Q * ka + R * wa, S * ca + W * ka + ba * wa, .01, F * fa + H * qa + M * xa, O * fa + Q * qa + R * xa, S * fa + W * qa + ba * xa, .01, F * la + H * ya + M * va, O * la + Q * ya + R * va, S * la + W * ya + ba * va, .01, F * Z + H * ja + M * E + q[12], O * Z + Q * ja + R * E + q[13], S * Z + W * ja + ba * E + q[14], 1]
        }
        n = this.attributes;
        e = n.skinIndex.array;
        k = n.skinWeight.array;
        m = n.position.array;
        q = this.index.array;
        n = d.bindMatrix.elements;
        F = n[0];
        H = n[1];
        M = n[2];
        O = n[4];
        Q = n[5];
        R = n[6];
        S = n[8];
        W = n[9];
        ba = n[10];
        ca = n[12];
        fa = n[13];
        la = n[14];
        n = d.bindMatrixInverse.elements;
        d = n[0];
        Z = n[1];
        ka = n[2];
        qa = n[4];
        ya = n[5];
        ja = n[6];
        wa = n[8];
        xa = n[9];
        va = n[10];
        E = n[12];
        var Ba = n[13]
          , Ja = n[14];
        null === this.jj && (this.jj = this.attributes.position.clone());
        var Ta = this.jj.array, Ia, eb, mb, sb;
        n = 0;
        for (Ia = this.index.count; n < Ia; n++) {
            var ub = q[n];
            var Ab = 3 * ub
              , $a = Ab + ub;
            var kb = m[Ab];
            var Ma = m[Ab + 1];
            var La = m[Ab + 2];
            ub = F * kb + O * Ma + S * La + ca;
            var ta = H * kb + Q * Ma + W * La + fa;
            kb = M * kb + R * Ma + ba * La + la;
            for (La = sb = mb = eb = 0; La < 4; La++)
                if (Ma = k[$a + La],
                0 !== Ma) {
                    var Ea = e[$a + La];
                    Ea = l[Ea];
                    eb += (Ea[0] * ub + Ea[4] * ta + Ea[8] * kb + Ea[12]) * Ma;
                    mb += (Ea[1] * ub + Ea[5] * ta + Ea[9] * kb + Ea[13]) * Ma;
                    sb += (Ea[2] * ub + Ea[6] * ta + Ea[10] * kb + Ea[14]) * Ma
                }
            Ta[Ab] = d * eb + qa * mb + wa * sb + E;
            Ta[Ab + 1] = Z * eb + ya * mb + xa * sb + Ba;
            Ta[Ab + 2] = ka * eb + ja * mb + va * sb + Ja
        }
    },
    mF: function(d) {
        var e = d.skeleton.bones
          , k = e.length
          , l = this.attributes;
        null === this.jj && (this.ioa = Array(16 * k).fill(1e-6),
        this.k8 = Array.from(l.skinWeight.array),
        this.Kv = Array.from(l.position.array),
        this.k8 = Array.from(l.skinWeight.array),
        this.Kv = Array.from(l.position.array),
        this.jj = {
            count: this.attributes.position.count,
            array: Array.from(this.attributes.position.array)
        });
        var m = this.jj.array;
        l = l.skinIndex.array;
        for (var n = this.k8, q = this.Kv, E = this.ioa, F = d.skeleton.boneInverses, H = 0; H < k; H++) {
            var M = e[H].H.elements
              , O = F[H].elements
              , Q = E
              , R = 16 * H
              , S = M[0]
              , W = M[1]
              , ba = M[2]
              , ca = M[4]
              , fa = M[5]
              , la = M[6]
              , Z = M[8]
              , ka = M[9]
              , qa = M[10]
              , ya = M[12]
              , ja = M[13];
            M = M[14];
            var wa = O[0]
              , xa = O[1]
              , va = O[2]
              , Ba = O[4]
              , Ja = O[5]
              , Ta = O[6]
              , Ia = O[8]
              , eb = O[9]
              , mb = O[10]
              , sb = O[12]
              , ub = O[13];
            O = O[14];
            Q[R + 0] = S * wa + ca * xa + Z * va;
            Q[R + 1] = W * wa + fa * xa + ka * va;
            Q[R + 2] = ba * wa + la * xa + qa * va;
            Q[R + 3] = 1e-9;
            Q[R + 4] = S * Ba + ca * Ja + Z * Ta;
            Q[R + 5] = W * Ba + fa * Ja + ka * Ta;
            Q[R + 6] = ba * Ba + la * Ja + qa * Ta;
            Q[R + 7] = 1e-9;
            Q[R + 8] = S * Ia + ca * eb + Z * mb;
            Q[R + 9] = W * Ia + fa * eb + ka * mb;
            Q[R + 10] = ba * Ia + la * eb + qa * mb;
            Q[R + 11] = 1e-9;
            Q[R + 12] = S * sb + ca * ub + Z * O + ya;
            Q[R + 13] = W * sb + fa * ub + ka * O + ja;
            Q[R + 14] = ba * sb + la * ub + qa * O + M;
            Q[R + 15] = 1.000000001
        }
        H = d.bindMatrix.elements;
        e = H[0];
        k = H[1];
        F = H[2];
        Q = H[4];
        R = H[5];
        S = H[6];
        W = H[8];
        ba = H[9];
        ca = H[10];
        fa = H[12];
        la = H[13];
        Z = H[14];
        H = d.bindMatrixInverse.elements;
        d = H[0];
        ka = H[1];
        qa = H[2];
        ya = H[4];
        ja = H[5];
        O = H[6];
        M = H[8];
        wa = H[9];
        xa = H[10];
        va = H[12];
        Ba = H[13];
        Ja = H[14];
        var Ab;
        H = 0;
        for (eb = q.length / 3; H < eb; H++) {
            mb = 3 * H;
            sb = mb + H;
            ub = q[mb];
            var $a = q[mb + 1];
            var kb = q[mb + 2];
            Ta = e * ub + Q * $a + W * kb + fa;
            Ia = k * ub + R * $a + ba * kb + la;
            ub = F * ub + S * $a + ca * kb + Z;
            var Ma = n[sb];
            $a = 16 * l[sb];
            kb = (E[$a] * Ta + E[$a + 4] * Ia + E[$a + 8] * ub + E[$a + 12]) * Ma;
            var La = (E[$a + 1] * Ta + E[$a + 5] * Ia + E[$a + 9] * ub + E[$a + 13]) * Ma;
            Ma = (E[$a + 2] * Ta + E[$a + 6] * Ia + E[$a + 10] * ub + E[$a + 14]) * Ma;
            (Ab = n[sb + 1]) > 1e-6 && ($a = 16 * l[sb + 1],
            kb += (E[$a] * Ta + E[$a + 4] * Ia + E[$a + 8] * ub + E[$a + 12]) * Ab,
            La += (E[$a + 1] * Ta + E[$a + 5] * Ia + E[$a + 9] * ub + E[$a + 13]) * Ab,
            Ma += (E[$a + 2] * Ta + E[$a + 6] * Ia + E[$a + 10] * ub + E[$a + 14]) * Ab);
            (Ab = n[sb + 2]) > 1e-6 && ($a = 16 * l[sb + 2],
            kb += (E[$a] * Ta + E[$a + 4] * Ia + E[$a + 8] * ub + E[$a + 12]) * Ab,
            La += (E[$a + 1] * Ta + E[$a + 5] * Ia + E[$a + 9] * ub + E[$a + 13]) * Ab,
            Ma += (E[$a + 2] * Ta + E[$a + 6] * Ia + E[$a + 10] * ub + E[$a + 14]) * Ab);
            (Ab = n[sb + 3]) > 1e-6 && ($a = 16 * l[sb + 3],
            kb += (E[$a] * Ta + E[$a + 4] * Ia + E[$a + 8] * ub + E[$a + 12]) * Ab,
            La += (E[$a + 1] * Ta + E[$a + 5] * Ia + E[$a + 9] * ub + E[$a + 13]) * Ab,
            Ma += (E[$a + 2] * Ta + E[$a + 6] * Ia + E[$a + 10] * ub + E[$a + 14]) * Ab);
            m[mb] = d * kb + ya * La + M * Ma + va;
            m[mb + 1] = ka * kb + ja * La + wa * Ma + Ba;
            m[mb + 2] = qa * kb + O * La + xa * Ma + Ja
        }
    },
    TBa: function(d) {
        for (var e = d.skeleton.bones.length, k = new Uint8Array(e), l = new pa, m = new fc, n = [], q = 0; q < e; q++)
            n[q] = new fc;
        e = this.attributes.skinIndex.array;
        var E = this.attributes.skinWeight.array
          , F = this.attributes.position.array
          , H = d.bindMatrix.elements
          , M = H[0]
          , O = H[1]
          , Q = H[2]
          , R = H[4]
          , S = H[5]
          , W = H[6]
          , ba = H[8]
          , ca = H[9]
          , fa = H[10]
          , la = H[12]
          , Z = H[13];
        H = H[14];
        q = d.bindMatrixInverse.elements;
        var ka = q[0]
          , qa = q[1]
          , ya = q[2]
          , ja = q[4]
          , wa = q[5]
          , xa = q[6]
          , va = q[8]
          , Ba = q[9]
          , Ja = q[10]
          , Ta = q[12]
          , Ia = q[13]
          , eb = q[14];
        q = this.attributes.position;
        var mb = d.skeleton.bones;
        d = d.skeleton.boneInverses;
        var sb = this.index.array;
        k.fill(0);
        null === this.jj && (this.jj = q.clone());
        var ub = this.jj.array, Ab, $a = 0, kb = 0, Ma = 0, La = 0, ta = 0, Ea = 0, Ya = 0, Ga = 0, Oa = 0, bb = 0, cb = 0, db = new fc;
        q = 0;
        for (Ab = this.index.count; q < Ab; q++) {
            var lb = sb[q]
              , Mb = 3 * lb;
            lb = Mb + lb;
            var Pb = e[lb];
            var Zb = e[lb + 1];
            var Hb = e[lb + 2];
            var Rb = e[lb + 3];
            var fb = E[lb];
            var qb = E[lb + 1];
            var Nb = E[lb + 2];
            var $b = E[lb + 3];
            var ec = !1;
            $a === Pb && kb === Zb && Ma === Hb && La === Rb && ta === fb && Ea === qb && Ya === Nb && Ga === $b && (ec = !0,
            cb++);
            ec || (cb = 0);
            $a = Pb;
            kb = Zb;
            Ma = Hb;
            La = Rb;
            ta = fb;
            Ea = qb;
            Ya = Nb;
            Ga = $b;
            Hb = F[Mb];
            Rb = F[Mb + 1];
            fb = F[Mb + 2];
            Pb = M * Hb + R * Rb + ba * fb + la;
            Zb = O * Hb + S * Rb + ca * fb + Z;
            Hb = Q * Hb + W * Rb + fa * fb + H;
            if (cb <= 9)
                for (qb = 0; qb < 4; qb++)
                    fb = E[lb + qb],
                    0 !== fb && (Rb = e[lb + qb],
                    Nb = n[Rb],
                    0 === k[Rb] && (k[Rb] = 1,
                    Nb.wg(mb[Rb].H, d[Rb])),
                    9 === cb) && (0 === qb ? (bb++,
                    db.copy(Nb).multiplyScalar(fb)) : db.multiply(m.copy(Nb).multiplyScalar(fb)));
            else
                Oa++;
            lb = db.elements;
            l.x = lb[0] * Pb + lb[4] * Zb + lb[8] * Hb + lb[12];
            l.y = lb[1] * Pb + lb[5] * Zb + lb[9] * Hb + lb[13];
            l.z = lb[2] * Pb + lb[6] * Zb + lb[10] * Hb + lb[14];
            ub[Mb] = ka * l.x + ja * l.y + va * l.z + Ta;
            ub[Mb + 1] = qa * l.x + wa * l.y + Ba * l.z + Ia;
            ub[Mb + 2] = ya * l.x + xa * l.y + Ja * l.z + eb
        }
        console.log(Oa, bb, this.index.count)
    }
})