wd();
Eg();
Se();
eD = new fc;
fD = new fc;
is = [];
gp = new vc;
Oz.prototype = Object.assign(Object.create(vc.prototype), {
    constructor: Oz,
    eG: !0,
    Hka: function(d, e) {
        e.fromArray(this.instanceMatrix.array, 16 * d)
    },
    raycast: function(d, e) {
        var k = this.H
          , l = this.count;
        gp.geometry = this.geometry;
        gp.material = this.material;
        if (void 0 !== gp.material)
            for (var m = 0; m < l; m++) {
                this.Hka(m, eD);
                fD.wg(k, eD);
                gp.H = fD;
                gp.raycast(d, is);
                for (var n = 0, q = is.length; n < q; n++) {
                    var E = is[n];
                    E.sDa = m;
                    E.object = this;
                    e.push(E)
                }
                is.length = 0
            }
    },
    Bs: function(d, e) {
        e.toArray(this.instanceMatrix.array, 16 * d)
    },
    updateMorphTargets: function() {}
})