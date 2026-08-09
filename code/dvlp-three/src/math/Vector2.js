Object.defineProperties(Cb.prototype, {
    width: {
        get: function() {
            return this.x
        },
        set: function(d) {
            this.x = d
        }
    },
    height: {
        get: function() {
            return this.y
        },
        set: function(d) {
            this.y = d
        }
    }
});
Object.assign(Cb.prototype, {
    isVector2: !0,
    set: function(d, e) {
        this.x = d;
        this.y = e;
        return this
    },
    setScalar: function(d) {
        this.y = this.x = d;
        return this
    },
    setX: function(d) {
        this.x = d;
        return this
    },
    setY: function(d) {
        this.y = d;
        return this
    },
    setComponent: function(d, e) {
        switch (d) {
        case 0:
            this.x = e;
            break;
        case 1:
            this.y = e;
            break;
        default:
            throw Error("index is out of range: " + d)
        }
        return this
    },
    getComponent: function(d) {
        switch (d) {
        case 0:
            return this.x;
        case 1:
            return this.y;
        default:
            throw Error("index is out of range: " + d)
        }
    },
    clone: function() {
        return new this.constructor(this.x,this.y)
    },
    copy: function(d) {
        this.x = d.x;
        this.y = d.y;
        return this
    },
    add: function(d) {
        this.x += d.x;
        this.y += d.y;
        return this
    },
    addScalar: function(d) {
        this.x += d;
        this.y += d;
        return this
    },
    addVectors: function(d, e) {
        this.x = d.x + e.x;
        this.y = d.y + e.y;
        return this
    },
    addScaledVector: function(d, e) {
        this.x += d.x * e;
        this.y += d.y * e;
        return this
    },
    sub: function(d) {
        this.x -= d.x;
        this.y -= d.y;
        return this
    },
    subScalar: function(d) {
        this.x -= d;
        this.y -= d;
        return this
    },
    subVectors: function(d, e) {
        this.x = d.x - e.x;
        this.y = d.y - e.y;
        return this
    },
    multiply: function(d) {
        this.x *= d.x;
        this.y *= d.y;
        return this
    },
    multiplyScalar: function(d) {
        if (1 === d)
            return this;
        this.x *= d;
        this.y *= d;
        return this
    },
    divide: function(d) {
        this.x /= d.x;
        this.y /= d.y;
        return this
    },
    divideScalar: function(d) {
        return 1 === d ? this : this.multiplyScalar(1 / d)
    },
    applyMatrix3: function(d) {
        var e = this.x
          , k = this.y;
        d = d.elements;
        this.x = d[0] * e + d[3] * k + d[6];
        this.y = d[1] * e + d[4] * k + d[7];
        return this
    },
    min: function(d) {
        this.x = Math.min(this.x, d.x);
        this.y = Math.min(this.y, d.y);
        return this
    },
    max: function(d) {
        this.x = Math.max(this.x, d.x);
        this.y = Math.max(this.y, d.y);
        return this
    },
    clamp: function(d, e) {
        this.x = Math.max(d.x, Math.min(e.x, this.x));
        this.y = Math.max(d.y, Math.min(e.y, this.y));
        return this
    },
    clampScalar: function(d, e) {
        this.x = Math.max(d, Math.min(e, this.x));
        this.y = Math.max(d, Math.min(e, this.y));
        return this
    },
    clampLength: function(d, e) {
        var k = this.length();
        return this.divideScalar(k || 1).multiplyScalar(Math.max(d, Math.min(e, k)))
    },
    floor: function() {
        this.x = Math.floor(this.x);
        this.y = Math.floor(this.y);
        return this
    },
    ceil: function() {
        this.x = Math.ceil(this.x);
        this.y = Math.ceil(this.y);
        return this
    },
    round: function() {
        this.x = Math.round(this.x);
        this.y = Math.round(this.y);
        return this
    },
    roundToZero: function() {
        this.x = this.x < 0 ? Math.ceil(this.x) : Math.floor(this.x);
        this.y = this.y < 0 ? Math.ceil(this.y) : Math.floor(this.y);
        return this
    },
    negate: function() {
        this.x = -this.x;
        this.y = -this.y;
        return this
    },
    dot: function(d) {
        return this.x * d.x + this.y * d.y
    },
    cross: function(d) {
        return this.x * d.y - this.y * d.x
    },
    lengthSq: function() {
        return this.x * this.x + this.y * this.y
    },
    length: function() {
        return Math.sqrt(this.x * this.x + this.y * this.y)
    },
    manhattanLength: function() {
        return Math.abs(this.x) + Math.abs(this.y)
    },
    normalize: function() {
        return this.divideScalar(this.length() || 1)
    },
    angle: function() {
        return Math.atan2(-this.y, -this.x) + Math.PI
    },
    distanceTo: function(d) {
        return Math.sqrt(this.distanceToSquared(d))
    },
    distanceToSquared: function(d) {
        var e = this.x - d.x;
        d = this.y - d.y;
        return e * e + d * d
    },
    manhattanDistanceTo: function(d) {
        return Math.abs(this.x - d.x) + Math.abs(this.y - d.y)
    },
    setLength: function(d) {
        return this.normalize().multiplyScalar(d)
    },
    lerp: function(d, e) {
        this.x += (d.x - this.x) * e;
        this.y += (d.y - this.y) * e;
        return this
    },
    lerpVectors: function(d, e, k) {
        this.x = d.x + (e.x - d.x) * k;
        this.y = d.y + (e.y - d.y) * k;
        return this
    },
    equals: function(d) {
        return d.x === this.x && d.y === this.y
    },
    fromArray: function(d, e) {
        void 0 === e && (e = 0);
        this.x = d[e];
        this.y = d[e + 1];
        return this
    },
    toArray: function(d, e) {
        void 0 === d && (d = []);
        void 0 === e && (e = 0);
        d[e] = this.x;
        d[e + 1] = this.y;
        return d
    },
    rotateAround: function(d, e) {
        var k = Math.cos(e);
        e = Math.sin(e);
        var l = this.x - d.x
          , m = this.y - d.y;
        this.x = l * k - m * e + d.x;
        this.y = l * e + m * k + d.y;
        return this
    },
    random: function() {
        this.x = Math.random();
        this.y = Math.random();
        return this
    }
})