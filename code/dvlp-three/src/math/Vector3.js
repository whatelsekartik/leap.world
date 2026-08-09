we();
$i();
rw();
pw = new pa;
qw = new Xc;
qw.Hb = new Ig;
Object.assign(pa.prototype, {
    isVector3: !0,
    set: function(d, e, k) {
        this.x = d;
        this.y = e;
        this.z = k;
        return this
    },
    setScalar: function(d) {
        this.z = this.y = this.x = d;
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
        default:
            throw Error("index is out of range: " + d)
        }
    },
    clone: function() {
        return new this.constructor(this.x,this.y,this.z)
    },
    copy: function(d) {
        this.x = d.x;
        this.y = d.y;
        this.z = d.z;
        return this
    },
    add: function(d) {
        this.x += d.x;
        this.y += d.y;
        this.z += d.z;
        return this
    },
    addScalar: function(d) {
        this.x += d;
        this.y += d;
        this.z += d;
        return this
    },
    addVectors: function(d, e) {
        this.x = d.x + e.x;
        this.y = d.y + e.y;
        this.z = d.z + e.z;
        return this
    },
    addScaledVector: function(d, e) {
        this.x += d.x * e;
        this.y += d.y * e;
        this.z += d.z * e;
        return this
    },
    sub: function(d) {
        this.x -= d.x;
        this.y -= d.y;
        this.z -= d.z;
        return this
    },
    subScalar: function(d) {
        this.x -= d;
        this.y -= d;
        this.z -= d;
        return this
    },
    subVectors: function(d, e) {
        this.x = d.x - e.x;
        this.y = d.y - e.y;
        this.z = d.z - e.z;
        return this
    },
    multiply: function(d) {
        this.x *= d.x;
        this.y *= d.y;
        this.z *= d.z;
        return this
    },
    multiplyScalar: function(d) {
        if (1 === d)
            return this;
        this.x *= d;
        this.y *= d;
        this.z *= d;
        return this
    },
    multiplyVectors: function(d, e) {
        this.x = d.x * e.x;
        this.y = d.y * e.y;
        this.z = d.z * e.z;
        return this
    },
    applyEuler: function(d) {
        return this.applyQuaternion(qw.wi(d))
    },
    applyAxisAngle: function(d, e) {
        return this.applyQuaternion(qw.ys(d, e))
    },
    applyMatrix3: function(d) {
        var e = this.x
          , k = this.y
          , l = this.z;
        d = d.elements;
        this.x = d[0] * e + d[3] * k + d[6] * l;
        this.y = d[1] * e + d[4] * k + d[7] * l;
        this.z = d[2] * e + d[5] * k + d[8] * l;
        return this
    },
    applyNormalMatrix: function(d) {
        return this.applyMatrix3(d).normalize()
    },
    applyMatrix4: function(d) {
        var e = this.x
          , k = this.y
          , l = this.z;
        d = d.elements;
        this.x = d[0] * e + d[4] * k + d[8] * l + d[12];
        this.y = d[1] * e + d[5] * k + d[9] * l + d[13];
        this.z = d[2] * e + d[6] * k + d[10] * l + d[14];
        return this
    },
    applyMatrix4Delta: function(d) {
        var e = this.x
          , k = this.y
          , l = this.z;
        d = d.elements;
        this.x = e + d[4] * k + d[8] * l + d[12];
        this.y = d[1] * e + k + d[9] * l + d[13];
        this.z = d[2] * e + l + d[14];
        return this
    },
    applyMatrix4WithBottomRow: function(d) {
        var e = this.x
          , k = this.y
          , l = this.z;
        d = d.elements;
        var m = 1 / (d[3] * e + d[7] * k + d[11] * l + d[15]);
        this.x = (d[0] * e + d[4] * k + d[8] * l + d[12]) * m;
        this.y = (d[1] * e + d[5] * k + d[9] * l + d[13]) * m;
        this.z = (d[2] * e + d[6] * k + d[10] * l + d[14]) * m;
        return this
    },
    applyMatrix4Projection: function(d) {
        var e = this.y
          , k = this.z;
        d = d.elements;
        var l = 1 / (d[11] * k);
        this.x = d[0] * this.x * l;
        this.y = d[5] * e * l;
        this.z = (d[10] * k + d[14]) * l;
        return this
    },
    applyQuaternion: function(d) {
        var e = this.x
          , k = this.y
          , l = this.z
          , m = d.x
          , n = d.y
          , q = d.z;
        d = d.w;
        var E = -m
          , F = -n
          , H = -q
          , M = d * e + n * l + H * k
          , O = d * k + q * e + E * l
          , Q = d * l + m * k + F * e;
        e = E * e + F * k + H * l;
        this.x = M * d + e * E + O * H + Q * n;
        this.y = O * d + e * F + Q * E + M * q;
        this.z = Q * d + e * H + M * F + O * m;
        return this
    },
    applyQuaternionVector: function(d, e) {
        var k = d.x
          , l = d.y
          , m = d.z;
        d = e.x;
        var n = e.y
          , q = e.z;
        e = e.w;
        var E = -d
          , F = -n
          , H = -q
          , M = e * k + n * m + H * l
          , O = e * l + q * k + E * m
          , Q = e * m + d * l + F * k;
        k = E * k + F * l + H * m;
        this.x = M * e + k * E + O * H + Q * n;
        this.y = O * e + k * F + Q * E + M * q;
        this.z = Q * e + k * H + M * F + O * d;
        return this
    },
    applyQuaternionZ: function(d) {
        var e = this.z
          , k = d.x
          , l = d.y
          , m = d.z;
        d = d.w;
        var n = -k
          , q = -l
          , E = -m
          , F = l * e
          , H = n * e
          , M = d * e;
        e *= E;
        this.x = F * d + e * n + H * E + M * l;
        this.y = H * d + e * q + M * n + F * m;
        this.z = M * d + e * E + F * q + H * k;
        return this
    },
    applySixerion: function(d, e, k, l, m, n) {
        var q = this.x
          , E = this.y
          , F = this.z
          , H = d * m * n + l * e * k
          , M = l * e * n - d * m * k
          , O = l * m * k + d * e * n;
        d = l * m * n - d * e * k;
        e = -H;
        k = -M;
        l = -O;
        m = d * q + M * F + l * E;
        n = d * E + O * q + e * F;
        var Q = d * F + H * E + k * q;
        q = e * q + k * E + l * F;
        this.x = m * d + q * e + n * l + Q * M;
        this.y = n * d + q * k + Q * e + m * O;
        this.z = Q * d + q * l + m * k + n * H;
        return this
    },
    fromQuaternionZ1: function(d) {
        var e = d.x
          , k = d.y
          , l = d.z;
        d = d.w;
        var m = -e
          , n = -k
          , q = -l;
        this.x = k * d + q * m + m * q + d * k;
        this.y = m * d + q * n + d * m + k * l;
        this.z = d * d + q * q + k * n + m * e;
        return this
    },
    fromQuaternionY1: function(d) {
        var e = d.x
          , k = d.y
          , l = d.z;
        d = d.w;
        var m = -e
          , n = -k
          , q = -l;
        this.x = q * d + n * m + d * q + e * k;
        this.y = d * d + n * n + e * m + q * l;
        this.z = e * d + n * q + q * n + d * e;
        return this
    },
    fromQuaternionY1Y: function(d) {
        var e = d.x
          , k = d.z
          , l = d.w;
        d = -d.y;
        this.y = l * l + d * d + e * -e + -k * k;
        return this
    },
    project: function(d) {
        return this.applyMatrix4WithBottomRow(d.matrixWorldInverse).applyMatrix4Projection(d.projectionMatrix)
    },
    unproject: function(d) {
        return this.applyMatrix4WithBottomRow(d.mk).applyMatrix4(d.H)
    },
    transformDirection: function(d) {
        var e = this.x
          , k = this.y
          , l = this.z
          , m = d.elements;
        d = m[0] * e + m[4] * k + m[8] * l;
        var n = m[1] * e + m[5] * k + m[9] * l;
        e = m[2] * e + m[6] * k + m[10] * l;
        k = d * d + n * n + e * e;
        k = 0 === k ? 0 : 1 / Math.sqrt(k);
        this.x = d * k;
        this.y = n * k;
        this.z = e * k;
        return this
    },
    divide: function(d) {
        this.x /= d.x;
        this.y /= d.y;
        this.z /= d.z;
        return this
    },
    divideScalar: function(d) {
        return 1 === d ? this : this.multiplyScalar(1 / d)
    },
    min: function(d) {
        this.x = Math.min(this.x, d.x);
        this.y = Math.min(this.y, d.y);
        this.z = Math.min(this.z, d.z);
        return this
    },
    max: function(d) {
        this.x = Math.max(this.x, d.x);
        this.y = Math.max(this.y, d.y);
        this.z = Math.max(this.z, d.z);
        return this
    },
    clamp: function(d, e) {
        this.x = Math.max(d.x, Math.min(e.x, this.x));
        this.y = Math.max(d.y, Math.min(e.y, this.y));
        this.z = Math.max(d.z, Math.min(e.z, this.z));
        return this
    },
    clampScalar: function(d, e) {
        this.x = Math.max(d, Math.min(e, this.x));
        this.y = Math.max(d, Math.min(e, this.y));
        this.z = Math.max(d, Math.min(e, this.z));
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
        return this
    },
    ceil: function() {
        this.x = Math.ceil(this.x);
        this.y = Math.ceil(this.y);
        this.z = Math.ceil(this.z);
        return this
    },
    round: function() {
        this.x = Math.round(this.x);
        this.y = Math.round(this.y);
        this.z = Math.round(this.z);
        return this
    },
    roundToZero: function() {
        this.x = this.x < 0 ? Math.ceil(this.x) : Math.floor(this.x);
        this.y = this.y < 0 ? Math.ceil(this.y) : Math.floor(this.y);
        this.z = this.z < 0 ? Math.ceil(this.z) : Math.floor(this.z);
        return this
    },
    negate: function() {
        this.x = -this.x;
        this.y = -this.y;
        this.z = -this.z;
        return this
    },
    dot: function(d) {
        return this.x * d.x + this.y * d.y + this.z * d.z
    },
    lengthSq: function() {
        return this.x * this.x + this.y * this.y + this.z * this.z
    },
    length: function() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z)
    },
    manhattanLength: function() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z)
    },
    normalize: function() {
        var d = this.x * this.x + this.y * this.y + this.z * this.z;
        if (0 === d)
            return this;
        d = 1 / Math.sqrt(d);
        this.x *= d;
        this.y *= d;
        this.z *= d;
        return this
    },
    normalizeXZ: function() {
        var d = this.x * this.x + this.z * this.z;
        if (0 === d)
            return this;
        d = 1 / Math.sqrt(d);
        this.x *= d;
        this.z *= d;
        return this
    },
    retarDot: function(d) {
        var e = this.x + this.y + this.z;
        if (0 === e)
            return this;
        e = e < 0 ? -1 / e : 1 / e;
        return this.x * e * d.x + this.y * e * d.y + this.z * e * d.z
    },
    setLength: function(d) {
        return this.normalize().multiplyScalar(d)
    },
    lerp: function(d, e) {
        this.x += (d.x - this.x) * e;
        this.y += (d.y - this.y) * e;
        this.z += (d.z - this.z) * e;
        return this
    },
    lerpVectors: function(d, e, k) {
        this.x = d.x + (e.x - d.x) * k;
        this.y = d.y + (e.y - d.y) * k;
        this.z = d.z + (e.z - d.z) * k;
        return this
    },
    cross: function(d) {
        return this.crossVectors(this, d)
    },
    crossVectors: function(d, e) {
        var k = d.x
          , l = d.y;
        d = d.z;
        var m = e.x
          , n = e.y;
        e = e.z;
        this.x = l * e - d * n;
        this.y = d * m - k * e;
        this.z = k * n - l * m;
        return this
    },
    crossVectorsBY0: function(d, e) {
        var k = d.x
          , l = d.y;
        d = d.z;
        var m = e.x;
        e = e.z;
        this.x = l * e;
        this.y = d * m - k * e;
        this.z = -l * m;
        return this
    },
    projectOnVector: function(d) {
        var e = d.lengthSq();
        if (0 === e)
            return this.set(0, 0, 0);
        e = d.dot(this) / e;
        return this.copy(d).multiplyScalar(e)
    },
    projectOnPlane: function(d) {
        pw.copy(this).projectOnVector(d);
        return this.sub(pw)
    },
    reflect: function(d) {
        return this.sub(pw.copy(d).multiplyScalar(2 * this.dot(d)))
    },
    angleTo: function(d) {
        var e = Math.sqrt(this.lengthSq() * d.lengthSq());
        if (0 === e)
            return Math.PI / 2;
        d = this.dot(d) / e;
        return Math.acos(Tc.clamp(d, -1, 1))
    },
    distanceTo: function(d) {
        return Math.sqrt(Math.pow(this.x - d.x, 2) + Math.pow(this.y - d.y, 2) + Math.pow(this.z - d.z, 2))
    },
    distanceToSquared: function(d) {
        var e = this.x - d.x
          , k = this.y - d.y;
        d = this.z - d.z;
        return e * e + k * k + d * d
    },
    manhattanDistanceTo: function(d) {
        return Math.abs(this.x - d.x) + Math.abs(this.y - d.y) + Math.abs(this.z - d.z)
    },
    setFromSpherical: function(d) {
        return this.setFromSphericalCoords(d.radius, d.Ca, d.theta)
    },
    setFromSphericalCoords: function(d, e, k) {
        var l = Math.sin(e) * d;
        this.x = l * Math.sin(k);
        this.y = Math.cos(e) * d;
        this.z = l * Math.cos(k);
        return this
    },
    setFromCylindrical: function(d) {
        return this.setFromCylindricalCoords(d.radius, d.theta, d.y)
    },
    setFromCylindricalCoords: function(d, e, k) {
        this.x = d * Math.sin(e);
        this.y = k;
        this.z = d * Math.cos(e);
        return this
    },
    setFromMatrixPosition: function(d) {
        d = d.elements;
        this.x = d[12];
        this.y = d[13];
        this.z = d[14];
        return this
    },
    setFromMatrixScale: function(d) {
        var e = this.setFromMatrixColumn(d, 0).length()
          , k = this.setFromMatrixColumn(d, 1).length();
        d = this.setFromMatrixColumn(d, 2).length();
        this.x = e;
        this.y = k;
        this.z = d;
        return this
    },
    setFromMatrixColumn: function(d, e) {
        return this.fromArray(d.elements, 4 * e)
    },
    setFromMatrix3Column: function(d, e) {
        return this.fromArray(d.elements, 3 * e)
    },
    equals: function(d) {
        return d.x === this.x && d.y === this.y && d.z === this.z
    },
    fromArray: function(d, e) {
        void 0 === e && (e = 0);
        this.x = d[e];
        this.y = d[e + 1];
        this.z = d[e + 2];
        return this
    },
    toArray: function(d, e) {
        void 0 === d && (d = []);
        void 0 === e && (e = 0);
        d[e] = this.x;
        d[e + 1] = this.y;
        d[e + 2] = this.z;
        return d
    },
    toArray3: function(d) {
        d[0] = this.x;
        d[1] = this.y;
        d[2] = this.z
    },
    fromBufferAttribute: function() {
        throw Error("Never use this! Read directly from attribute.array")
    },
    random: function() {
        this.x = Math.random();
        this.y = Math.random();
        this.z = Math.random();
        return this
    }
})