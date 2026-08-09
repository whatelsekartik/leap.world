Gd();
LD = new Cb;
Object.assign(hY.prototype, {
    set: function(d, e) {
        this.min.copy(d);
        this.max.copy(e);
        return this
    },
    yb: function(d) {
        this.qn();
        for (var e = 0, k = d.length; e < k; e++)
            this.Lj(d[e]);
        return this
    },
    B7: function(d, e) {
        e = LD.copy(e).multiplyScalar(.5);
        this.min.copy(d).sub(e);
        this.max.copy(d).add(e);
        return this
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    copy: function(d) {
        this.min.copy(d.min);
        this.max.copy(d.max);
        return this
    },
    qn: function() {
        this.min.x = this.min.y = 1 / 0;
        this.max.x = this.max.y = -1 / 0;
        return this
    },
    isEmpty: function() {
        return this.max.x < this.min.x || this.max.y < this.min.y
    },
    getCenter: function(d) {
        void 0 === d && (console.warn("THREE.Box2: .getCenter() target is now required"),
        d = new Cb);
        return this.isEmpty() ? d.set(0, 0) : d.addVectors(this.min, this.max).multiplyScalar(.5)
    },
    getSize: function(d) {
        void 0 === d && (console.warn("THREE.Box2: .getSize() target is now required"),
        d = new Cb);
        return this.isEmpty() ? d.set(0, 0) : d.subVectors(this.max, this.min)
    },
    Lj: function(d) {
        this.min.min(d);
        this.max.max(d);
        return this
    },
    mO: function(d) {
        this.min.sub(d);
        this.max.add(d);
        return this
    },
    i1: function(d) {
        this.min.addScalar(-d);
        this.max.addScalar(d);
        return this
    },
    Mo: function(d) {
        return !(d.x < this.min.x || d.x > this.max.x || d.y < this.min.y || d.y > this.max.y)
    },
    Zga: function(d) {
        return this.min.x <= d.min.x && d.max.x <= this.max.x && this.min.y <= d.min.y && d.max.y <= this.max.y
    },
    getParameter: function(d, e) {
        void 0 === e && (console.warn("THREE.Box2: .getParameter() target is now required"),
        e = new Cb);
        return e.set((d.x - this.min.x) / (this.max.x - this.min.x), (d.y - this.min.y) / (this.max.y - this.min.y))
    },
    zf: function(d) {
        return !(d.max.x < this.min.x || d.min.x > this.max.x || d.max.y < this.min.y || d.min.y > this.max.y)
    },
    gN: function(d, e) {
        void 0 === e && (console.warn("THREE.Box2: .clampPoint() target is now required"),
        e = new Cb);
        return e.copy(d).clamp(this.min, this.max)
    },
    tc: function(d) {
        return LD.copy(d).clamp(this.min, this.max).sub(d).length()
    },
    intersect: function(d) {
        this.min.max(d.min);
        this.max.min(d.max);
        return this
    },
    union: function(d) {
        this.min.min(d.min);
        this.max.max(d.max);
        return this
    },
    translate: function(d) {
        this.min.add(d);
        this.max.add(d);
        return this
    },
    equals: function(d) {
        return d.min.equals(this.min) && d.max.equals(this.max)
    }
})