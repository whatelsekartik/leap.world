Object.defineProperties(Le.prototype, {
    width: {
        get: function() {
            return this.z
        },
        set: function(d) {
            this.z = d
        }
    },
    height: {
        get: function() {
            return this.w
        },
        set: function(d) {
            this.w = d
        }
    }
});
Object.assign(Le.prototype, {
    $z: !0,
    set: function(d, e, k, l) {
        this.x = d;
        this.y = e;
        this.z = k;
        this.w = l;
        return this
    },
    setScalar: function(d) {
        this.w = this.z = this.y = this.x = d;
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
    setZ: function(d) {
        this.z = d;
        return this
    },
    sS: function(d) {
        this.w = d;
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
        case 2:
            this.z = e;
            break;
        case 3:
            this.w = e;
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
        case 2:
            return this.z;
        case 3:
            return this.w;
        default:
            throw Error("index is out of range: " + d)
        }
    },
    clone: function() {
        return new this.constructor(this.x,this.y,this.z,this.w)
    },
    copy: function(d) {
        this.x = d.x;
        this.y = d.y;
        this.z = d.z;
        this.w = void 0 !== d.w ? d.w : 1;
        return this
    },
    add: function(d) {
        this.x += d.x;
        this.y += d.y;
        this.z += d.z;
        this.w += d.w;
        return this
    },
    addScalar: function(d) {
        this.x += d;
        this.y += d;
        this.z += d;
        this.w += d;
        return this
    },
    addVectors: function(d, e) {
        this.x = d.x + e.x;
        this.y = d.y + e.y;
        this.z = d.z + e.z;
        this.w = d.w + e.w;
        return this
    },
    addScaledVector: function(d, e) {
        this.x += d.x * e;
        this.y += d.y * e;
        this.z += d.z * e;
        this.w += d.w * e;
        return this
    },
    sub: function(d) {
        this.x -= d.x;
        this.y -= d.y;
        this.z -= d.z;
        this.w -= d.w;
        return this
    },
    subScalar: function(d) {
        this.x -= d;
        this.y -= d;
        this.z -= d;
        this.w -= d;
        return this
    },
    subVectors: function(d, e) {
        this.x = d.x - e.x;
        this.y = d.y - e.y;
        this.z = d.z - e.z;
        this.w = d.w - e.w;
        return this
    },
    multiplyScalar: function(d) {
        if (1 === d)
            return this;
        this.x *= d;
        this.y *= d;
        this.z *= d;
        this.w *= d;
        return this
    },
    applyMatrix4: function(d) {
        var e = this.x
          , k = this.y
          , l = this.z
          , m = this.w;
        d = d.elements;
        this.x = d[0] * e + d[4] * k + d[8] * l + d[12] * m;
        this.y = d[1] * e + d[5] * k + d[9] * l + d[13] * m;
        this.z = d[2] * e + d[6] * k + d[10] * l + d[14] * m;
        this.w = d[3] * e + d[7] * k + d[11] * l + d[15] * m;
        return this
    },
    divideScalar: function(d) {
        return 1 === d ? this : this.multiplyScalar(1 / d)
    },
    LGa: function(d) {
        this.w = 2 * Math.acos(d.w);
        var e = Math.sqrt(1 - d.w * d.w);
        e < 1e-4 ? (this.x = 1,
        this.z = this.y = 0) : (this.x = d.x / e,
        this.y = d.y / e,
        this.z = d.z / e);
        return this
    },
    MGa: function(d) {
        d = d.elements;
        var e = d[0];
        var k = d[4];
        var l = d[8]
          , m = d[1]
          , n = d[5]
          , q = d[9];
        var E = d[2];
        var F = d[6];
        var H = d[10];
        if (Math.abs(k - m) < .01 && Math.abs(l - E) < .01 && Math.abs(q - F) < .01) {
            if (Math.abs(k + m) < .1 && Math.abs(l + E) < .1 && Math.abs(q + F) < .1 && Math.abs(e + n + H - 3) < .1)
                return this.set(1, 0, 0, 0),
                this;
            d = Math.PI;
            e = (e + 1) / 2;
            n = (n + 1) / 2;
            H = (H + 1) / 2;
            k = (k + m) / 4;
            l = (l + E) / 4;
            q = (q + F) / 4;
            e > n && e > H ? k = e < .01 ? (F = 0,
            E = .707106781) : (F = Math.sqrt(e),
            E = k / F,
            l / F) : n > H ? k = n < .01 ? (F = .707106781,
            E = 0,
            .707106781) : (E = Math.sqrt(n),
            F = k / E,
            q / E) : H < .01 ? (E = F = .707106781,
            k = 0) : (k = Math.sqrt(H),
            F = l / k,
            E = q / k);
            this.set(F, E, k, d);
            return this
        }
        d = Math.sqrt((F - q) * (F - q) + (l - E) * (l - E) + (m - k) * (m - k));
        Math.abs(d) < .001 && (d = 1);
        this.x = (F - q) / d;
        this.y = (l - E) / d;
        this.z = (m - k) / d;
        this.w = Math.acos((e + n + H - 1) / 2);
        return this
    },
    min: function(d) {
        this.x = Math.min(this.x, d.x);
        this.y = Math.min(this.y, d.y);
        this.z = Math.min(this.z, d.z);
        this.w = Math.min(this.w, d.w);
        return this
    },
    max: function(d) {
        this.x = Math.max(this.x, d.x);
        this.y = Math.max(this.y, d.y);
        this.z = Math.max(this.z, d.z);
        this.w = Math.max(this.w, d.w);
        return this
    },
    clamp: function(d, e) {
        this.x = Math.max(d.x, Math.min(e.x, this.x));
        this.y = Math.max(d.y, Math.min(e.y, this.y));
        this.z = Math.max(d.z, Math.min(e.z, this.z));
        this.w = Math.max(d.w, Math.min(e.w, this.w));
        return this
    },
    clampScalar: function(d, e) {
        this.x = Math.max(d, Math.min(e, this.x));
        this.y = Math.max(d, Math.min(e, this.y));
        this.z = Math.max(d, Math.min(e, this.z));
        this.w = Math.max(d, Math.min(e, this.w));
        return this
    },
    clampLength: function(d, e) {
        var k = this.length();
        return this.divideScalar(k || 1).multiplyScalar(Math.max(d, Math.min(e, k)))
    },
    floor: function() {
        this.x = Math.floor(this.x);
        this.y = Math.floor(this.y);
        this.z = Math.floor(this.z);
        this.w = Math.floor(this.w);
        return this
    },
    ceil: function() {
        this.x = Math.ceil(this.x);
        this.y = Math.ceil(this.y);
        this.z = Math.ceil(this.z);
        this.w = Math.ceil(this.w);
        return this
    },
    round: function() {
        this.x = Math.round(this.x);
        this.y = Math.round(this.y);
        this.z = Math.round(this.z);
        this.w = Math.round(this.w);
        return this
    },
    roundToZero: function() {
        this.x = this.x < 0 ? Math.ceil(this.x) : Math.floor(this.x);
        this.y = this.y < 0 ? Math.ceil(this.y) : Math.floor(this.y);
        this.z = this.z < 0 ? Math.ceil(this.z) : Math.floor(this.z);
        this.w = this.w < 0 ? Math.ceil(this.w) : Math.floor(this.w);
        return this
    },
    negate: function() {
        this.x = -this.x;
        this.y = -this.y;
        this.z = -this.z;
        this.w = -this.w;
        return this
    },
    dot: function(d) {
        return this.x * d.x + this.y * d.y + this.z * d.z + this.w * d.w
    },
    lengthSq: function() {
        return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w
    },
    length: function() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w)
    },
    manhattanLength: function() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w)
    },
    normalize: function() {
        return this.divideScalar(this.length() || 1)
    },
    setLength: function(d) {
        return this.normalize().multiplyScalar(d)
    },
    lerp: function(d, e) {
        this.x += (d.x - this.x) * e;
        this.y += (d.y - this.y) * e;
        this.z += (d.z - this.z) * e;
        this.w += (d.w - this.w) * e;
        return this
    },
    lerpVectors: function(d, e, k) {
        this.x = d.x + (e.x - d.x) * k;
        this.y = d.y + (e.y - d.y) * k;
        this.z = d.z + (e.z - d.z) * k;
        this.w = d.w + (e.w - d.w) * k;
        return this
    },
    equals: function(d) {
        return d.x === this.x && d.y === this.y && d.z === this.z && d.w === this.w
    },
    fromArray: function(d, e) {
        void 0 === e && (e = 0);
        this.x = d[e];
        this.y = d[e + 1];
        this.z = d[e + 2];
        this.w = d[e + 3];
        return this
    },
    toArray: function(d, e) {
        void 0 === d && (d = []);
        void 0 === e && (e = 0);
        d[e] = this.x;
        d[e + 1] = this.y;
        d[e + 2] = this.z;
        d[e + 3] = this.w;
        return d
    },
    random: function() {
        this.x = Math.random();
        this.y = Math.random();
        this.z = Math.random();
        this.w = Math.random();
        return this
    }
})