Oc();
we();
MD = new pa;
ss = new pa;
Object.assign(wm.prototype, {
    set: function(d, e) {
        this.start.copy(d);
        this.end.copy(e);
        return this
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    copy: function(d) {
        this.start.copy(d.start);
        this.end.copy(d.end);
        return this
    },
    getCenter: function(d) {
        void 0 === d && (console.warn("THREE.Line3: .getCenter() target is now required"),
        d = new pa);
        return d.addVectors(this.start, this.end).multiplyScalar(.5)
    },
    delta: function(d) {
        void 0 === d && (console.warn("THREE.Line3: .delta() target is now required"),
        d = new pa);
        return d.subVectors(this.end, this.start)
    },
    distanceSq: function() {
        return this.start.distanceToSquared(this.end)
    },
    distance: function() {
        return this.start.distanceTo(this.end)
    },
    at: function(d, e) {
        void 0 === e && (console.warn("THREE.Line3: .at() target is now required"),
        e = new pa);
        return this.delta(e).multiplyScalar(d).add(this.start)
    },
    Mga: function(d, e) {
        MD.subVectors(d, this.start);
        ss.subVectors(this.end, this.start);
        d = ss.dot(ss);
        d = ss.dot(MD) / d;
        e && (d = Tc.clamp(d, 0, 1));
        return d
    },
    closestPointToPoint: function(d, e, k) {
        d = this.Mga(d, e);
        void 0 === k && (console.warn("THREE.Line3: .closestPointToPoint() target is now required"),
        k = new pa);
        return this.delta(k).multiplyScalar(d).add(this.start)
    },
    applyMatrix4: function(d) {
        this.start.applyMatrix4(d);
        this.end.applyMatrix4(d);
        return this
    },
    equals: function(d) {
        return d.start.equals(this.start) && d.end.equals(this.end)
    }
})