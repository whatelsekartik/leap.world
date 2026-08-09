Yw();
we();
ol();
XI.prototype = Object.assign(Object.create(Jj.prototype), {
    constructor: XI,
    eEa: !0,
    Qs: function(d) {
        var e = this.fa
          , k = 2 * Tc.nC * d.angle
          , l = this.Td.width / this.Td.height
          , m = d.distance || e.far;
        k === e.fov && l === e.aspect && m === e.far || (e.fov = k,
        e.aspect = l,
        e.far = m,
        e.Kc());
        Jj.prototype.Qs.call(this, d)
    }
})