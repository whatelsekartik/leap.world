Oc();
Gd();
yi();
Ur();
Se();
je();
MC();
Ew();
Zc();
fj();
Hd();
PC();
gj = new tj;
cp = new Ye;
new pa;
new pa;
new pa;
new pa;
new pa;
new pa;
new pa;
new pa;
new pa;
QC = new Cb;
RC = new Cb;
SC = new Cb;
TC = new pa;
Xr = new pa;
Object.assign(vc.prototype, Ec.prototype, {
    constructor: vc,
    isMesh: !0,
    copy: function(d) {
        Ec.prototype.copy.call(this, d);
        this.Ya = d.Ya;
        void 0 !== d.morphTargetInfluences && (this.morphTargetInfluences = d.morphTargetInfluences.slice());
        void 0 !== d.morphTargetDictionary && (this.morphTargetDictionary = Object.assign({}, d.morphTargetDictionary));
        return this
    },
    updateMorphTargets: function() {
        var d = this.geometry.morphAttributes;
        var e = Object.keys(d);
        if (e.length > 0) {
            var k = d[e[0]];
            if (void 0 !== k)
                for (this.morphTargetInfluences = [],
                this.morphTargetDictionary = {},
                d = 0,
                e = k.length; d < e; d++) {
                    var l = k[d].name || String(d);
                    this.morphTargetInfluences.push(0);
                    this.morphTargetDictionary[l] = d
                }
        }
    },
    raycast: function(d, e) {
        var k = this.geometry
          , l = this.material
          , m = this.H;
        if (void 0 !== l && (null === k.Z && k.La(),
        cp.copy(k.Z).ZD(m, Math.max(this.scale.x, this.scale.y, this.scale.z)),
        !(d.ray.origin.distanceToSquared(cp.center) - cp.radius * cp.radius > d.far * d.far)) && !1 !== d.ray.cf(cp) && (gj.copy(d.ray).applyMatrix4(this.Cz()),
        m = k.boundingBox,
        null === k.boundingBox || !1 !== gj.zf(m)))
            if (k.attributes.position.Ee && "undefined" === typeof Float16Array)
                console.warn("Cannot raycast Float16BufferAttribute without Float16Array support!");
            else {
                m = gj.origin.x;
                var n = gj.origin.y
                  , q = gj.origin.z
                  , E = gj.direction.x
                  , F = gj.direction.y
                  , H = gj.direction.z
                  , M = d.near
                  , O = d.far;
                if (k.isBufferGeometry) {
                    var Q = k.index
                      , R = k.attributes.position
                      , S = k.attributes.position.Ee && "undefined" !== typeof Float16Array ? new Float16Array(k.attributes.position.array.buffer) : k.attributes.position.array
                      , W = k.attributes.uv && (k.attributes.uv.Ee && "undefined" !== typeof Float16Array ? new Float16Array(k.attributes.uv.array.buffer) : k.attributes.uv.array);
                    d = k.groups;
                    var ba = k.Jj, ca;
                    if (null !== Q) {
                        var fa = Q.array;
                        if (Array.isArray(l))
                            for (Q = 0,
                            R = d.length; Q < R; Q++) {
                                var la = d[Q];
                                k = l[la.materialIndex];
                                let ya = k.side;
                                k = Math.max(la.start, ba.start);
                                var Z = Math.min(la.start + la.count, ba.start + ba.count);
                                var ka = k;
                                for (ca = Z; ka < ca; ka += 3) {
                                    k = fa[ka];
                                    Z = fa[ka + 1];
                                    var qa = fa[ka + 2];
                                    (k = aq(ya, m, n, q, E, F, H, M, O, S, W, k, Z, qa)) && (k.faceIndex = Math.floor(ka / 3),
                                    k.materialIndex = la.materialIndex,
                                    e.push(k))
                                }
                            }
                        else
                            for (k = Math.max(0, ba.start),
                            Z = Math.min(Q.count, ba.start + ba.count),
                            l = l.side,
                            Q = k,
                            R = Z; Q < R; Q += 3)
                                (k = fa[Q],
                                Z = fa[Q + 1],
                                qa = fa[Q + 2],
                                k = aq(l, m, n, q, E, F, H, M, O, S, W, k, Z, qa)) && (k.faceIndex = Math.floor(Q / 3),
                                e.push(k))
                    } else if (void 0 !== R)
                        if (Array.isArray(l))
                            for (Q = 0,
                            R = d.length; Q < R; Q++)
                                for (la = d[Q],
                                k = l[la.materialIndex],
                                fa = k.side,
                                k = Math.max(la.start, ba.start),
                                Z = Math.min(la.start + la.count, ba.start + ba.count),
                                ka = k,
                                ca = Z; ka < ca; ka += 3)
                                    (k = ka,
                                    Z = ka + 1,
                                    qa = ka + 2,
                                    k = aq(fa, m, n, q, E, F, H, M, O, S, W, k, Z, qa)) && (k.faceIndex = Math.floor(ka / 3),
                                    k.materialIndex = la.materialIndex,
                                    e.push(k));
                        else
                            for (k = Math.max(0, ba.start),
                            Z = Math.min(R.count, ba.start + ba.count),
                            l = l.side,
                            Q = k,
                            R = Z; Q < R; Q += 3)
                                (k = Q,
                                Z = Q + 1,
                                qa = Q + 2,
                                k = aq(l, m, n, q, E, F, H, M, O, S, W, k, Z, qa)) && (k.faceIndex = Math.floor(Q / 3),
                                e.push(k))
                } else if (k.isGeometry)
                    for (console.warn("Don't cast rays on classic geometry"),
                    m = Array.isArray(l),
                    n = k.vertices,
                    q = k.faces,
                    k = k.faceVertexUvs[0],
                    k.length > 0 && (ba = k),
                    M = 0,
                    O = q.length; M < O; M++)
                        Q = q[M],
                        k = m ? l[Q.materialIndex] : l,
                        void 0 !== k && (E = n[Q.a],
                        F = n[Q.b],
                        H = n[Q.c],
                        R = k,
                        k = d,
                        fa = gj,
                        la = E,
                        Z = F,
                        qa = H,
                        ka = TC,
                        k = null === (R.side === te ? fa.intersectTriangle(qa, Z, la, !0, ka) : fa.intersectTriangle(la, Z, qa, R.side !== Ud, ka)) || (Xr.copy(ka),
                        Xr.applyMatrix4(this.H),
                        R = k.ray.origin.distanceToSquared(Xr),
                        R < k.near * k.near) || R > k.far * k.far ? null : {
                            distanceSq: R,
                            point: Xr.clone(),
                            object: this
                        },
                        k) && (ba && ba[M] && (R = ba[M],
                        QC.copy(R[0]),
                        RC.copy(R[1]),
                        SC.copy(R[2]),
                        k.uv = ah.Gz(TC, E, F, H, QC, RC, SC, new Cb)),
                        k.face = Q,
                        k.faceIndex = M,
                        e.push(k));
                e.length && (e.sort(EW),
                Jy(e, this, S, W))
            }
    },
    clone: function() {
        return new this.constructor(this.geometry,this.material).copy(this)
    }
});
vc.prototype.Ska = function() {
    return (this.Fr() ? this : this.Zi()).parent
}
;
vc.prototype.OA = function() {
    var d = null;
    this.Fr() || (d = this.Zi(),
    d = {
        position: d.position.toArray(),
        quaternion: d.quaternion.toArray(),
        scale: d.scale.toArray(),
        name: d.name
    });
    var e = {
        uuid: this.uuid,
        modelClass: this.modelClass,
        position: this.position.toArray(),
        quaternion: this.quaternion.toArray(),
        scale: this.scale.toArray(),
        name: this.name
    };
    d && (e.root = d);
    return e
}
;
(function() {
    var d = new Ye;
    return function(e) {
        var k = this.geometry;
        null === k.Z && k.La();
        d.copy(k.Z);
        d.applyMatrix4(this.H);
        return e.ray.cf(d)
    }
}
)();
vc.prototype.t6 = function() {
    var d = new tj
      , e = new pa;
    return function(k, l) {
        var m = l || new pa;
        l = this.geometry;
        var n = k.far * k.far;
        null === l.Z && l.La();
        var q = this.parent ? this.he(e) : this.position;
        q = k.ray.ZE(q) - l.Z.radius * l.Z.radius;
        if (!(q > 0 && q > n || (d.copy(k.ray).applyMatrix4(this.Cz()),
        null === l.boundingBox && l.Ra(),
        k = d.d3(this.geometry.boundingBox, m),
        null === k) || (m = d.origin.distanceToSquared(k),
        m > n && !l.boundingBox.Mo(d.origin))))
            return k.distanceSq = m,
            k
    }
}()