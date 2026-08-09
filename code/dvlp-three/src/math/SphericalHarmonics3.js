Oc();
Object.assign(hA.prototype, {
    bEa: !0,
    set: function(d) {
        for (var e = 0; e < 9; e++)
            this.Nd[e].copy(d[e]);
        return this
    },
    zero: function() {
        for (var d = 0; d < 9; d++)
            this.Nd[d].set(0, 0, 0);
        return this
    },
    kCa: function(d, e) {
        var k = d.x
          , l = d.y;
        d = d.z;
        var m = this.Nd;
        e.copy(m[0]).multiplyScalar(.282095);
        e.addScaledVector(m[1], .488603 * l);
        e.addScaledVector(m[2], .488603 * d);
        e.addScaledVector(m[3], .488603 * k);
        e.addScaledVector(m[4], k * l * 1.092548);
        e.addScaledVector(m[5], l * d * 1.092548);
        e.addScaledVector(m[6], .315392 * (3 * d * d - 1));
        e.addScaledVector(m[7], k * d * 1.092548);
        e.addScaledVector(m[8], .546274 * (k * k - l * l));
        return e
    },
    GCa: function(d, e) {
        var k = d.x
          , l = d.y;
        d = d.z;
        var m = this.Nd;
        e.copy(m[0]).multiplyScalar(.886227);
        e.addScaledVector(m[1], 1.023328 * l);
        e.addScaledVector(m[2], 1.023328 * d);
        e.addScaledVector(m[3], 1.023328 * k);
        e.addScaledVector(m[4], .858086 * k * l);
        e.addScaledVector(m[5], .858086 * l * d);
        e.addScaledVector(m[6], .743125 * d * d - .247708);
        e.addScaledVector(m[7], .858086 * k * d);
        e.addScaledVector(m[8], .429043 * (k * k - l * l));
        return e
    },
    add: function(d) {
        for (var e = 0; e < 9; e++)
            this.Nd[e].add(d.Nd[e]);
        return this
    },
    rAa: function(d, e) {
        for (var k = 0; k < 9; k++)
            this.Nd[k].addScaledVector(d.Nd[k], e);
        return this
    },
    scale: function(d) {
        for (var e = 0; e < 9; e++)
            this.Nd[e].multiplyScalar(d);
        return this
    },
    lerp: function(d, e) {
        for (var k = 0; k < 9; k++)
            this.Nd[k].lerp(d.Nd[k], e);
        return this
    },
    equals: function(d) {
        for (var e = 0; e < 9; e++)
            if (!this.Nd[e].equals(d.Nd[e]))
                return !1;
        return !0
    },
    copy: function(d) {
        return this.set(d.Nd)
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    fromArray: function(d, e) {
        void 0 === e && (e = 0);
        for (var k = this.Nd, l = 0; l < 9; l++)
            k[l].fromArray(d, e + 3 * l);
        return this
    },
    toArray: function(d, e) {
        void 0 === d && (d = []);
        void 0 === e && (e = 0);
        for (var k = this.Nd, l = 0; l < 9; l++)
            k[l].toArray(d, e + 3 * l);
        return d
    }
});
Object.assign(hA, {
    mCa: function(d, e) {
        var k = d.x
          , l = d.y;
        d = d.z;
        e[0] = .282095;
        e[1] = .488603 * l;
        e[2] = .488603 * d;
        e[3] = .488603 * k;
        e[4] = 1.092548 * k * l;
        e[5] = 1.092548 * l * d;
        e[6] = .315392 * (3 * d * d - 1);
        e[7] = 1.092548 * k * d;
        e[8] = .546274 * (k * k - l * l)
    }
})