Qf();
Oc();
ww = new pa;
TN = new pa;
UN = new Oe;
Object.assign(Ii.prototype, {
    XDa: !0,
    set: function(d, e) {
        this.normal.copy(d);
        this.constant = e;
        return this
    },
    setComponents: function(d, e, k, l) {
        this.normal.set(d, e, k);
        this.constant = l;
        return this
    },
    C7: function(d, e) {
        this.normal.copy(d);
        this.constant = -e.dot(this.normal);
        return this
    },
    Vta: function(d, e, k) {
        e = ww.subVectors(k, e).cross(TN.subVectors(d, e)).normalize();
        this.C7(e, d);
        return this
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    copy: function(d) {
        this.normal.copy(d.normal);
        this.constant = d.constant;
        return this
    },
    normalize: function() {
        var d = 1 / this.normal.length();
        this.normal.multiplyScalar(d);
        this.constant *= d;
        return this
    },
    negate: function() {
        this.constant *= -1;
        this.normal.negate();
        return this
    },
    tc: function(d) {
        return this.normal.dot(d) + this.constant
    },
    EBa: function(d) {
        return this.tc(d.center) - d.radius
    },
    bra: function(d, e) {
        return e.copy(this.normal).multiplyScalar(-this.tc(d)).add(d)
    },
    vDa: function(d, e) {
        var k = d.delta(ww)
          , l = this.normal.dot(k);
        if (0 === l) {
            if (0 === this.tc(d.start))
                return e.copy(d.start)
        } else if (l = -(d.start.dot(this.normal) + this.constant) / l,
        !(l < 0 || l > 1))
            return e.copy(k).multiplyScalar(l).add(d.start)
    },
    zDa: function(d) {
        var e = this.tc(d.start);
        d = this.tc(d.end);
        return e < 0 && d > 0 || d < 0 && e > 0
    },
    zf: function(d) {
        return d.ZF(this)
    },
    cf: function(d) {
        return d.ZF(this)
    },
    coplanarPoint: function(d) {
        return d.copy(this.normal).multiplyScalar(-this.constant)
    },
    applyMatrix4: function(d, e) {
        e = e || UN.getNormalMatrix(d);
        d = this.coplanarPoint(ww).applyMatrix4(d);
        e = this.normal.applyMatrix3(e).normalize();
        this.constant = -d.dot(e);
        return this
    },
    translate: function(d) {
        this.constant -= d.dot(this.normal);
        return this
    },
    equals: function(d) {
        return d.normal.equals(this.normal) && d.constant === this.constant
    }
})