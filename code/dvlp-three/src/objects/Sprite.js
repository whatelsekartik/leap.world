Gd();
Oc();
Se();
MC();
je();
Hd();
ZC();
$C();
PQ();
ep = new pa;
gn = new pa;
hn = new pa;
lm = new Cb;
co = new Cb;
Mz = new fc;
es = new pa;
fp = new pa;
gs = new pa;
aD = new Cb;
Nw = new Cb;
bD = new Cb;
Wt.prototype = Object.assign(Object.create(Ec.prototype), {
    constructor: Wt,
    qG: !0,
    raycast: function(d, e) {
        null === d.fa && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');
        gn.setFromMatrixScale(this.H);
        Mz.copy(d.fa.H);
        this.modelViewMatrix.wg(d.fa.matrixWorldInverse, this.H);
        hn.setFromMatrixPosition(this.modelViewMatrix);
        d.fa.hn && !1 === this.material.sizeAttenuation && gn.multiplyScalar(-hn.z);
        var k = this.material.rotation;
        if (0 !== k) {
            var l = Math.cos(k);
            var m = Math.sin(k)
        }
        k = this.center;
        Xt(es.set(-.5, -.5, 0), hn, k, gn, m, l);
        Xt(fp.set(.5, -.5, 0), hn, k, gn, m, l);
        Xt(gs.set(.5, .5, 0), hn, k, gn, m, l);
        aD.set(0, 0);
        Nw.set(1, 0);
        bD.set(1, 1);
        var n = d.ray.intersectTriangle(es, fp, gs, !1, ep);
        if (null === n && (Xt(fp.set(-.5, .5, 0), hn, k, gn, m, l),
        Nw.set(0, 1),
        n = d.ray.intersectTriangle(es, gs, fp, !1, ep),
        null === n))
            return;
        m = d.ray.origin.distanceTo(ep);
        m < d.near || m > d.far || e.push({
            distance: m,
            point: ep.clone(),
            uv: ah.Gz(ep, es, fp, gs, aD, Nw, bD, new Cb),
            face: null,
            object: this
        })
    },
    clone: function() {
        return new this.constructor(this.material).copy(this)
    },
    copy: function(d) {
        Ec.prototype.copy.call(this, d);
        void 0 !== d.center && this.center.copy(d.center);
        return this
    }
})