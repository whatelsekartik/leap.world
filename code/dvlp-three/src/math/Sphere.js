nl();
Oc();
SN = new Xe;
Object.assign(Ye.prototype, {
    set: function(d, e) {
        this.center.copy(d);
        this.radius = e;
        return this
    },
    yb: function(d, e) {
        var k = this.center;
        void 0 !== e ? k.copy(e) : SN.yb(d).getCenter(k);
        for (var l = e = 0, m = d.length; l < m; l++)
            e = Math.max(e, k.distanceToSquared(d[l]));
        this.radius = Math.sqrt(e);
        return this
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    copy: function(d) {
        this.center.copy(d.center);
        this.radius = d.radius;
        return this
    },
    isEmpty: function() {
        return this.radius < 0
    },
    qn: function() {
        this.center.set(0, 0, 0);
        this.radius = -1;
        return this
    },
    Mo: function(d) {
        return d.distanceToSquared(this.center) <= this.radius * this.radius
    },
    tc: function(d) {
        return d.distanceTo(this.center) - this.radius
    },
    cf: function(d) {
        var e = this.radius + d.radius;
        return d.center.distanceToSquared(this.center) <= e * e
    },
    zf: function(d) {
        return d.cf(this)
    },
    ZF: function(d) {
        return Math.abs(d.tc(this.center)) <= this.radius
    },
    gN: function(d, e) {
        var k = this.center.distanceToSquared(d);
        e.copy(d);
        k > this.radius * this.radius && (e.sub(this.center).normalize(),
        e.multiplyScalar(this.radius).add(this.center));
        return e
    },
    N1: function(d) {
        if (this.isEmpty())
            return d.qn(),
            d;
        d.set(this.center, this.center);
        d.i1(this.radius);
        return d
    },
    applyMatrix4: function(d) {
        this.center.applyMatrix4(d);
        this.radius = this.radius * d.X1();
        return this
    },
    ZD: function(d, e) {
        this.center.applyMatrix4(d);
        this.radius = this.radius * e;
        return this
    },
    translate: function(d) {
        this.center.add(d);
        return this
    },
    equals: function(d) {
        return d.center.equals(this.center) && d.radius === this.radius
    }
})