Yw();
ol();
Gd();
Oc();
Gh();
fA.prototype = Object.assign(Object.create(Jj.prototype), {
    constructor: fA,
    Ama: !0,
    Qs: function(d, e) {
        void 0 === e && (e = 0);
        var k = this.fa
          , l = this.matrix
          , m = this.UX
          , n = this.YX
          , q = this.ey;
        m.setFromMatrixPosition(d.H);
        k.position.copy(m);
        n.copy(k.position);
        n.add(this.Rba[e]);
        k.up.copy(this.Sba[e]);
        k.lookAt(n);
        k.$();
        l.rn(-m.x, -m.y, -m.z);
        q.wg(k.projectionMatrix, k.matrixWorldInverse);
        this.Fx.D7(q)
    }
})