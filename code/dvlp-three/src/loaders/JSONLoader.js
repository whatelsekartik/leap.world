eg();
ax();
lp();
Oc();
Gh();
Rd();
Gd();
Ew();
wf();
Hh();
ps();
Object.assign(YI.prototype, {
    load: function(d, e, k, l) {
        var m = this
          , n = this.BI && "string" === typeof this.BI ? this.BI : sl.rO(d)
          , q = new Qg(this.manager);
        q.tB(this.withCredentials);
        q.load(d, function(E) {
            E = JSON.parse(E);
            var F = E.metadata;
            if (void 0 !== F && (F = F.type,
            void 0 !== F) && "object" === F.toLowerCase()) {
                return console.error("THREE.JSONLoader: " + d + " should be loaded with THREE.ObjectLoader instead."),
                void 0
            }
            E = m.parse(E, n);
            e(E.geometry, E.materials)
        }, k, l)
    },
    nHa: function(d) {
        this.BI = d
    },
    parse: function() {
        return function(d, e) {
            void 0 !== d.data && (d = d.data);
            d.scale = void 0 !== d.scale ? 1 / d.scale : 1;
            var k = new td, l = d, m, n, q, E = l.faces;
            var F = l.vertices;
            var H = l.normals
              , M = l.colors;
            var O = l.scale;
            var Q = 0;
            if (void 0 !== l.uvs) {
                for (m = 0; m < l.uvs.length; m++)
                    l.uvs[m].length && Q++;
                for (m = 0; m < Q; m++)
                    k.faceVertexUvs[m] = []
            }
            var R = 0;
            for (q = F.length; R < q; )
                m = new pa,
                m.x = F[R++] * O,
                m.y = F[R++] * O,
                m.z = F[R++] * O,
                k.vertices.push(m);
            R = 0;
            for (q = E.length; R < q; ) {
                F = E[R++];
                var S = 1 & F;
                var W = 2 & F;
                m = 8 & F;
                var ba = 16 & F;
                var ca = 32 & F;
                O = 64 & F;
                F &= 128;
                if (S) {
                    S = new Kn;
                    S.a = E[R];
                    S.b = E[R + 1];
                    S.c = E[R + 3];
                    var fa = new Kn;
                    fa.a = E[R + 1];
                    fa.b = E[R + 2];
                    fa.c = E[R + 3];
                    R += 4;
                    W && (W = E[R++],
                    S.materialIndex = W,
                    fa.materialIndex = W);
                    W = k.faces.length;
                    if (m)
                        for (m = 0; m < Q; m++) {
                            var la = l.uvs[m];
                            k.faceVertexUvs[m][W] = [];
                            k.faceVertexUvs[m][W + 1] = [];
                            for (n = 0; n < 4; n++) {
                                var Z = E[R++];
                                var ka = la[2 * Z];
                                Z = la[2 * Z + 1];
                                ka = new Cb(ka,Z);
                                2 !== n && k.faceVertexUvs[m][W].push(ka);
                                0 !== n && k.faceVertexUvs[m][W + 1].push(ka)
                            }
                        }
                    ba && (ba = 3 * E[R++],
                    S.normal.set(H[ba++], H[ba++], H[ba]),
                    fa.normal.copy(S.normal));
                    if (ca)
                        for (m = 0; m < 4; m++)
                            ba = 3 * E[R++],
                            ca = new pa(H[ba++],H[ba++],H[ba]),
                            2 !== m && S.vertexNormals.push(ca),
                            0 !== m && fa.vertexNormals.push(ca);
                    O && (O = E[R++],
                    O = M[O],
                    S.color.setHex(O),
                    fa.color.setHex(O));
                    if (F)
                        for (m = 0; m < 4; m++)
                            O = E[R++],
                            O = M[O],
                            2 !== m && S.vertexColors.push(new tc(O)),
                            0 !== m && fa.vertexColors.push(new tc(O));
                    k.faces.push(S);
                    k.faces.push(fa)
                } else {
                    S = new Kn;
                    S.a = E[R++];
                    S.b = E[R++];
                    S.c = E[R++];
                    W && (W = E[R++],
                    S.materialIndex = W);
                    W = k.faces.length;
                    if (m)
                        for (m = 0; m < Q; m++)
                            for (la = l.uvs[m],
                            k.faceVertexUvs[m][W] = [],
                            n = 0; n < 3; n++)
                                Z = E[R++],
                                ka = la[2 * Z],
                                Z = la[2 * Z + 1],
                                ka = new Cb(ka,Z),
                                k.faceVertexUvs[m][W].push(ka);
                    ba && (ba = 3 * E[R++],
                    S.normal.set(H[ba++], H[ba++], H[ba]));
                    if (ca)
                        for (m = 0; m < 3; m++)
                            ba = 3 * E[R++],
                            ca = new pa(H[ba++],H[ba++],H[ba]),
                            S.vertexNormals.push(ca);
                    O && (O = E[R++],
                    S.color.setHex(M[O]));
                    if (F)
                        for (m = 0; m < 3; m++)
                            O = E[R++],
                            S.vertexColors.push(new tc(M[O]));
                    k.faces.push(S)
                }
            }
            l = d;
            R = void 0 !== l.influencesPerVertex ? l.influencesPerVertex : 2;
            if (l.skinWeights)
                for (q = 0,
                E = l.skinWeights.length; q < E; q += R)
                    k.skinWeights.push(new Le(l.skinWeights[q],R > 1 ? l.skinWeights[q + 1] : 0,R > 2 ? l.skinWeights[q + 2] : 0,R > 3 ? l.skinWeights[q + 3] : 0));
            if (l.skinIndices)
                for (q = 0,
                E = l.skinIndices.length; q < E; q += R)
                    k.skinIndices.push(new Le(l.skinIndices[q],R > 1 ? l.skinIndices[q + 1] : 0,R > 2 ? l.skinIndices[q + 2] : 0,R > 3 ? l.skinIndices[q + 3] : 0));
            k.bones = l.bones;
            k.bones && k.bones.length > 0 && (k.skinWeights.length !== k.skinIndices.length || k.skinIndices.length !== k.vertices.length) && console.warn("When skinning, number of vertices (" + k.vertices.length + "), skinIndices (" + k.skinIndices.length + "), and skinWeights (" + k.skinWeights.length + ") should match.");
            q = d;
            E = q.scale;
            if (void 0 !== q.morphTargets)
                for (l = 0,
                R = q.morphTargets.length; l < R; l++)
                    for (k.morphTargets[l] = {},
                    k.morphTargets[l].name = q.morphTargets[l].name,
                    k.morphTargets[l].vertices = [],
                    H = k.morphTargets[l].vertices,
                    M = q.morphTargets[l].vertices,
                    Q = 0,
                    F = M.length; Q < F; Q += 3)
                        O = new pa,
                        O.x = M[Q] * E,
                        O.y = M[Q + 1] * E,
                        O.z = M[Q + 2] * E,
                        H.push(O);
            if (void 0 !== q.morphColors && q.morphColors.length > 0)
                for (console.warn('THREE.JSONLoader: "morphColors" no longer supported. Using them as face colors.'),
                E = k.faces,
                q = q.morphColors[0].colors,
                l = 0,
                R = E.length; l < R; l++)
                    E[l].color.fromArray(q, 3 * l);
            q = d;
            l = [];
            R = [];
            void 0 !== q.animation && R.push(q.animation);
            void 0 !== q.animations && (q.animations.length ? R = R.concat(q.animations) : R.push(q.animations));
            for (q = 0; q < R.length; q++)
                (E = jh.$pa(R[q], k.bones)) && l.push(E);
            k.morphTargets && (R = jh.n$(k.morphTargets, 10),
            l = l.concat(R));
            l.length > 0 && (k.animations = l);
            k.Fm();
            k.La();
            if (void 0 === d.materials || 0 === d.materials.length)
                return {
                    geometry: k
                };
            d = re.prototype.initMaterials(d.materials, e, this.crossOrigin);
            return {
                geometry: k,
                materials: d
            }
        }
    }()
})