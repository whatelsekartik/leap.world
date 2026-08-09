Gd();
Object.assign(AG.prototype, {
    c0: function(d) {
        var e = []
          , k = void 0;
        d = d.faces;
        for (var l = 0; l < d.length; l++) {
            var m = d[l];
            if (m.materialIndex !== k) {
                k = m.materialIndex;
                void 0 !== n && (n.count = 3 * l - n.start,
                e.push(n));
                var n = {
                    start: 3 * l,
                    materialIndex: k
                }
            }
        }
        void 0 !== n && (n.count = 3 * l - n.start,
        e.push(n));
        this.groups = e
    },
    xr: function(d) {
        var e = d.faces
          , k = d.vertices
          , l = d.faceVertexUvs
          , m = l[0] && l[0].length > 0
          , n = l[1] && l[1].length > 0
          , q = d.morphTargets
          , E = q.length;
        if (E > 0) {
            var F = [];
            for (var H = 0; H < E; H++)
                F[H] = {
                    name: q[H].name,
                    data: []
                };
            this.morphTargets.position = F
        }
        var M = d.morphNormals
          , O = M.length;
        if (O > 0) {
            var Q = [];
            for (H = 0; H < O; H++)
                Q[H] = {
                    name: M[H].name,
                    data: []
                };
            this.morphTargets.normal = Q
        }
        var R = d.skinIndices
          , S = d.skinWeights
          , W = R.length === k.length
          , ba = S.length === k.length;
        k.length > 0 && 0 === e.length && console.error("THREE.DirectGeometry: Faceless geometries are not supported.");
        for (H = 0; H < e.length; H++) {
            var ca = e[H];
            this.vertices.push(k[ca.a], k[ca.b], k[ca.c]);
            var fa = ca.vertexNormals;
            3 === fa.length ? this.normals.push(fa[0], fa[1], fa[2]) : (fa = ca.normal,
            this.normals.push(fa, fa, fa));
            fa = ca.vertexColors;
            3 === fa.length ? this.colors.push(fa[0], fa[1], fa[2]) : (fa = ca.color,
            this.colors.push(fa, fa, fa));
            !0 === m && (fa = l[0][H],
            void 0 !== fa ? this.uvs.push(fa[0], fa[1], fa[2]) : (console.warn("THREE.DirectGeometry.fromGeometry(): Undefined vertexUv ", H),
            this.uvs.push(new Cb, new Cb, new Cb)));
            !0 === n && (fa = l[1][H],
            void 0 !== fa ? this.MB.push(fa[0], fa[1], fa[2]) : (console.warn("THREE.DirectGeometry.fromGeometry(): Undefined vertexUv2 ", H),
            this.MB.push(new Cb, new Cb, new Cb)));
            for (fa = 0; fa < E; fa++) {
                var la = q[fa].vertices;
                F[fa].data.push(la[ca.a], la[ca.b], la[ca.c])
            }
            for (fa = 0; fa < O; fa++)
                la = M[fa].vertexNormals[H],
                Q[fa].data.push(la.a, la.b, la.c);
            W && this.skinIndices.push(R[ca.a], R[ca.b], R[ca.c]);
            ba && this.skinWeights.push(S[ca.a], S[ca.b], S[ca.c])
        }
        this.c0(d);
        this.Ch = d.Ch;
        this.kh = d.kh;
        this.al = d.al;
        this.zk = d.zk;
        this.Rj = d.Rj;
        null !== d.Z && (this.Z = d.Z.clone());
        null !== d.boundingBox && (this.boundingBox = d.boundingBox.clone());
        return this
    }
})