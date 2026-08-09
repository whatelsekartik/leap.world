Object.assign(gY.prototype, {
    set: function(d, e, k) {
        this.radius = d;
        this.theta = e;
        this.y = k;
        return this
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    copy: function(d) {
        this.radius = d.radius;
        this.theta = d.theta;
        this.y = d.y;
        return this
    },
    As: function(d) {
        return this.kS(d.x, d.y, d.z)
    },
    kS: function(d, e, k) {
        this.radius = Math.sqrt(d * d + k * k);
        this.theta = Math.atan2(d, k);
        this.y = e;
        return this
    }
})