Object.assign(Oe.prototype, {
    isMatrix3: !0,
    set: function(d, e, k, l, m, n, q, E, F) {
        var H = this.elements;
        H[0] = d;
        H[1] = l;
        H[2] = q;
        H[3] = e;
        H[4] = m;
        H[5] = E;
        H[6] = k;
        H[7] = n;
        H[8] = F;
        return this
    },
    identity: function() {
        this.set(1, 0, 0, 0, 1, 0, 0, 0, 1);
        return this
    },
    incrementVersion: function() {
        var d = this.version;
        d > 98 && (d = 0);
        this.version = d + 1;
        this.WI = 128 * (d + 1)
    },
    clone: function() {
        return (new this.constructor).fromArray(this.elements)
    },
    copy: function(d) {
        var e = this.elements;
        d = d.elements;
        e[0] = d[0];
        e[1] = d[1];
        e[2] = d[2];
        e[3] = d[3];
        e[4] = d[4];
        e[5] = d[5];
        e[6] = d[6];
        e[7] = d[7];
        e[8] = d[8];
        return this
    },
    extractBasis: function(d, e, k) {
        d.setFromMatrix3Column(this, 0);
        e.setFromMatrix3Column(this, 1);
        k.setFromMatrix3Column(this, 2);
        return this
    },
    setFromMatrix4: function(d) {
        d = d.elements;
        var e = this.elements;
        e[0] = d[0];
        e[1] = d[1];
        e[2] = d[2];
        e[3] = d[4];
        e[4] = d[5];
        e[5] = d[6];
        e[6] = d[8];
        e[7] = d[9];
        e[8] = d[10];
        return this
    },
    multiply: function(d) {
        return this.wg(this, d)
    },
    premultiply: function(d) {
        return this.wg(d, this)
    },
    wg: function(d, e) {
        var k = d.elements
          , l = e.elements;
        e = this.elements;
        d = k[0];
        var m = k[3]
          , n = k[6]
          , q = k[1]
          , E = k[4]
          , F = k[7]
          , H = k[2]
          , M = k[5];
        k = k[8];
        var O = l[0]
          , Q = l[3]
          , R = l[6]
          , S = l[1]
          , W = l[4]
          , ba = l[7]
          , ca = l[2]
          , fa = l[5];
        l = l[8];
        e[0] = d * O + m * S + n * ca;
        e[3] = d * Q + m * W + n * fa;
        e[6] = d * R + m * ba + n * l;
        e[1] = q * O + E * S + F * ca;
        e[4] = q * Q + E * W + F * fa;
        e[7] = q * R + E * ba + F * l;
        e[2] = H * O + M * S + k * ca;
        e[5] = H * Q + M * W + k * fa;
        e[8] = H * R + M * ba + k * l;
        return this
    },
    multiplyScalar: function(d) {
        var e = this.elements;
        e[0] *= d;
        e[3] *= d;
        e[6] *= d;
        e[1] *= d;
        e[4] *= d;
        e[7] *= d;
        e[2] *= d;
        e[5] *= d;
        e[8] *= d;
        return this
    },
    determinant: function() {
        var d = this.elements
          , e = d[0]
          , k = d[1]
          , l = d[2]
          , m = d[3]
          , n = d[4]
          , q = d[5]
          , E = d[6]
          , F = d[7];
        d = d[8];
        return e * n * d - e * q * F - k * m * d + k * q * E + l * m * F - l * n * E
    },
    getInverse: function(d) {
        var e = d.elements;
        d = this.elements;
        var k = e[0]
          , l = e[1]
          , m = e[2]
          , n = e[3]
          , q = e[4]
          , E = e[5]
          , F = e[6]
          , H = e[7];
        e = e[8];
        var M = e * q - E * H
          , O = E * F - e * n
          , Q = H * n - q * F
          , R = k * M + l * O + m * Q;
        if (0 === R)
            return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
        R = 1 / R;
        d[0] = M * R;
        d[1] = (m * H - e * l) * R;
        d[2] = (E * l - m * q) * R;
        d[3] = O * R;
        d[4] = (e * k - m * F) * R;
        d[5] = (m * n - E * k) * R;
        d[6] = Q * R;
        d[7] = (l * F - H * k) * R;
        d[8] = (q * k - l * n) * R;
        return this
    },
    transpose: function() {
        var d = this.elements;
        var e = d[1];
        d[1] = d[3];
        d[3] = e;
        e = d[2];
        d[2] = d[6];
        d[6] = e;
        e = d[5];
        d[5] = d[7];
        d[7] = e;
        return this
    },
    getNormalMatrix: function(d) {
        var e = d.elements;
        d = this.elements;
        var k = e[0]
          , l = e[1]
          , m = e[2]
          , n = e[4]
          , q = e[5]
          , E = e[6]
          , F = e[8]
          , H = e[9];
        e = e[10];
        var M = e * q - E * H
          , O = E * F - e * n
          , Q = H * n - q * F
          , R = 1 / (k * M + l * O + m * Q);
        d[0] = M * R;
        d[1] = O * R;
        d[2] = Q * R;
        d[3] = (m * H - e * l) * R;
        d[4] = (e * k - m * F) * R;
        d[5] = (l * F - H * k) * R;
        d[6] = (E * l - m * q) * R;
        d[7] = (m * n - E * k) * R;
        d[8] = (q * k - l * n) * R;
        return this
    },
    transposeIntoArray: function(d) {
        var e = this.elements;
        d[0] = e[0];
        d[1] = e[3];
        d[2] = e[6];
        d[3] = e[1];
        d[4] = e[4];
        d[5] = e[7];
        d[6] = e[2];
        d[7] = e[5];
        d[8] = e[8];
        return this
    },
    setUvTransform: function(d, e, k, l, m, n, q) {
        var E = Math.cos(m);
        m = Math.sin(m);
        this.set(k * E, k * m, -k * (E * n + m * q) + n + d, -l * m, l * E, -l * (-m * n + E * q) + q + e, 0, 0, 1)
    },
    scale: function(d, e) {
        var k = this.elements;
        k[0] *= d;
        k[3] *= d;
        k[6] *= d;
        k[1] *= e;
        k[4] *= e;
        k[7] *= e;
        return this
    },
    rotate: function(d) {
        var e = Math.cos(d);
        d = Math.sin(d);
        var k = this.elements
          , l = k[0]
          , m = k[3]
          , n = k[6]
          , q = k[1]
          , E = k[4]
          , F = k[7];
        k[0] = e * l + d * q;
        k[3] = e * m + d * E;
        k[6] = e * n + d * F;
        k[1] = -d * l + e * q;
        k[4] = -d * m + e * E;
        k[7] = -d * n + e * F;
        return this
    },
    translate: function(d, e) {
        var k = this.elements;
        k[0] += d * k[2];
        k[3] += d * k[5];
        k[6] += d * k[8];
        k[1] += e * k[2];
        k[4] += e * k[5];
        k[7] += e * k[8];
        return this
    },
    equals: function(d) {
        var e = this.elements;
        d = d.elements;
        for (var k = 0; k < 9; k++)
            if (e[k] !== d[k])
                return !1;
        return !0
    },
    fromArray: function(d, e) {
        void 0 === e && (e = 0);
        for (var k = 0; k < 9; k++)
            this.elements[k] = d[k + e];
        return this
    },
    toArray: function(d, e) {
        void 0 === d && (d = []);
        void 0 === e && (e = 0);
        var k = this.elements;
        d[e] = k[0];
        d[e + 1] = k[1];
        d[e + 2] = k[2];
        d[e + 3] = k[3];
        d[e + 4] = k[4];
        d[e + 5] = k[5];
        d[e + 6] = k[6];
        d[e + 7] = k[7];
        d[e + 8] = k[8];
        return d
    },
    updateTyped: function() {
        this.typed.set(this.elements)
    }
})