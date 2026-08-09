yi();
Ur();
Se();
je();
Oc();
dg();
Hd();
wd();
gD = new pa;
hD = new pa;
iD = new fc;
js = new tj;
ip = new Ye;
hf.prototype = Object.assign(Object.create(Ec.prototype), {
    constructor: hf,
    lp: !0,
    Uga: function() {
        var d = this.geometry;
        if (d.isBufferGeometry)
            if (null === d.index) {
                for (var e = d.attributes.position, k = [0], l = 1, m = e.count; l < m; l++)
                    gD.fromBufferAttribute(e, l - 1),
                    hD.fromBufferAttribute(e, l),
                    k[l] = k[l - 1],
                    k[l] += gD.distanceTo(hD);
                d.setAttribute("lineDistance", new yc(k,1))
            } else
                console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
        else if (d.isGeometry)
            for (e = d.vertices,
            k = d.lineDistances,
            k[0] = 0,
            l = 1,
            m = e.length; l < m; l++)
                k[l] = k[l - 1],
                k[l] += e[l - 1].distanceTo(e[l]);
        return this
    },
    raycast: function(d, e) {
        var k = this.geometry
          , l = this.H
          , m = d.params.Line.threshold;
        null === k.Z && k.La();
        ip.copy(k.Z);
        ip.applyMatrix4(l);
        ip.radius += m;
        if (!1 !== d.ray.cf(ip)) {
            iD.getInverse(l);
            js.copy(d.ray).applyMatrix4(iD);
            l = m / ((this.scale.x + this.scale.y + this.scale.z) / 3);
            l *= l;
            var n = new pa
              , q = new pa;
            m = new pa;
            var E = new pa
              , F = this && this.tma ? 2 : 1;
            if (k.isBufferGeometry) {
                var H = k.index
                  , M = k.attributes.position.array;
                if (null !== H) {
                    H = H.array;
                    k = 0;
                    for (var O = H.length - 1; k < O; k += F) {
                        var Q = H[k + 1];
                        n.fromArray(M, 3 * H[k]);
                        q.fromArray(M, 3 * Q);
                        Q = js.distanceSqToSegment(n, q, E, m);
                        Q > l || (E.applyMatrix4(this.H),
                        Q = d.ray.origin.distanceTo(E),
                        Q < d.near) || Q > d.far || e.push({
                            distance: Q,
                            point: m.clone().applyMatrix4(this.H),
                            index: k,
                            face: null,
                            faceIndex: null,
                            object: this
                        })
                    }
                } else
                    for (k = 0,
                    O = M.length / 3 - 1; k < O; k += F)
                        n.fromArray(M, 3 * k),
                        q.fromArray(M, 3 * k + 3),
                        Q = js.distanceSqToSegment(n, q, E, m),
                        Q > l || (E.applyMatrix4(this.H),
                        Q = d.ray.origin.distanceTo(E),
                        Q < d.near) || Q > d.far || e.push({
                            distance: Q,
                            point: m.clone().applyMatrix4(this.H),
                            index: k,
                            face: null,
                            faceIndex: null,
                            object: this
                        })
            } else if (k.isGeometry)
                for (n = k.vertices,
                q = n.length,
                k = 0; k < q - 1; k += F)
                    Q = js.distanceSqToSegment(n[k], n[k + 1], E, m),
                    Q > l || (E.applyMatrix4(this.H),
                    Q = d.ray.origin.distanceTo(E),
                    Q < d.near) || Q > d.far || e.push({
                        distance: Q,
                        point: m.clone().applyMatrix4(this.H),
                        index: k,
                        face: null,
                        faceIndex: null,
                        object: this
                    })
        }
    },
    updateMorphTargets: function() {
        var d = this.geometry;
        if (d.isBufferGeometry) {
            d = d.morphAttributes;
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
        } else
            d = d.morphTargets,
            void 0 !== d && d.length > 0 && console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")
    },
    clone: function() {
        return new this.constructor(this.geometry,this.material).copy(this)
    }
})