yi();
Ur();
Se();
je();
Oc();
kD();
Hd();
lD = new fc;
$t = new tj;
jp = new Ye;
ns = new pa;
tq.prototype = Object.assign(Object.create(Ec.prototype), {
    constructor: tq,
    np: !0,
    raycast: function(d, e) {
        var k = this.geometry
          , l = this.H
          , m = d.params.Points.threshold;
        null === k.Z && k.La();
        jp.copy(k.Z);
        jp.applyMatrix4(l);
        jp.radius += m;
        if (!1 !== d.ray.cf(jp))
            if (lD.getInverse(l),
            $t.copy(d.ray).applyMatrix4(lD),
            m /= (this.scale.x + this.scale.y + this.scale.z) / 3,
            m *= m,
            k.isBufferGeometry) {
                var n = k.index;
                k = k.attributes.position.array;
                if (null !== n) {
                    var q = n.array;
                    n = 0;
                    for (var E = q.length; n < E; n++) {
                        var F = q[n];
                        ns.fromArray(k, 3 * F);
                        Pz(ns, F, m, l, d, e, this)
                    }
                } else
                    for (n = 0,
                    q = k.length / 3; n < q; n++)
                        ns.fromArray(k, 3 * n),
                        Pz(ns, n, m, l, d, e, this)
            } else
                for (k = k.vertices,
                n = 0,
                q = k.length; n < q; n++)
                    Pz(k[n], n, m, l, d, e, this)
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
            void 0 !== d && d.length > 0 && console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")
    },
    clone: function() {
        return new this.constructor(this.geometry,this.material).copy(this)
    }
})