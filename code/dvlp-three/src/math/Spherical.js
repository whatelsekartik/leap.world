we();
Object.assign(sm.prototype, {
    set: function(d, e, k) {
        this.radius = d;
        this.Ca = e;
        this.theta = k;
        return this
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    copy: function(d) {
        this.radius = d.radius;
        this.Ca = d.Ca;
        this.theta = d.theta;
        return this
    },
    ZP: function() {
        this.Ca = Math.max(1e-6, Math.min(Math.PI - 1e-6, this.Ca));
        return this
    },
    As: function(d) {
        return this.kS(d.x, d.y, d.z)
    },
    kS: function(d, e, k) {
        this.radius = Math.sqrt(d * d + e * e + k * k);
        0 === this.radius ? this.Ca = this.theta = 0 : (this.theta = Math.atan2(d, k),
        this.Ca = Math.acos(Tc.clamp(e / this.radius, -1, 1)));
        return this
    }
})