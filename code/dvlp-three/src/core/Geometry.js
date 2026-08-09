bk();
Ew();
Qf();
yi();
nl();
Oc();
Se();
Gd();
Rd();
je();
we();
DG = 0;
Ai = new fc;
Hw = new Ec;
Yr = new pa;
td.prototype = Object.assign(Object.create(hg.prototype), {
    constructor: td,
    isGeometry: !0,
    applyMatrix4: function(d) {
        for (var e = (new Oe).getNormalMatrix(d), k = 0, l = this.vertices.length; k < l; k++)
            this.vertices[k].applyMatrix4(d);
        k = 0;
        for (l = this.faces.length; k < l; k++) {
            d = this.faces[k];
            d.normal.applyMatrix3(e).normalize();
            for (var m = 0, n = d.vertexNormals.length; m < n; m++)
                d.vertexNormals[m].applyMatrix3(e).normalize()
        }
        null !== this.boundingBox && this.Ra();
        null !== this.Z && this.La();
        this.kh = this.Ch = !0;
        return this
    },
    ts: function(d) {
        Ai.oA(d);
        this.applyMatrix4(Ai);
        return this
    },
    fB: function(d) {
        Ai.YP(d);
        this.applyMatrix4(Ai);
        return this
    },
    $R: function(d) {
        Ai.FG(d);
        this.applyMatrix4(Ai);
        return this
    },
    translate: function(d, e, k) {
        Ai.rn(d, e, k);
        this.applyMatrix4(Ai);
        return this
    },
    scale: function(d, e, k) {
        Ai.GG(d, e, k);
        this.applyMatrix4(Ai);
        return this
    },
    lookAt: function(d) {
        Hw.lookAt(d);
        Hw.Na();
        this.applyMatrix4(Hw.matrix);
        return this
    },
    De: function(d) {
        function e(R, S, W, ba) {
            var ca = void 0 === E ? [] : [k.colors[R].clone(), k.colors[S].clone(), k.colors[W].clone()]
              , fa = void 0 === q ? [] : [(new pa).fromArray(q, 3 * R), (new pa).fromArray(q, 3 * S), (new pa).fromArray(q, 3 * W)];
            ba = new Kn(R,S,W,fa,ca,ba);
            k.faces.push(ba);
            void 0 !== F && k.faceVertexUvs[0].push([(new Cb).fromArray(F, 2 * R), (new Cb).fromArray(F, 2 * S), (new Cb).fromArray(F, 2 * W)]);
            void 0 !== H && k.faceVertexUvs[1].push([(new Cb).fromArray(H, 2 * R), (new Cb).fromArray(H, 2 * S), (new Cb).fromArray(H, 2 * W)])
        }
        var k = this
          , l = d.index ? d.index.array : void 0
          , m = d.attributes;
        if (void 0 === m.position)
            return console.error("THREE.Geometry.fromBufferGeometry(): Position attribute required for conversion."),
            this;
        var n = m.position.array
          , q = void 0 !== m.normal ? m.normal.array : void 0
          , E = void 0 !== m.color ? m.color.array : void 0
          , F = void 0 !== m.uv ? m.uv.array : void 0
          , H = void 0 !== m.uv2 ? m.uv2.array : void 0;
        void 0 !== H && (this.faceVertexUvs[1] = []);
        for (m = 0; m < n.length; m += 3)
            k.vertices.push((new pa).fromArray(n, m)),
            void 0 !== E && k.colors.push((new tc).fromArray(E, m));
        var M = d.groups;
        if (M.length > 0)
            for (m = 0; m < M.length; m++) {
                n = M[m];
                var O = n.start
                  , Q = O;
                for (O += n.count; Q < O; Q += 3)
                    void 0 !== l ? e(l[Q], l[Q + 1], l[Q + 2], n.materialIndex) : e(Q, Q + 1, Q + 2, n.materialIndex)
            }
        else if (void 0 !== l)
            for (m = 0; m < l.length; m += 3)
                e(l[m], l[m + 1], l[m + 2]);
        else
            for (m = 0; m < n.length / 3; m += 3)
                e(m, m + 1, m + 2);
        this.Fm();
        null !== d.boundingBox && (this.boundingBox = d.boundingBox.clone());
        null !== d.Z && (this.Z = d.Z.clone());
        return this
    },
    center: function() {
        this.Ra();
        this.boundingBox.getCenter(Yr).negate();
        this.translate(Yr.x, Yr.y, Yr.z);
        return this
    },
    normalize: function() {
        this.La();
        var d = this.Z.center
          , e = this.Z.radius;
        e = 0 === e ? 1 : 1 / e;
        var k = new fc;
        k.set(e, 0, 0, -e * d.x, 0, e, 0, -e * d.y, 0, 0, e, -e * d.z, 0, 0, 0, 1);
        this.applyMatrix4(k);
        return this
    },
    Fm: function() {
        for (var d = new pa, e = new pa, k = 0, l = this.faces.length; k < l; k++) {
            var m = this.faces[k]
              , n = this.vertices[m.a]
              , q = this.vertices[m.b];
            d.subVectors(this.vertices[m.c], q);
            e.subVectors(n, q);
            d.cross(e);
            d.normalize();
            m.normal.copy(d)
        }
    },
    computeVertexNormals: function(d) {
        void 0 === d && (d = !0);
        var e;
        var k = Array(this.vertices.length);
        var l = 0;
        for (e = this.vertices.length; l < e; l++)
            k[l] = new pa;
        if (d) {
            var m = new pa
              , n = new pa;
            d = 0;
            for (l = this.faces.length; d < l; d++) {
                e = this.faces[d];
                var q = this.vertices[e.a];
                var E = this.vertices[e.b];
                var F = this.vertices[e.c];
                m.subVectors(F, E);
                n.subVectors(q, E);
                m.cross(n);
                k[e.a].add(m);
                k[e.b].add(m);
                k[e.c].add(m)
            }
        } else
            for (this.Fm(),
            d = 0,
            l = this.faces.length; d < l; d++)
                e = this.faces[d],
                k[e.a].add(e.normal),
                k[e.b].add(e.normal),
                k[e.c].add(e.normal);
        l = 0;
        for (e = this.vertices.length; l < e; l++)
            k[l].normalize();
        d = 0;
        for (l = this.faces.length; d < l; d++)
            e = this.faces[d],
            q = e.vertexNormals,
            3 === q.length ? (q[0].copy(k[e.a]),
            q[1].copy(k[e.b]),
            q[2].copy(k[e.c])) : (q[0] = k[e.a].clone(),
            q[1] = k[e.b].clone(),
            q[2] = k[e.c].clone());
        this.faces.length > 0 && (this.kh = !0)
    },
    gBa: function() {
        var d;
        this.Fm();
        var e = 0;
        for (d = this.faces.length; e < d; e++) {
            var k = this.faces[e];
            var l = k.vertexNormals;
            3 === l.length ? (l[0].copy(k.normal),
            l[1].copy(k.normal),
            l[2].copy(k.normal)) : (l[0] = k.normal.clone(),
            l[1] = k.normal.clone(),
            l[2] = k.normal.clone())
        }
        this.faces.length > 0 && (this.kh = !0)
    },
    hBa: function() {
        var d, e;
        var k = 0;
        for (e = this.faces.length; k < e; k++) {
            var l = this.faces[k];
            l.__originalFaceNormal ? l.__originalFaceNormal.copy(l.normal) : l.__originalFaceNormal = l.normal.clone();
            l.__originalVertexNormals || (l.__originalVertexNormals = []);
            var m = 0;
            for (d = l.vertexNormals.length; m < d; m++)
                l.__originalVertexNormals[m] ? l.__originalVertexNormals[m].copy(l.vertexNormals[m]) : l.__originalVertexNormals[m] = l.vertexNormals[m].clone()
        }
        var n = new td;
        n.faces = this.faces;
        m = 0;
        for (d = this.morphTargets.length; m < d; m++) {
            if (!this.morphNormals[m]) {
                this.morphNormals[m] = {};
                this.morphNormals[m].faceNormals = [];
                this.morphNormals[m].vertexNormals = [];
                l = this.morphNormals[m].faceNormals;
                var q = this.morphNormals[m].vertexNormals;
                k = 0;
                for (e = this.faces.length; k < e; k++) {
                    var E = new pa;
                    var F = {
                        a: new pa,
                        b: new pa,
                        c: new pa
                    };
                    l.push(E);
                    q.push(F)
                }
            }
            q = this.morphNormals[m];
            n.vertices = this.morphTargets[m].vertices;
            n.Fm();
            n.computeVertexNormals();
            k = 0;
            for (e = this.faces.length; k < e; k++)
                l = this.faces[k],
                E = q.faceNormals[k],
                F = q.vertexNormals[k],
                E.copy(l.normal),
                F.a.copy(l.vertexNormals[0]),
                F.b.copy(l.vertexNormals[1]),
                F.c.copy(l.vertexNormals[2])
        }
        k = 0;
        for (e = this.faces.length; k < e; k++)
            l = this.faces[k],
            l.normal = l.__originalFaceNormal,
            l.vertexNormals = l.__originalVertexNormals
    },
    Ra: function() {
        null === this.boundingBox && (this.boundingBox = new Xe);
        this.boundingBox.yb(this.vertices)
    },
    La: function() {
        null === this.Z && (this.Z = new Ye);
        this.Z.yb(this.vertices);
        return this.Z
    },
    merge: function(d, e, k) {
        if (d && d.isGeometry) {
            var l, m = this.vertices.length, n = this.vertices, q = d.vertices, E = this.faces, F = d.faces, H = this.colors, M = d.colors;
            void 0 === k && (k = 0);
            void 0 !== e && (l = (new Oe).getNormalMatrix(e));
            for (var O = 0, Q = q.length; O < Q; O++) {
                var R = q[O].clone();
                void 0 !== e && R.applyMatrix4(e);
                n.push(R)
            }
            O = 0;
            for (Q = M.length; O < Q; O++)
                H.push(M[O].clone());
            O = 0;
            for (Q = F.length; O < Q; O++) {
                q = F[O];
                var S = q.vertexNormals;
                M = q.vertexColors;
                H = new Kn(q.a + m,q.b + m,q.c + m);
                H.normal.copy(q.normal);
                void 0 !== l && H.normal.applyMatrix3(l).normalize();
                e = 0;
                for (n = S.length; e < n; e++)
                    R = S[e].clone(),
                    void 0 !== l && R.applyMatrix3(l).normalize(),
                    H.vertexNormals.push(R);
                H.color.copy(q.color);
                e = 0;
                for (n = M.length; e < n; e++)
                    R = M[e],
                    H.vertexColors.push(R.clone());
                H.materialIndex = q.materialIndex + k;
                E.push(H)
            }
            O = 0;
            for (Q = d.faceVertexUvs.length; O < Q; O++)
                for (k = d.faceVertexUvs[O],
                void 0 === this.faceVertexUvs[O] && (this.faceVertexUvs[O] = []),
                e = 0,
                n = k.length; e < n; e++) {
                    l = k[e];
                    m = [];
                    E = 0;
                    for (F = l.length; E < F; E++)
                        m.push(l[E].clone());
                    this.faceVertexUvs[O].push(m)
                }
        } else
            console.error("THREE.Geometry.merge(): geometry not an instance of THREE.Geometry.", d)
    },
    SEa: function(d) {
        d && d.isMesh ? (d.matrixAutoUpdate && d.Na(),
        this.merge(d.geometry, d.matrix)) : console.error("THREE.Geometry.mergeMesh(): mesh not an instance of THREE.Mesh.", d)
    },
    pd: function() {
        var d = {}, e = [], k = [], l;
        var m = 0;
        for (l = this.vertices.length; m < l; m++) {
            var n = this.vertices[m];
            n = Math.round(1e4 * n.x) + "_" + Math.round(1e4 * n.y) + "_" + Math.round(1e4 * n.z);
            void 0 === d[n] ? (d[n] = m,
            e.push(this.vertices[m]),
            k[m] = e.length - 1) : k[m] = k[d[n]]
        }
        d = [];
        m = 0;
        for (l = this.faces.length; m < l; m++) {
            n = this.faces[m];
            n.a = k[n.a];
            n.b = k[n.b];
            n.c = k[n.c];
            n = [n.a, n.b, n.c];
            for (var q = 0; q < 3; q++)
                if (n[q] === n[(q + 1) % 3]) {
                    d.push(m);
                    break
                }
        }
        for (m = d.length - 1; m >= 0; m--)
            for (n = d[m],
            this.faces.splice(n, 1),
            k = 0,
            l = this.faceVertexUvs.length; k < l; k++)
                this.faceVertexUvs[k].splice(n, 1);
        m = this.vertices.length - e.length;
        this.vertices = e;
        return m
    },
    yb: function(d) {
        this.vertices = [];
        for (var e = 0, k = d.length; e < k; e++) {
            var l = d[e];
            this.vertices.push(new pa(l.x,l.y,l.z || 0))
        }
        return this
    },
    HHa: function() {
        for (var d = this.faces, e = d.length, k = 0; k < e; k++)
            d[k].LK = k;
        d.sort(function(F, H) {
            return F.materialIndex - H.materialIndex
        });
        var l = this.faceVertexUvs[0], m = this.faceVertexUvs[1], n, q;
        l && l.length === e && (n = []);
        m && m.length === e && (q = []);
        for (k = 0; k < e; k++) {
            var E = d[k].LK;
            n && n.push(l[E]);
            q && q.push(m[E])
        }
        n && (this.faceVertexUvs[0] = n);
        q && (this.faceVertexUvs[1] = q)
    },
    toJSON: function() {
        function d(ka, qa, ya) {
            return ya ? ka | 1 << qa : ka & ~(1 << qa)
        }
        function e(ka) {
            var qa = ka.x.toString() + ka.y.toString() + ka.z.toString();
            if (void 0 !== H[qa])
                return H[qa];
            H[qa] = F.length / 3;
            F.push(ka.x, ka.y, ka.z);
            return H[qa]
        }
        function k(ka) {
            var qa = ka.r.toString() + ka.g.toString() + ka.b.toString();
            if (void 0 !== O[qa])
                return O[qa];
            O[qa] = M.length;
            M.push(ka.getHex());
            return O[qa]
        }
        function l(ka) {
            var qa = ka.x.toString() + ka.y.toString();
            if (void 0 !== R[qa])
                return R[qa];
            R[qa] = Q.length / 2;
            Q.push(ka.x, ka.y);
            return R[qa]
        }
        var m = {
            metadata: {
                version: 4.5,
                type: "Geometry",
                generator: "Geometry.toJSON"
            }
        };
        m.uuid = this.uuid;
        m.type = this.type;
        "" !== this.name && (m.name = this.name);
        if (void 0 !== this.parameters) {
            var n = this.parameters, q;
            for (q in n)
                void 0 !== n[q] && (m[q] = n[q]);
            return m
        }
        n = [];
        for (q = 0; q < this.vertices.length; q++) {
            var E = this.vertices[q];
            n.push(E.x, E.y, E.z)
        }
        E = [];
        var F = []
          , H = {}
          , M = []
          , O = {}
          , Q = []
          , R = {};
        for (q = 0; q < this.faces.length; q++) {
            var S = this.faces[q]
              , W = void 0 !== this.faceVertexUvs[0][q]
              , ba = S.normal.length() > 0
              , ca = S.vertexNormals.length > 0
              , fa = 1 !== S.color.r || 1 !== S.color.g || 1 !== S.color.b
              , la = S.vertexColors.length > 0
              , Z = 0;
            Z = d(Z, 0, 0);
            Z = d(Z, 1, !0);
            Z = d(Z, 2, !1);
            Z = d(Z, 3, W);
            Z = d(Z, 4, ba);
            Z = d(Z, 5, ca);
            Z = d(Z, 6, fa);
            Z = d(Z, 7, la);
            E.push(Z);
            E.push(S.a, S.b, S.c);
            E.push(S.materialIndex);
            W && (W = this.faceVertexUvs[0][q],
            E.push(l(W[0]), l(W[1]), l(W[2])));
            ba && E.push(e(S.normal));
            ca && (ba = S.vertexNormals,
            E.push(e(ba[0]), e(ba[1]), e(ba[2])));
            fa && E.push(k(S.color));
            la && (S = S.vertexColors,
            E.push(k(S[0]), k(S[1]), k(S[2])))
        }
        m.data = {};
        m.data.vertices = n;
        m.data.normals = F;
        M.length > 0 && (m.data.colors = M);
        Q.length > 0 && (m.data.uvs = [Q]);
        m.data.faces = E;
        return m
    },
    clone: function() {
        return (new td).copy(this)
    },
    copy: function(d) {
        var e, k, l;
        this.vertices = [];
        this.colors = [];
        this.faces = [];
        this.faceVertexUvs = [[]];
        this.morphTargets = [];
        this.morphNormals = [];
        this.skinWeights = [];
        this.skinIndices = [];
        this.lineDistances = [];
        this.Z = this.boundingBox = null;
        this.name = d.name;
        var m = d.vertices;
        var n = 0;
        for (e = m.length; n < e; n++)
            this.vertices.push(m[n].clone());
        m = d.colors;
        n = 0;
        for (e = m.length; n < e; n++)
            this.colors.push(m[n].clone());
        m = d.faces;
        n = 0;
        for (e = m.length; n < e; n++)
            this.faces.push(m[n].clone());
        n = 0;
        for (e = d.faceVertexUvs.length; n < e; n++) {
            var q = d.faceVertexUvs[n];
            void 0 === this.faceVertexUvs[n] && (this.faceVertexUvs[n] = []);
            m = 0;
            for (k = q.length; m < k; m++) {
                var E = q[m]
                  , F = [];
                var H = 0;
                for (l = E.length; H < l; H++)
                    F.push(E[H].clone());
                this.faceVertexUvs[n].push(F)
            }
        }
        H = d.morphTargets;
        n = 0;
        for (e = H.length; n < e; n++) {
            l = {};
            l.name = H[n].name;
            if (void 0 !== H[n].vertices)
                for (l.vertices = [],
                m = 0,
                k = H[n].vertices.length; m < k; m++)
                    l.vertices.push(H[n].vertices[m].clone());
            if (void 0 !== H[n].normals)
                for (l.normals = [],
                m = 0,
                k = H[n].normals.length; m < k; m++)
                    l.normals.push(H[n].normals[m].clone());
            this.morphTargets.push(l)
        }
        H = d.morphNormals;
        n = 0;
        for (e = H.length; n < e; n++) {
            l = {};
            if (void 0 !== H[n].vertexNormals)
                for (l.vertexNormals = [],
                m = 0,
                k = H[n].vertexNormals.length; m < k; m++)
                    q = H[n].vertexNormals[m],
                    E = {},
                    E.a = q.a.clone(),
                    E.b = q.b.clone(),
                    E.c = q.c.clone(),
                    l.vertexNormals.push(E);
            if (void 0 !== H[n].faceNormals)
                for (l.faceNormals = [],
                m = 0,
                k = H[n].faceNormals.length; m < k; m++)
                    l.faceNormals.push(H[n].faceNormals[m].clone());
            this.morphNormals.push(l)
        }
        m = d.skinWeights;
        n = 0;
        for (e = m.length; n < e; n++)
            this.skinWeights.push(m[n].clone());
        m = d.skinIndices;
        n = 0;
        for (e = m.length; n < e; n++)
            this.skinIndices.push(m[n].clone());
        m = d.lineDistances;
        n = 0;
        for (e = m.length; n < e; n++)
            this.lineDistances.push(m[n]);
        n = d.boundingBox;
        null !== n && (this.boundingBox = n.clone());
        n = d.Z;
        null !== n && (this.Z = n.clone());
        this.dF = d.dF;
        this.Ch = d.Ch;
        this.zk = d.zk;
        this.kh = d.kh;
        this.al = d.al;
        this.CG = d.CG;
        this.Rj = d.Rj;
        return this
    },
    dispose: function() {
        this.dispatchEvent({
            type: "dispose"
        })
    }
});
td.prototype.computeTangents = function() {}