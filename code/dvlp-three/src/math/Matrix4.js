Oc();
new Float32Array(16);
new Uint8Array(1).fill(1);
Xm = new pa;
vf = new fc;
Rf = new pa;
ck = new pa;
oe = new pa;
Object.assign(fc.prototype, {
    uP: !0,
    set: function(d, e, k, l, m, n, q, E, F, H, M, O, Q, R, S, W) {
        var ba = this.elements;
        ba[0] = d;
        ba[4] = e;
        ba[8] = k;
        ba[12] = l;
        ba[1] = m;
        ba[5] = n;
        ba[9] = q;
        ba[13] = E;
        ba[2] = F;
        ba[6] = H;
        ba[10] = M;
        ba[14] = O;
        ba[3] = Q;
        ba[7] = R;
        ba[11] = S;
        ba[15] = W;
        return this
    },
    identity: function() {
        this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return this
    },
    incrementVersion: function() {
        var d = this.version;
        d > 98 && (d = 0);
        this.version = d + 1;
        this.WI = 128 * (d + 1)
    },
    clone: function() {
        return (new fc).fromArray(this.elements)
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
        e[9] = d[9];
        e[10] = d[10];
        e[11] = d[11];
        e[12] = d[12];
        e[13] = d[13];
        e[14] = d[14];
        e[15] = d[15];
        return this
    },
    aha: function(d) {
        return this.copy(d)
    },
    copyPosition: function(d) {
        var e = this.elements;
        d = d.elements;
        e[12] = d[12];
        e[13] = d[13];
        e[14] = d[14];
        return this
    },
    rN: function(d) {
        var e = this.elements;
        d = d.elements;
        e[0] = d[0];
        e[1] = d[1];
        e[2] = d[2];
        e[4] = d[4];
        e[5] = d[5];
        e[6] = d[6];
        e[8] = d[8];
        e[9] = d[9];
        e[10] = d[10];
        return this
    },
    extractBasis: function(d, e, k) {
        d.setFromMatrixColumn(this, 0);
        e.setFromMatrixColumn(this, 1);
        k.setFromMatrixColumn(this, 2);
        return this
    },
    d4: function(d, e, k) {
        this.set(d.x, e.x, k.x, 0, d.y, e.y, k.y, 0, d.z, e.z, k.z, 0, 0, 0, 0, 1);
        return this
    },
    yBa: function(d) {
        var e = this.elements;
        d = d.elements;
        return Math.abs(e[2] - d[2]) > .01 || Math.abs(e[10] - d[10]) > .01 || Math.abs(e[12] - d[12]) > .01 || Math.abs(e[13] - d[13]) > .01 || Math.abs(e[14] - d[14]) > .01
    },
    HBa: function(d, e, k) {
        var l = d[12] - e[12]
          , m = d[13] - e[13];
        d = d[14] - e[14];
        e = l + m + d;
        if (0 === e)
            return l * k.x + m * k.y + d * k.z;
        e = e < 0 ? -1 / e : 1 / e;
        return l * e * k.x + m * e * k.y + d * e * k.z
    },
    dot: function(d, e, k) {
        var l = d[12] - e[12]
          , m = d[13] - e[13];
        d = d[14] - e[14];
        e = l * l + m * m + d * d;
        if (0 === e)
            return l * k.x + m * k.y + d * k.z;
        e = 1 / Math.sqrt(e);
        return l * e * k.x + m * e * k.y + d * e * k.z
    },
    qO: function(d) {
        var e = this.elements
          , k = d.elements
          , l = 1 / Xm.setFromMatrixColumn(d, 0).length()
          , m = 1 / Xm.setFromMatrixColumn(d, 1).length();
        d = 1 / Xm.setFromMatrixColumn(d, 2).length();
        e[0] = k[0] * l;
        e[1] = k[1] * l;
        e[2] = k[2] * l;
        e[3] = 0;
        e[4] = k[4] * m;
        e[5] = k[5] * m;
        e[6] = k[6] * m;
        e[7] = 0;
        e[8] = k[8] * d;
        e[9] = k[9] * d;
        e[10] = k[10] * d;
        e[11] = 0;
        e[12] = 0;
        e[13] = 0;
        e[14] = 0;
        e[15] = 1;
        return this
    },
    distanceToSquared: function(d) {
        var e = this.elements[12] - d.elements[12]
          , k = this.elements[13] - d.elements[13];
        d = this.elements[14] - d.elements[14];
        return e * e + k * k + d * d
    },
    manhattanDistanceTo: function(d) {
        return Math.abs(this.elements[12] - d.elements[12]) + Math.abs(this.elements[13] - d.elements[13]) + Math.abs(this.elements[14] - d.elements[14])
    },
    DEa: function(d) {
        return Math.abs(this.elements[12] - d.x) + Math.abs(this.elements[13] - d.y) + Math.abs(this.elements[14] - d.z)
    },
    Vna: function(d) {
        var e = this.elements
          , k = d.x
          , l = d.y
          , m = d.z
          , n = Math.cos(k);
        k = Math.sin(k);
        var q = Math.cos(l);
        l = Math.sin(l);
        var E = Math.cos(m);
        m = Math.sin(m);
        if ("XYZ" === d.order) {
            d = n * E;
            var F = n * m
              , H = k * E
              , M = k * m;
            e[0] = q * E;
            e[4] = -q * m;
            e[8] = l;
            e[1] = F + H * l;
            e[5] = d - M * l;
            e[9] = -k * q;
            e[2] = M - d * l;
            e[6] = H + F * l;
            e[10] = n * q
        } else
            "YXZ" === d.order ? (d = q * E,
            F = q * m,
            H = l * E,
            M = l * m,
            e[0] = d + M * k,
            e[4] = H * k - F,
            e[8] = n * l,
            e[1] = n * m,
            e[5] = n * E,
            e[9] = -k,
            e[2] = F * k - H,
            e[6] = M + d * k,
            e[10] = n * q) : "ZXY" === d.order ? (d = q * E,
            F = q * m,
            H = l * E,
            M = l * m,
            e[0] = d - M * k,
            e[4] = -n * m,
            e[8] = H + F * k,
            e[1] = F + H * k,
            e[5] = n * E,
            e[9] = M - d * k,
            e[2] = -n * l,
            e[6] = k,
            e[10] = n * q) : "ZYX" === d.order ? (d = n * E,
            F = n * m,
            H = k * E,
            M = k * m,
            e[0] = q * E,
            e[4] = H * l - F,
            e[8] = d * l + M,
            e[1] = q * m,
            e[5] = M * l + d,
            e[9] = F * l - H,
            e[2] = -l,
            e[6] = k * q,
            e[10] = n * q) : "YZX" === d.order ? (d = n * q,
            F = n * l,
            H = k * q,
            M = k * l,
            e[0] = q * E,
            e[4] = M - d * m,
            e[8] = H * m + F,
            e[1] = m,
            e[5] = n * E,
            e[9] = -k * E,
            e[2] = -l * E,
            e[6] = F * m + H,
            e[10] = d - M * m) : "XZY" === d.order && (d = n * q,
            F = n * l,
            H = k * q,
            M = k * l,
            e[0] = q * E,
            e[4] = -m,
            e[8] = l * E,
            e[1] = d * m + M,
            e[5] = n * E,
            e[9] = F * m - H,
            e[2] = H * m - F,
            e[6] = k * E,
            e[10] = M * m + d);
        e[3] = 0;
        e[7] = 0;
        e[11] = 0;
        e[12] = 0;
        e[13] = 0;
        e[14] = 0;
        e[15] = 1;
        return this
    },
    Kr: function(d, e) {
        var k = this.elements
          , l = d._x
          , m = d._y
          , n = d._z
          , q = d._w
          , E = l + l
          , F = m + m
          , H = n + n;
        d = l * E;
        var M = l * F;
        l *= H;
        var O = m * F;
        m *= H;
        n *= H;
        E *= q;
        F *= q;
        q *= H;
        k[0] = 1 - (O + n);
        k[1] = M + q;
        k[2] = l - F;
        k[3] = 0;
        k[4] = M - q;
        k[5] = 1 - (d + n);
        k[6] = m + E;
        k[7] = 0;
        k[8] = l + F;
        k[9] = m - E;
        k[10] = 1 - (d + O);
        k[11] = 0;
        (void 0 === e || e) && (k[12] = 0,
        k[13] = 0,
        k[14] = 0,
        k[15] = 1);
        return this
    },
    lookAt: function(d, e, k) {
        var l = this.elements;
        oe.subVectors(d, e);
        0 === oe.lengthSq() && (oe.z = 1);
        oe.normalize();
        Rf.crossVectors(k, oe);
        0 === Rf.lengthSq() && (1 === Math.abs(k.z) ? oe.x += 1e-4 : oe.z += 1e-4,
        oe.normalize(),
        Rf.crossVectors(k, oe));
        Rf.normalize();
        ck.crossVectors(oe, Rf);
        l[0] = Rf.x;
        l[4] = ck.x;
        l[8] = oe.x;
        l[1] = Rf.y;
        l[5] = ck.y;
        l[9] = oe.y;
        l[2] = Rf.z;
        l[6] = ck.z;
        l[10] = oe.z;
        return this
    },
    Ona: function(d, e) {
        var k = this.elements;
        oe.subVectors(d, e);
        0 === oe.lengthSq() && (oe.z = 1);
        oe.normalize();
        Rf.set(oe.z, 0, -oe.x);
        Math.pow(Rf.z, 2) + Math.pow(Rf.x, 2) === 0 && (oe.z += 1e-4,
        oe.normalize(),
        Rf.set(oe.z, 0, -oe.x));
        Rf.normalizeXZ();
        ck.crossVectorsBY0(oe, Rf);
        k[0] = Rf.x;
        k[4] = ck.x;
        k[8] = oe.x;
        k[1] = Rf.y;
        k[5] = ck.y;
        k[9] = oe.y;
        k[2] = Rf.z;
        k[6] = ck.z;
        k[10] = oe.z;
        return this
    },
    Pna: function(d) {
        var e = this.elements;
        e[0] = d.z;
        e[4] = 0;
        e[8] = d.x;
        e[1] = 0;
        e[5] = 1;
        e[9] = d.y;
        e[2] = -d.x;
        e[6] = 0;
        e[10] = d.z;
        return this
    },
    multiply: function(d) {
        var e = this.elements
          , k = d.elements;
        d = e[0];
        var l = e[1]
          , m = e[2]
          , n = e[4]
          , q = e[5]
          , E = e[6]
          , F = e[8]
          , H = e[9]
          , M = e[10]
          , O = e[12]
          , Q = e[13]
          , R = e[14]
          , S = k[0]
          , W = k[1]
          , ba = k[2]
          , ca = k[4]
          , fa = k[5]
          , la = k[6]
          , Z = k[8]
          , ka = k[9]
          , qa = k[10]
          , ya = k[12]
          , ja = k[13];
        k = k[14];
        e[0] = d * S + n * W + F * ba;
        e[1] = l * S + q * W + H * ba;
        e[2] = m * S + E * W + M * ba;
        e[4] = d * ca + n * fa + F * la;
        e[5] = l * ca + q * fa + H * la;
        e[6] = m * ca + E * fa + M * la;
        e[8] = d * Z + n * ka + F * qa;
        e[9] = l * Z + q * ka + H * qa;
        e[10] = m * Z + E * ka + M * qa;
        e[12] = d * ya + n * ja + F * k + O;
        e[13] = l * ya + q * ja + H * k + Q;
        e[14] = m * ya + E * ja + M * k + R;
        return this
    },
    cFa: function(d) {
        return this.rv(this, d)
    },
    premultiply: function(d) {
        return this.wg(d, this)
    },
    wg: function(d, e) {
        var k = d.elements
          , l = e.elements;
        e = this.elements;
        d = k[0];
        var m = k[4]
          , n = k[8]
          , q = k[12]
          , E = k[1]
          , F = k[5]
          , H = k[9]
          , M = k[13]
          , O = k[2]
          , Q = k[6]
          , R = k[10];
        k = k[14];
        var S = l[0]
          , W = l[4]
          , ba = l[8]
          , ca = l[12]
          , fa = l[1]
          , la = l[5]
          , Z = l[9]
          , ka = l[13]
          , qa = l[2]
          , ya = l[6]
          , ja = l[10];
        l = l[14];
        e[0] = d * S + m * fa + n * qa;
        e[4] = d * W + m * la + n * ya;
        e[8] = d * ba + m * Z + n * ja;
        e[12] = d * ca + m * ka + n * l + q;
        e[1] = E * S + F * fa + H * qa;
        e[5] = E * W + F * la + H * ya;
        e[9] = E * ba + F * Z + H * ja;
        e[13] = E * ca + F * ka + H * l + M;
        e[2] = O * S + Q * fa + R * qa;
        e[6] = O * W + Q * la + R * ya;
        e[10] = O * ba + Q * Z + R * ja;
        e[14] = O * ca + Q * ka + R * l + k
    },
    Voa: function(d, e) {
        return this.wg(d, e)
    },
    rv: function(d, e) {
        var k = d.elements
          , l = e.elements;
        e = this.elements;
        d = k[0];
        var m = k[4]
          , n = k[8]
          , q = k[12]
          , E = k[1]
          , F = k[5]
          , H = k[9]
          , M = k[13]
          , O = k[2]
          , Q = k[6]
          , R = k[10]
          , S = k[14]
          , W = k[11];
        k = k[15];
        var ba = l[0]
          , ca = l[4]
          , fa = l[8]
          , la = l[12]
          , Z = l[1]
          , ka = l[5]
          , qa = l[9]
          , ya = l[13]
          , ja = l[2]
          , wa = l[6]
          , xa = l[10]
          , va = l[14]
          , Ba = l[11];
        l = l[15];
        e[0] = d * ba + m * Z + n * ja;
        e[4] = d * ca + m * ka + n * wa;
        e[8] = d * fa + m * qa + n * xa + q * Ba;
        e[12] = d * la + m * ya + n * va + q * l;
        e[1] = E * ba + F * Z + H * ja;
        e[5] = E * ca + F * ka + H * wa;
        e[9] = E * fa + F * qa + H * xa + M * Ba;
        e[13] = E * la + F * ya + H * va + M * l;
        e[2] = O * ba + Q * Z + R * ja;
        e[6] = O * ca + Q * ka + R * wa;
        e[10] = O * fa + Q * qa + R * xa + S * Ba;
        e[14] = O * la + Q * ya + R * va + S * l;
        e[3] = W * ja;
        e[7] = W * wa;
        e[11] = W * xa + k * Ba;
        e[15] = W * va + k * l;
        return this
    },
    dFa: function(d, e) {
        var k = d.elements;
        e = e.elements;
        d = this.elements;
        var l = k[0]
          , m = k[5]
          , n = k[10];
        k = k[14];
        var q = e[4]
          , E = e[8]
          , F = e[12]
          , H = e[1]
          , M = e[5]
          , O = e[9]
          , Q = e[13]
          , R = e[2]
          , S = e[6]
          , W = e[10]
          , ba = e[14]
          , ca = e[11]
          , fa = e[15];
        d[0] = l * e[0];
        d[4] = l * q;
        d[8] = l * E;
        d[12] = l * F;
        d[1] = m * H;
        d[5] = m * M;
        d[9] = m * O;
        d[13] = m * Q;
        d[2] = n * R;
        d[6] = n * S;
        d[10] = n * W + k * ca;
        d[14] = n * ba + k * fa;
        d[3] = -R;
        d[7] = -S;
        d[11] = -W;
        d[15] = -ba;
        return this
    },
    Woa: function(d, e) {
        var k = d.elements;
        e = e.elements;
        d = this.elements;
        var l = k[0]
          , m = k[5];
        k = k[10];
        var n = e[4]
          , q = e[8]
          , E = e[12]
          , F = e[1]
          , H = e[5]
          , M = e[9]
          , O = e[13]
          , Q = e[2]
          , R = e[6]
          , S = e[10]
          , W = e[14];
        d[0] = l * e[0];
        d[4] = l * n;
        d[8] = l * q;
        d[12] = l * E;
        d[1] = m * F;
        d[5] = m * H;
        d[9] = m * M;
        d[13] = m * O;
        d[2] = k * Q;
        d[6] = k * R;
        d[10] = k * S;
        d[14] = k * W - 1;
        d[3] = 0;
        d[7] = 0;
        d[11] = 0;
        d[15] = 1
    },
    mi: function(d, e) {
        var k = d.elements
          , l = e.elements;
        e = this.elements;
        d = k[0];
        var m = k[4]
          , n = k[8]
          , q = k[12]
          , E = k[1]
          , F = k[5]
          , H = k[9]
          , M = k[13]
          , O = k[2]
          , Q = k[6]
          , R = k[10]
          , S = k[14]
          , W = k[3]
          , ba = k[7]
          , ca = k[11];
        k = k[15];
        var fa = l[0]
          , la = l[4]
          , Z = l[8]
          , ka = l[12]
          , qa = l[1]
          , ya = l[5]
          , ja = l[9]
          , wa = l[13]
          , xa = l[2]
          , va = l[6]
          , Ba = l[10]
          , Ja = l[14]
          , Ta = l[3]
          , Ia = l[7]
          , eb = l[11];
        l = l[15];
        e[0] = d * fa + m * qa + n * xa + q * Ta;
        e[4] = d * la + m * ya + n * va + q * Ia;
        e[8] = d * Z + m * ja + n * Ba + q * eb;
        e[12] = d * ka + m * wa + n * Ja + q * l;
        e[1] = E * fa + F * qa + H * xa + M * Ta;
        e[5] = E * la + F * ya + H * va + M * Ia;
        e[9] = E * Z + F * ja + H * Ba + M * eb;
        e[13] = E * ka + F * wa + H * Ja + M * l;
        e[2] = O * fa + Q * qa + R * xa + S * Ta;
        e[6] = O * la + Q * ya + R * va + S * Ia;
        e[10] = O * Z + Q * ja + R * Ba + S * eb;
        e[14] = O * ka + Q * wa + R * Ja + S * l;
        e[3] = W * fa + ba * qa + ca * xa + k * Ta;
        e[7] = W * la + ba * ya + ca * va + k * Ia;
        e[11] = W * Z + ba * ja + ca * Ba + k * eb;
        e[15] = W * ka + ba * wa + ca * Ja + k * l;
        return this
    },
    Yva: function(d) {
        var e = this.elements
          , k = e[1]
          , l = e[2]
          , m = e[4]
          , n = e[5]
          , q = e[6]
          , E = e[8]
          , F = e[9]
          , H = e[10];
        d[0] = e[0];
        d[1] = k;
        d[2] = l;
        d[3] = m;
        d[4] = n;
        d[5] = q;
        d[6] = E;
        d[7] = F;
        d[8] = H;
        d[9] = d[0];
        d[10] = d[1];
        d[11] = d[2];
        d[12] = d[3];
        d[13] = d[4];
        d[14] = d[5];
        d[15] = d[6];
        d[16] = d[7];
        d[17] = d[8]
    },
    wAa: function(d, e) {
        var k = d.elements
          , l = e.elements;
        e = this.elements;
        d = k[0];
        var m = k[4]
          , n = k[8]
          , q = k[12]
          , E = k[1]
          , F = k[5]
          , H = k[9]
          , M = k[13]
          , O = k[2]
          , Q = k[6]
          , R = k[10];
        k = k[14];
        var S = l[12]
          , W = l[13];
        l = l[14];
        e[0] = d;
        e[4] = m;
        e[8] = n;
        e[12] = d * S + m * W + n * l + q;
        e[1] = E;
        e[5] = F;
        e[9] = H;
        e[13] = E * S + F * W + H * l + M;
        e[2] = O;
        e[6] = Q;
        e[10] = R;
        e[14] = O * S + Q * W + R * l + k
    },
    multiplyScalar: function(d) {
        var e = this.elements;
        e[0] *= d;
        e[4] *= d;
        e[8] *= d;
        e[12] *= d;
        e[1] *= d;
        e[5] *= d;
        e[9] *= d;
        e[13] *= d;
        e[2] *= d;
        e[6] *= d;
        e[10] *= d;
        e[14] *= d;
        e[11] *= d;
        e[15] *= d;
        return this
    },
    determinant: function() {
        return 1
    },
    transpose: function() {
        var d = this.elements;
        var e = d[1];
        d[1] = d[4];
        d[4] = e;
        e = d[2];
        d[2] = d[8];
        d[8] = e;
        e = d[6];
        d[6] = d[9];
        d[9] = e;
        e = d[3];
        d[3] = d[12];
        d[12] = e;
        e = d[7];
        d[7] = d[13];
        d[13] = e;
        e = d[11];
        d[11] = d[14];
        d[14] = e;
        return this
    },
    setPosition: function(d, e, k) {
        var l = this.elements;
        d.isVector3 ? (l[12] = d.x,
        l[13] = d.y,
        l[14] = d.z) : (l[12] = d,
        l[13] = e,
        l[14] = k);
        return this
    },
    invert() {
        var d = this.elements
          , e = d[0]
          , k = d[1]
          , l = d[2]
          , m = d[3]
          , n = d[4]
          , q = d[5]
          , E = d[6]
          , F = d[7]
          , H = d[8]
          , M = d[9]
          , O = d[10]
          , Q = d[11]
          , R = d[12]
          , S = d[13]
          , W = d[14]
          , ba = d[15]
          , ca = M * W * F - S * O * F + S * E * Q - q * W * Q - M * E * ba + q * O * ba
          , fa = R * O * F - H * W * F - R * E * Q + n * W * Q + H * E * ba - n * O * ba
          , la = H * S * F - R * M * F + R * q * Q - n * S * Q - H * q * ba + n * M * ba
          , Z = R * M * E - H * S * E - R * q * O + n * S * O + H * q * W - n * M * W
          , ka = e * ca + k * fa + l * la + m * Z;
        if (0 === ka)
            return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        ka = 1 / ka;
        d[0] = ca * ka;
        d[1] = (S * O * m - M * W * m - S * l * Q + k * W * Q + M * l * ba - k * O * ba) * ka;
        d[2] = (q * W * m - S * E * m + S * l * F - k * W * F - q * l * ba + k * E * ba) * ka;
        d[4] = fa * ka;
        d[5] = (H * W * m - R * O * m + R * l * Q - e * W * Q - H * l * ba + e * O * ba) * ka;
        d[6] = (R * E * m - n * W * m - R * l * F + e * W * F + n * l * ba - e * E * ba) * ka;
        d[8] = la * ka;
        d[9] = (R * M * m - H * S * m - R * k * Q + e * S * Q + H * k * ba - e * M * ba) * ka;
        d[10] = (n * S * m - R * q * m + R * k * F - e * S * F - n * k * ba + e * q * ba) * ka;
        d[11] = (H * q * m - n * M * m - H * k * F + e * M * F + n * k * Q - e * q * Q) * ka;
        d[12] = Z * ka;
        d[13] = (H * S * l - R * M * l + R * k * O - e * S * O - H * k * W + e * M * W) * ka;
        d[14] = (R * q * l - n * S * l - R * k * E + e * S * E + n * k * W - e * q * W) * ka;
        d[15] = (n * M * l - H * q * l + H * k * E - e * M * E - n * k * O + e * q * O) * ka;
        return this
    },
    Ku: function(d) {
        var e = this.elements
          , k = d.elements;
        d = k[0];
        var l = k[1]
          , m = k[2]
          , n = k[3]
          , q = k[4]
          , E = k[5]
          , F = k[6]
          , H = k[7]
          , M = k[8]
          , O = k[9]
          , Q = k[10]
          , R = k[11]
          , S = k[12]
          , W = k[13]
          , ba = k[14];
        k = k[15];
        var ca = O * ba * H - W * Q * H + W * F * R - E * ba * R - O * F * k + E * Q * k
          , fa = S * Q * H - M * ba * H - S * F * R + q * ba * R + M * F * k - q * Q * k
          , la = M * W * H - S * O * H + S * E * R - q * W * R - M * E * k + q * O * k
          , Z = S * O * F - M * W * F - S * E * Q + q * W * Q + M * E * ba - q * O * ba
          , ka = d * ca + l * fa + m * la + n * Z;
        if (0 === ka)
            return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        ka = 1 / ka;
        e[0] = ca * ka;
        e[1] = (W * Q * n - O * ba * n - W * m * R + l * ba * R + O * m * k - l * Q * k) * ka;
        e[2] = (E * ba * n - W * F * n + W * m * H - l * ba * H - E * m * k + l * F * k) * ka;
        e[3] = (O * F * n - E * Q * n - O * m * H + l * Q * H + E * m * R - l * F * R) * ka;
        e[4] = fa * ka;
        e[5] = (M * ba * n - S * Q * n + S * m * R - d * ba * R - M * m * k + d * Q * k) * ka;
        e[6] = (S * F * n - q * ba * n - S * m * H + d * ba * H + q * m * k - d * F * k) * ka;
        e[7] = (q * Q * n - M * F * n + M * m * H - d * Q * H - q * m * R + d * F * R) * ka;
        e[8] = la * ka;
        e[9] = (S * O * n - M * W * n - S * l * R + d * W * R + M * l * k - d * O * k) * ka;
        e[10] = (q * W * n - S * E * n + S * l * H - d * W * H - q * l * k + d * E * k) * ka;
        e[11] = (M * E * n - q * O * n - M * l * H + d * O * H + q * l * R - d * E * R) * ka;
        e[12] = Z * ka;
        e[13] = (M * W * m - S * O * m + S * l * Q - d * W * Q - M * l * ba + d * O * ba) * ka;
        e[14] = (S * E * m - q * W * m - S * l * F + d * W * F + q * l * ba - d * E * ba) * ka;
        e[15] = (q * O * m - M * E * m + M * l * F - d * O * F - q * l * Q + d * E * Q) * ka;
        return this
    },
    ECa: function(d) {
        var e = this.elements
          , k = this.typed
          , l = d.elements;
        d = l[0];
        var m = l[1]
          , n = l[2]
          , q = l[3]
          , E = l[4]
          , F = l[5]
          , H = l[6]
          , M = l[7]
          , O = l[8]
          , Q = l[9]
          , R = l[10]
          , S = l[11]
          , W = l[12]
          , ba = l[13]
          , ca = l[14];
        l = l[15];
        var fa = Q * ca * M - ba * R * M + ba * H * S - F * ca * S - Q * H * l + F * R * l
          , la = W * R * M - O * ca * M - W * H * S + E * ca * S + O * H * l - E * R * l
          , Z = O * ba * M - W * Q * M + W * F * S - E * ba * S - O * F * l + E * Q * l
          , ka = W * Q * H - O * ba * H - W * F * R + E * ba * R + O * F * ca - E * Q * ca
          , qa = d * fa + m * la + n * Z + q * ka;
        if (0 === qa)
            return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        qa = 1 / qa;
        k[0] = e[0] = fa * qa;
        k[1] = e[1] = (ba * R * q - Q * ca * q - ba * n * S + m * ca * S + Q * n * l - m * R * l) * qa;
        k[2] = e[2] = (F * ca * q - ba * H * q + ba * n * M - m * ca * M - F * n * l + m * H * l) * qa;
        k[4] = e[4] = la * qa;
        k[5] = e[5] = (O * ca * q - W * R * q + W * n * S - d * ca * S - O * n * l + d * R * l) * qa;
        k[6] = e[6] = (W * H * q - E * ca * q - W * n * M + d * ca * M + E * n * l - d * H * l) * qa;
        k[8] = e[8] = Z * qa;
        k[9] = e[9] = (W * Q * q - O * ba * q - W * m * S + d * ba * S + O * m * l - d * Q * l) * qa;
        k[10] = e[10] = (E * ba * q - W * F * q + W * m * M - d * ba * M - E * m * l + d * F * l) * qa;
        k[11] = e[11] = (O * F * q - E * Q * q - O * m * M + d * Q * M + E * m * S - d * F * S) * qa;
        k[12] = e[12] = ka * qa;
        k[13] = e[13] = (O * ba * n - W * Q * n + W * m * R - d * ba * R - O * m * ca + d * Q * ca) * qa;
        k[14] = e[14] = (W * F * n - E * ba * n - W * m * H + d * ba * H + E * m * ca - d * F * ca) * qa;
        k[15] = e[15] = (E * Q * n - O * F * n + O * m * H - d * Q * H - E * m * R + d * F * R) * qa;
        return this
    },
    V1: function(d) {
        var e = d.elements;
        d = e[0];
        var k = e[1]
          , l = e[2]
          , m = e[3]
          , n = e[4]
          , q = e[5]
          , E = e[6]
          , F = e[7]
          , H = e[8]
          , M = e[9]
          , O = e[10]
          , Q = e[11]
          , R = e[12]
          , S = e[13]
          , W = e[14];
        e = e[15];
        var ba = d * q - k * n
          , ca = d * E - l * n
          , fa = d * F - m * n
          , la = k * E - l * q
          , Z = k * F - m * q
          , ka = l * F - m * E
          , qa = H * S - M * R
          , ya = H * W - O * R
          , ja = H * e - Q * R
          , wa = M * W - O * S
          , xa = M * e - Q * S
          , va = O * e - Q * W;
        var Ba = 1 / (ba * va - ca * xa + fa * wa + la * ja - Z * ya + ka * qa);
        var Ja = this.elements
          , Ta = this.typed;
        Ta[0] = Ja[0] = (q * va - E * xa + F * wa) * Ba;
        Ta[1] = Ja[1] = (l * xa - k * va - m * wa) * Ba;
        Ta[2] = Ja[2] = (S * ka - W * Z + e * la) * Ba;
        Ta[4] = Ja[4] = (E * ja - n * va - F * ya) * Ba;
        Ta[5] = Ja[5] = (d * va - l * ja + m * ya) * Ba;
        Ta[6] = Ja[6] = (W * fa - R * ka - e * ca) * Ba;
        Ta[8] = Ja[8] = (n * xa - q * ja + F * qa) * Ba;
        Ta[9] = Ja[9] = (k * ja - d * xa - m * qa) * Ba;
        Ta[10] = Ja[10] = (R * Z - S * fa + e * ba) * Ba;
        Ta[11] = Ja[11] = (M * fa - H * Z - Q * ba) * Ba;
        Ta[12] = Ja[12] = (q * ya - n * wa - E * qa) * Ba;
        Ta[13] = Ja[13] = (d * wa - k * ya + l * qa) * Ba;
        Ta[14] = Ja[14] = (S * ca - R * la - W * ba) * Ba;
        Ta[15] = Ja[15] = (H * la - M * ca + O * ba) * Ba;
        return this
    },
    getInverse: function(d) {
        var e = d.elements;
        d = e[0];
        var k = e[1]
          , l = e[2]
          , m = e[4]
          , n = e[5]
          , q = e[6]
          , E = e[8]
          , F = e[9]
          , H = e[10]
          , M = e[12]
          , O = e[13];
        e = e[14];
        var Q = d * n - k * m
          , R = d * q - l * m
          , S = k * q - l * n
          , W = E * O - F * M
          , ba = E * e - H * M
          , ca = F * e - H * O
          , fa = this.elements;
        fa[0] = n * H - q * F;
        fa[1] = l * F - k * H;
        fa[2] = S;
        fa[3] = 0;
        fa[4] = q * E - m * H;
        fa[5] = d * H - l * E;
        fa[6] = -R;
        fa[7] = 0;
        fa[8] = m * F - n * E;
        fa[9] = k * E - d * F;
        fa[10] = Q;
        fa[11] = 0;
        fa[12] = n * ba - m * ca - q * W;
        fa[13] = d * ca - k * ba + l * W;
        fa[14] = O * R - M * S - e * Q;
        fa[15] = E * S - F * R + H * Q;
        return this
    },
    FCa: function(d) {
        var e = d.elements;
        d = this.elements;
        d[0] = e[0];
        d[5] = e[5];
        d[10] = e[10];
        d[15] = e[15];
        d[1] = e[4];
        d[4] = e[1];
        d[2] = e[8];
        d[8] = e[2];
        d[6] = e[9];
        d[9] = e[6];
        var k = -e[12]
          , l = -e[13];
        e = -e[14];
        d[12] = d[0] * k + d[4] * l + d[8] * e;
        d[13] = d[1] * k + d[5] * l + d[9] * e;
        d[14] = d[2] * k + d[6] * l + d[10] * e;
        return this
    },
    Gka: function(d) {
        var e = d.elements;
        d = this.elements;
        var k = this.typed;
        k[0] = d[0] = e[0];
        k[5] = d[5] = e[5];
        k[10] = d[10] = e[10];
        k[15] = d[15] = e[15];
        k[1] = d[1] = e[4];
        k[4] = d[4] = e[1];
        k[2] = d[2] = e[8];
        k[8] = d[8] = e[2];
        k[6] = d[6] = e[9];
        k[9] = d[9] = e[6];
        var l = -e[12]
          , m = -e[13];
        e = -e[14];
        k[12] = d[12] = d[0] * l + d[4] * m + d[8] * e;
        k[13] = d[13] = d[1] * l + d[5] * m + d[9] * e;
        k[14] = d[14] = d[2] * l + d[6] * m + d[10] * e;
        return this
    },
    CCa: function(d) {
        var e = d.elements;
        d = e[0];
        var k = e[1]
          , l = e[2]
          , m = e[4]
          , n = e[5]
          , q = e[6]
          , E = e[8]
          , F = e[9]
          , H = e[10]
          , M = e[12]
          , O = e[13];
        e = e[14];
        var Q = d * n - k * m
          , R = d * q - l * m
          , S = k * q - l * n
          , W = E * O - F * M
          , ba = E * e - H * M
          , ca = F * e - H * O
          , fa = this.elements
          , la = this.typed;
        la[0] = fa[0] = n * H - q * F;
        la[1] = fa[1] = l * F - k * H;
        la[2] = fa[2] = S;
        la[3] = fa[3] = 0;
        la[4] = fa[4] = q * E - m * H;
        la[5] = fa[5] = d * H - l * E;
        la[6] = fa[6] = -R;
        la[7] = fa[7] = 0;
        la[8] = fa[8] = m * F - n * E;
        la[9] = fa[9] = k * E - d * F;
        la[10] = fa[10] = Q;
        la[11] = fa[11] = 0;
        la[12] = fa[12] = n * ba - m * ca - q * W;
        la[13] = fa[13] = d * ca - k * ba + l * W;
        la[14] = fa[14] = O * R - M * S - e * Q;
        la[15] = fa[15] = E * S - F * R + H * Q;
        return this
    },
    DCa: function(d) {
        var e = this.elements
          , k = this.typed
          , l = d.elements;
        d = l[0];
        var m = l[1]
          , n = l[2]
          , q = l[4]
          , E = l[5]
          , F = l[6]
          , H = l[8]
          , M = l[9]
          , O = l[10]
          , Q = l[12]
          , R = l[13];
        l = l[14];
        k[0] = e[0] = -M * F + E * O;
        k[1] = e[1] = M * n - m * O;
        k[2] = e[2] = -E * n + m * F;
        k[3] = e[3] = 0;
        k[4] = e[4] = H * F - q * O;
        k[5] = e[5] = -H * n + d * O;
        k[6] = e[6] = q * n - d * F;
        k[7] = e[7] = 0;
        k[8] = e[8] = -H * E + q * M;
        k[9] = e[9] = H * m - d * M;
        k[10] = e[10] = -q * m + d * E;
        k[11] = e[11] = 0;
        k[12] = e[12] = Q * M * F - H * R * F - Q * E * O + q * R * O + H * E * l - q * M * l;
        k[13] = e[13] = H * R * n - Q * M * n + Q * m * O - d * R * O - H * m * l + d * M * l;
        k[14] = e[14] = Q * E * n - q * R * n - Q * m * F + d * R * F + q * m * l - d * E * l;
        k[15] = e[15] = q * M * n - H * E * n + H * m * F - d * M * F - q * m * O + d * E * O;
        return this
    },
    PO: function(d) {
        var e = this.elements
          , k = d.elements;
        d = k[0];
        var l = k[1]
          , m = k[2]
          , n = k[4]
          , q = k[5]
          , E = k[6]
          , F = k[8]
          , H = k[9]
          , M = k[10]
          , O = k[12]
          , Q = k[13];
        k = k[14];
        var R = -H * E + q * M
          , S = F * E - n * M
          , W = -F * q + n * H
          , ba = O * H * E - F * Q * E - O * q * M + n * Q * M + F * q * k - n * H * k
          , ca = d * R + l * S + m * W + 0 * ba;
        if (0 === ca)
            return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        ca = 1 / ca;
        e[0] = R * ca;
        e[1] = (H * m - l * M) * ca;
        e[2] = (-q * m + l * E) * ca;
        e[3] = 0;
        e[4] = S * ca;
        e[5] = (-F * m + d * M) * ca;
        e[6] = (n * m - d * E) * ca;
        e[7] = 0;
        e[8] = W * ca;
        e[9] = (F * l - d * H) * ca;
        e[10] = (-n * l + d * q) * ca;
        e[11] = 0;
        e[12] = ba * ca;
        e[13] = (F * Q * m - O * H * m + O * l * M - d * Q * M - F * l * k + d * H * k) * ca;
        e[14] = (O * q * m - n * Q * m - O * l * E + d * Q * E + n * l * k - d * q * k) * ca;
        e[15] = (n * H * m - F * q * m + F * l * E - d * H * E - n * l * M + d * q * M) * ca;
        return this
    },
    scale: function(d) {
        var e = this.elements
          , k = d.x
          , l = d.y;
        d = d.z;
        e[0] *= k;
        e[4] *= l;
        e[8] *= d;
        e[1] *= k;
        e[5] *= l;
        e[9] *= d;
        e[2] *= k;
        e[6] *= l;
        e[10] *= d;
        return this
    },
    X1: function() {
        var d = this.elements;
        return Math.sqrt(Math.max(d[0] * d[0] + d[1] * d[1] + d[2] * d[2], d[4] * d[4] + d[5] * d[5] + d[6] * d[6], d[8] * d[8] + d[9] * d[9] + d[10] * d[10]))
    },
    rn: function(d, e, k) {
        this.set(1, 0, 0, d, 0, 1, 0, e, 0, 0, 1, k, 0, 0, 0, 1);
        return this
    },
    oA: function(d) {
        var e = Math.cos(d);
        d = Math.sin(d);
        this.set(1, 0, 0, 0, 0, e, -d, 0, 0, d, e, 0, 0, 0, 0, 1);
        return this
    },
    YP: function(d) {
        var e = Math.cos(d);
        d = Math.sin(d);
        this.set(e, 0, d, 0, 0, 1, 0, 0, -d, 0, e, 0, 0, 0, 0, 1);
        return this
    },
    FG: function(d) {
        var e = Math.cos(d);
        d = Math.sin(d);
        this.set(e, -d, 0, 0, d, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return this
    },
    EG: function(d, e) {
        var k = Math.cos(e);
        e = Math.sin(e);
        var l = 1 - k
          , m = d.x
          , n = d.y;
        d = d.z;
        var q = l * m
          , E = l * n;
        this.set(q * m + k, q * n - e * d, q * d + e * n, 0, q * n + e * d, E * n + k, E * d - e * m, 0, q * d - e * n, E * d + e * m, l * d * d + k, 0, 0, 0, 0, 1);
        return this
    },
    GG: function(d, e, k) {
        this.set(d, 0, 0, 0, 0, e, 0, 0, 0, 0, k, 0, 0, 0, 0, 1);
        return this
    },
    CEa: function(d, e, k) {
        this.set(1, e, k, 0, d, 1, k, 0, d, e, 1, 0, 0, 0, 0, 1);
        return this
    },
    compose: function(d, e, k) {
        var l = this.elements
          , m = e._x
          , n = e._y
          , q = e._z
          , E = e._w
          , F = m + m
          , H = n + n
          , M = q + q;
        e = m * F;
        var O = m * H;
        m *= M;
        var Q = n * H;
        n *= M;
        q *= M;
        F *= E;
        H *= E;
        E *= M;
        M = k.x;
        var R = k.y;
        k = k.z;
        l[0] = (1 - (Q + q)) * M;
        l[1] = (O + E) * M;
        l[2] = (m - H) * M;
        l[3] = 0;
        l[4] = (O - E) * R;
        l[5] = (1 - (e + q)) * R;
        l[6] = (n + F) * R;
        l[7] = 0;
        l[8] = (m + H) * k;
        l[9] = (n - F) * k;
        l[10] = (1 - (e + Q)) * k;
        l[11] = 0;
        l[12] = d.x;
        l[13] = d.y;
        l[14] = d.z;
        l[15] = 1;
        return this
    },
    fBa: function(d, e) {
        var k = this.elements
          , l = e._x
          , m = e._y
          , n = e._z
          , q = e._w
          , E = l + l
          , F = m + m
          , H = n + n;
        e = l * E;
        var M = l * F;
        l *= H;
        var O = m * F;
        m *= H;
        n *= H;
        E *= q;
        F *= q;
        q *= H;
        k[0] = 1 - (O + n);
        k[1] = M + q;
        k[2] = l - F;
        k[3] = 0;
        k[4] = M - q;
        k[5] = 1 - (e + n);
        k[6] = m + E;
        k[7] = 0;
        k[8] = l + F;
        k[9] = m - E;
        k[10] = 1 - (e + O);
        k[11] = 0;
        k[12] = d.x;
        k[13] = d.y;
        k[14] = d.z;
        k[15] = 1;
        return this
    },
    decompose: function(d, e, k) {
        var l = this.elements
          , m = Xm.set(l[0], l[1], l[2]).length()
          , n = Xm.set(l[4], l[5], l[6]).length()
          , q = Xm.set(l[8], l[9], l[10]).length();
        1 !== m && Math.abs(1 - m) < .001 && (m = 1);
        1 !== n && Math.abs(1 - n) < .001 && (n = 1);
        1 !== q && Math.abs(1 - q) < .001 && (q = 1);
        d.x = l[12];
        d.y = l[13];
        d.z = l[14];
        vf.copy(this);
        d = 1 / m;
        l = 1 / n;
        var E = 1 / q;
        vf.elements[0] *= d;
        vf.elements[1] *= d;
        vf.elements[2] *= d;
        vf.elements[4] *= l;
        vf.elements[5] *= l;
        vf.elements[6] *= l;
        vf.elements[8] *= E;
        vf.elements[9] *= E;
        vf.elements[10] *= E;
        e.Ef(vf);
        k.x = m;
        k.y = n;
        k.z = q;
        this.incrementVersion();
        return this
    },
    updateTyped: function() {},
    Una: function(d, e, k, l, m, n) {
        var q = this.elements;
        q[0] = 2 * m / (e - d);
        q[4] = 0;
        q[8] = (e + d) / (e - d);
        q[12] = 0;
        q[1] = 0;
        q[5] = 2 * m / (k - l);
        q[9] = (k + l) / (k - l);
        q[13] = 0;
        q[2] = 0;
        q[6] = 0;
        q[10] = -(n + m) / (n - m);
        q[14] = -2 * n * m / (n - m);
        q[3] = 0;
        q[7] = 0;
        q[11] = -1;
        q[15] = 0;
        return this
    },
    BEa: function(d, e, k, l, m, n, q, E) {
        var F = 2 * m / (e - d)
          , H = 2 * m / (k - l);
        d = (e + d) / (e - d);
        k = (k + l) / (k - l);
        l = -(n + m) / (n - m);
        m = -2 * n * m / (n - m);
        q[0] = F;
        q[5] = H;
        q[8] = d;
        q[9] = k;
        q[10] = l;
        q[11] = -1;
        q[14] = m;
        q = F * H * m;
        0 !== q && (q = 1 / q,
        E[0] = H * m * q,
        E[12] = d * H * m * q,
        E[13] = F * k * m * q,
        E[14] = -F * H * m * q,
        E[15] = F * H * l * q)
    },
    XP: function(d, e, k, l, m, n) {
        var q = this.elements
          , E = 1 / (e - d)
          , F = 1 / (k - l)
          , H = 1 / (n - m);
        q[0] = 2 * E;
        q[4] = 0;
        q[8] = 0;
        q[12] = -(e + d) * E;
        q[1] = 0;
        q[5] = 2 * F;
        q[9] = 0;
        q[13] = -(k + l) * F;
        q[2] = 0;
        q[6] = 0;
        q[10] = -2 * H;
        q[14] = -(n + m) * H;
        q[3] = 0;
        q[7] = 0;
        q[11] = 0;
        q[15] = 1;
        return this
    },
    equals: function(d) {
        var e = this.elements;
        d = d.elements;
        for (var k = 0; k < 16; k++)
            if (e[k] !== d[k])
                return !1;
        return !0
    },
    fromArray: function(d, e) {
        void 0 === e && (e = 0);
        for (var k = this.elements, l = 0; l < 16; l++)
            k[l] = d[l + e];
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
        d[e + 9] = k[9];
        d[e + 10] = k[10];
        d[e + 11] = k[11];
        d[e + 12] = k[12];
        d[e + 13] = k[13];
        d[e + 14] = k[14];
        d[e + 15] = k[15];
        return d
    }
})