wd();
Hd();
ZC();
$C();
Zc();
Gd();
Oc();
we();
Nf = {
    computeTangents: function(d) {
        function e(Ta, Ia, eb) {
            Q.fromArray(n, 3 * Ta);
            R.fromArray(n, 3 * Ia);
            S.fromArray(n, 3 * eb);
            W.fromArray(E, 2 * Ta);
            ba.fromArray(E, 2 * Ia);
            ca.fromArray(E, 2 * eb);
            R.sub(Q);
            S.sub(Q);
            ba.sub(W);
            ca.sub(W);
            var mb = 1 / (ba.x * ca.y - ca.x * ba.y);
            isFinite(mb) && (fa.copy(R).multiplyScalar(ca.y).addScaledVector(S, -ba.y).multiplyScalar(mb),
            la.copy(S).multiplyScalar(ba.x).addScaledVector(R, -ca.x).multiplyScalar(mb),
            M[Ta].add(fa),
            M[Ia].add(fa),
            M[eb].add(fa),
            O[Ta].add(la),
            O[Ia].add(la),
            O[eb].add(la))
        }
        function k(Ta) {
            wa.fromArray(q, 3 * Ta);
            xa.copy(wa);
            Ba = M[Ta];
            ya.copy(Ba);
            ya.sub(wa.multiplyScalar(wa.dot(Ba))).normalize();
            ja.crossVectors(xa, Ba);
            Ba = ja.dot(O[Ta]);
            Ba = Ba < 0 ? -1 : 1;
            H[4 * Ta] = ya.x;
            H[4 * Ta + 1] = ya.y;
            H[4 * Ta + 2] = ya.z;
            H[4 * Ta + 3] = Ba
        }
        var l = d.index
          , m = d.attributes;
        if (null === l || void 0 === m.position || void 0 === m.normal || void 0 === m.uv)
            console.error("THREE.BufferGeometryUtils: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
        else {
            l = l.array;
            var n = m.position.array
              , q = m.normal.array
              , E = m.uv.array
              , F = n.length / 3;
            void 0 === m.tangent && d.setAttribute("tangent", new mc(new Float32Array(4 * F),4));
            var H = m.tangent.array
              , M = []
              , O = [];
            for (m = 0; m < F; m++)
                M[m] = new pa,
                O[m] = new pa;
            var Q = new pa
              , R = new pa
              , S = new pa
              , W = new Cb
              , ba = new Cb
              , ca = new Cb
              , fa = new pa
              , la = new pa;
            d = d.groups;
            0 === d.length && (d = [{
                start: 0,
                count: l.length
            }]);
            m = 0;
            for (F = d.length; m < F; ++m) {
                var Z = d[m]
                  , ka = Z.start
                  , qa = Z.count;
                Z = ka;
                for (ka += qa; Z < ka; Z += 3)
                    e(l[Z + 0], l[Z + 1], l[Z + 2])
            }
            var ya = new pa, ja = new pa, wa = new pa, xa = new pa, Ba, Ba, Ba;
            m = 0;
            for (F = d.length; m < F; ++m)
                for (Z = d[m],
                ka = Z.start,
                qa = Z.count,
                Z = ka,
                ka += qa; Z < ka; Z += 3)
                    k(l[Z + 0]),
                    k(l[Z + 1]),
                    k(l[Z + 2])
        }
    },
    dj: function(d, e) {
        for (var k = null !== d[0].index, l = new Set(Object.keys(d[0].attributes)), m = new Set(Object.keys(d[0].morphAttributes)), n = {}, q = {}, E = d[0].morphTargetsRelative, F = new qc, H = 0, M = 0; M < d.length; ++M) {
            var O = d[M]
              , Q = 0;
            if (k !== (null !== O.index))
                return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index " + M + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),
                null;
            for (var R in O.attributes) {
                if (!l.has(R))
                    return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index " + M + '. All geometries must have compatible attributes; make sure "' + R + '" attribute exists among all geometries, or in none of them.'),
                    null;
                void 0 === n[R] && (n[R] = []);
                n[R].push(O.attributes[R]);
                Q++
            }
            if (Q !== l.size)
                return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index " + M + ". Make sure all geometries have the same number of attributes."),
                null;
            if (E !== O.morphTargetsRelative)
                return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index " + M + ". .morphTargetsRelative must be consistent throughout all geometries."),
                null;
            for (R in O.morphAttributes) {
                if (!m.has(R))
                    return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index " + M + ".  .morphAttributes must be consistent throughout all geometries."),
                    null;
                void 0 === q[R] && (q[R] = []);
                q[R].push(O.morphAttributes[R])
            }
            F.userData.tn = F.userData.tn || [];
            F.userData.tn.push(O.userData);
            if (e) {
                if (k)
                    O = O.index.count;
                else {
                    if (void 0 === O.attributes.position)
                        return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index " + M + ". The geometry must have either an index or a position attribute"),
                        null;
                    O = O.attributes.position.count
                }
                F.groups.push({
                    start: H,
                    count: O,
                    materialIndex: M
                });
                H += O
            }
        }
        if (k) {
            for (M = k = e = 0; M < d.length; ++M)
                e += d[M].index.array.length,
                k += d[M].attributes.position.count;
            Q = new (k > 65535 ? Uint32Array : Uint16Array)(e);
            for (M = l = k = 0; M < d.length; ++M) {
                m = d[M].index;
                E = m.array;
                H = Q.subarray(k, k + m.count).fill(l);
                e = 0;
                for (O = m.count; e < O; ++e)
                    H[e] += E[e];
                k += m.count;
                l += d[M].attributes.position.count
            }
            F.index = new mc(Q,1)
        }
        for (R in n) {
            M = this.r4(n[R]);
            if (!M)
                return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the " + R + " attribute."),
                null;
            F.setAttribute(R, M)
        }
        for (R in q) {
            n = q[R][0].length;
            if (0 === n)
                break;
            F.morphAttributes = F.morphAttributes || {};
            F.morphAttributes[R] = [];
            for (M = 0; M < n; ++M) {
                d = [];
                for (e = 0; e < q[R].length; ++e)
                    d.push(q[R][e][M]);
                d = this.r4(d);
                if (!d)
                    return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the " + R + " morphAttribute."),
                    null;
                F.morphAttributes[R].push(d)
            }
        }
        return F
    },
    r4: function(d) {
        for (var e, k, l, m = 0, n = 0; n < d.length; ++n) {
            var q = d[n];
            if (q.fG)
                return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. InterleavedBufferAttributes are not supported."),
                null;
            void 0 === e && (e = q.array.constructor);
            if (e !== q.array.constructor)
                return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),
                null;
            void 0 === k && (k = q.itemSize);
            if (k !== q.itemSize)
                return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),
                null;
            void 0 === l && (l = q.normalized);
            if (l !== q.normalized)
                return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),
                null;
            m += q.array.length
        }
        e = new e(m);
        for (n = m = 0; n < d.length; ++n) {
            q = d[n].array;
            for (var E = e.subarray(m, m + q.length), F = 0, H = q.length; F < H; F++)
                E[F] = q[F];
            m += d[n].array.length
        }
        return new mc(e,k,l)
    },
    uDa: function(d) {
        for (var e, k = 0, l = 0, m = 0, n = d.length; m < n; ++m) {
            var q = d[m];
            void 0 === e && (e = q.array.constructor);
            if (e !== q.array.constructor)
                return console.error("AttributeBuffers of different types cannot be interleaved"),
                null;
            k += q.array.length;
            l += q.itemSize
        }
        e = new sq(new e(k),l);
        k = 0;
        l = [];
        m = ["getX", "getY", "getZ", "getW"];
        var E = ["setX", "setY", "setZ", "setW"]
          , F = 0;
        for (n = d.length; F < n; F++) {
            q = d[F];
            var H = q.itemSize
              , M = q.count
              , O = new ao(e,H,k,q.normalized);
            l.push(O);
            k += H;
            for (var Q = 0; Q < M; Q++)
                for (var R = 0; R < H; R++)
                    O[E[R]](Q, q[m[R]](Q))
        }
        return l
    },
    QBa: function(d) {
        var e = 0, k;
        for (k in d.attributes) {
            var l = d.getAttribute(k);
            e += l.count * l.itemSize * l.array.BYTES_PER_ELEMENT
        }
        d = d.index;
        return e + (d ? d.count * d.itemSize * d.array.BYTES_PER_ELEMENT : 0)
    },
    pd: function(d, e) {
        e = Math.max(void 0 === e ? 1e-4 : e, Number.EPSILON);
        var k = {}
          , l = d.index
          , m = d.getAttribute("position")
          , n = (l || m).count
          , q = 0;
        m = Object.keys(d.attributes);
        for (var E = {}, F = {}, H = [], M = ["getX", "getY", "getZ", "getW"], O = 0, Q = m.length; O < Q; O++) {
            var R = m[O];
            E[R] = [];
            var S = d.morphAttributes[R];
            S && (F[R] = Array(S.length).fill().map( () => []))
        }
        var W = Math.pow(10, Math.log10(1 / e));
        for (O = 0; O < n; O++) {
            var ba = l ? l.Gb(O) : O
              , ca = "";
            e = 0;
            for (Q = m.length; e < Q; e++) {
                R = m[e];
                var fa = d.getAttribute(R)
                  , la = fa.itemSize;
                for (R = 0; R < la; R++)
                    ca += ~~(fa[M[R]](ba) * W) + ","
            }
            if (ca in k)
                H.push(k[ca]);
            else {
                e = 0;
                for (Q = m.length; e < Q; e++) {
                    R = m[e];
                    fa = d.getAttribute(R);
                    S = d.morphAttributes[R];
                    la = fa.itemSize;
                    var Z = E[R]
                      , ka = F[R];
                    for (R = 0; R < la; R++) {
                        var qa = M[R];
                        Z.push(fa[qa](ba));
                        if (S)
                            for (var ya = 0, ja = S.length; ya < ja; ya++)
                                ka[ya].push(S[ya][qa](ba))
                    }
                }
                k[ca] = q;
                H.push(q);
                q++
            }
        }
        k = d.clone();
        O = 0;
        for (Q = m.length; O < Q; O++)
            if (R = m[O],
            e = d.getAttribute(R),
            l = new e.array.constructor(E[R]),
            fa = new mc(l,e.itemSize,e.normalized),
            k.setAttribute(R, fa),
            R in F)
                for (e = 0; e < F[R].length; e++)
                    n = d.morphAttributes[R][e],
                    l = new n.array.constructor(F[R][e]),
                    l = new mc(l,n.itemSize,n.normalized),
                    k.morphAttributes[R][e] = l;
        k.setIndex(H);
        return k
    },
    hIa: function(d, e) {
        if (e === NN)
            return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),
            d;
        if (e === Mr || e === yC) {
            var k = d.index;
            if (null === k) {
                var l = [];
                k = d.getAttribute("position");
                if (void 0 === k)
                    return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),
                    d;
                for (var m = 0; m < k.count; m++)
                    l.push(m);
                d.setIndex(l);
                k = d.index
            }
            var n = k.count - 2;
            l = [];
            if (e === Mr)
                for (m = 1; m <= n; m++)
                    l.push(k.Gb(0)),
                    l.push(k.Gb(m)),
                    l.push(k.Gb(m + 1));
            else
                for (m = 0; m < n; m++)
                    m % 2 === 0 ? (l.push(k.Gb(m)),
                    l.push(k.Gb(m + 1)),
                    l.push(k.Gb(m + 2))) : (l.push(k.Gb(m + 2)),
                    l.push(k.Gb(m + 1)),
                    l.push(k.Gb(m)));
            l.length / 3 !== n && console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
            d = d.clone();
            d.setIndex(l);
            d.U_();
            return d
        }
        console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", e);
        return d
    },
    l5(d) {
        Object.keys(d).forEach(e => {
            var k = d[e];
            if ("skinIndex" === e)
                k.array.find(n => n > 255) || (d[e] = new $p(k.array,k.itemSize));
            else if (k.array instanceof Float32Array || k.array instanceof Uint16Array) {
                var l = k.array instanceof Uint16Array
                  , m = l ? k.array : Tc.tF(k.array);
                d[e] = new Nm(l ? m : m.buffer,k.itemSize,k.normalized)
            } else
                console.error(`Attribute ${e} is neither Float32Array nor Uint16Array (half float)`)
        }
        )
    },
    twa(d) {
        var e = ["position", "normal", "skinWeight"];
        Object.keys(d).forEach(k => {
            e.includes(k) && d[k].Ee && (d[k] = new mc(Tc.Sja(d[k].array),d[k].itemSize,d[k].normalized))
        }
        )
    }
}