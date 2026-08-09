hj();
Oc();
wd();
ks = new pa;
ls = new pa;
rf.prototype = Object.assign(Object.create(hf.prototype), {
    constructor: rf,
    tma: !0,
    Uga: function() {
        var d = this.geometry;
        if (d.isBufferGeometry)
            if (null === d.index) {
                for (var e = d.attributes.position, k = [], l = 0, m = e.count; l < m; l += 2)
                    ks.fromBufferAttribute(e, l),
                    ls.fromBufferAttribute(e, l + 1),
                    k[l] = 0 === l ? 0 : k[l - 1],
                    k[l + 1] = k[l] + ks.distanceTo(ls);
                d.setAttribute("lineDistance", new yc(k,1))
            } else
                console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
        else if (d.isGeometry)
            for (e = d.vertices,
            k = d.lineDistances,
            l = 0,
            m = e.length; l < m; l += 2)
                ks.copy(e[l]),
                ls.copy(e[l + 1]),
                k[l] = 0 === l ? 0 : k[l - 1],
                k[l + 1] = k[l] + ks.distanceTo(ls);
        return this
    }
})