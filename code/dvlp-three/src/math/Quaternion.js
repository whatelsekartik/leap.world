we();
rw();
Nr = [.1, .1, .1, .1, .1, .1, .1, .1];
Or = [.1, .1, .1, .1, .1, .1, .1, .1];
aj = [.1, .1, .1, .1, .1, .1, .1, .1];
bj = [.1, .1, .1, .1, .1, .1, .1, .1];
for (Ne = 0; Ne < 7; ++Ne)
    sw = Ne + 1,
    EC = 2 * sw + 1,
    Nr[Ne] = 1 / (sw * EC),
    Or[Ne] = sw / EC;
Nr[7] = .013978731275862502;
Or[7] = .8946388016552002;
new Ig;
Object.assign(Xc, {
    slerp: function(d, e, k, l) {
        return k.copy(d).slerp(e, l)
    },
    IS: function(d, e, k, l, m, n, q) {
        var E = k[l + 0]
          , F = k[l + 1]
          , H = k[l + 2];
        k = k[l + 3];
        l = m[n + 0];
        var M = m[n + 1]
          , O = m[n + 2];
        m = m[n + 3];
        if (k !== m || E !== l || F !== M || H !== O) {
            n = 1 - q;
            var Q = E * l + F * M + H * O + k * m
              , R = Q >= 0 ? 1 : -1
              , S = 1 - Q * Q;
            S > Number.EPSILON && (S = Math.sqrt(S),
            Q = Math.atan2(S, Q * R),
            n = Math.sin(n * Q) / S,
            q = Math.sin(q * Q) / S);
            R *= q;
            E = E * n + l * R;
            F = F * n + M * R;
            H = H * n + O * R;
            k = k * n + m * R;
            n === 1 - q && (q = 1 / Math.sqrt(E * E + F * F + H * H + k * k),
            E *= q,
            F *= q,
            H *= q,
            k *= q)
        }
        d[e] = E;
        d[e + 1] = F;
        d[e + 2] = H;
        d[e + 3] = k
    },
    D4: function(d, e, k, l, m, n) {
        var q = k[l]
          , E = k[l + 1]
          , F = k[l + 2];
        k = k[l + 3];
        l = m[n];
        var H = m[n + 1]
          , M = m[n + 2];
        m = m[n + 3];
        d[e] = q * m + k * l + E * M - F * H;
        d[e + 1] = E * m + k * H + F * l - q * M;
        d[e + 2] = F * m + k * M + q * H - E * l;
        d[e + 3] = k * m - q * l - E * H - F * M;
        return d
    }
});
Object.defineProperties(Xc.prototype, {
    x: {
        get: function() {
            return this._x
        },
        set: function(d) {
            this._x = d;
            this.Hb && ig(this.Hb, this)
        }
    },
    y: {
        get: function() {
            return this._y
        },
        set: function(d) {
            this._y = d;
            this.Hb && ig(this.Hb, this)
        }
    },
    z: {
        get: function() {
            return this._z
        },
        set: function(d) {
            this._z = d;
            this.Hb && ig(this.Hb, this)
        }
    },
    w: {
        get: function() {
            return this._w
        },
        set: function(d) {
            this._w = d;
            this.Hb && ig(this.Hb, this)
        }
    }
});
Object.assign(Xc.prototype, {
    ZDa: !0,
    set: function(d, e, k, l) {
        this._x = d;
        this._y = e;
        this._z = k;
        this._w = l;
        this.Hb && ig(this.Hb, this);
        return this
    },
    clone: function() {
        return new this.constructor(this._x,this._y,this._z,this._w)
    },
    copy: function(d) {
        this._x = d._x;
        this._y = d._y;
        this._z = d._z;
        this._w = d._w;
        this.Hb && ig(this.Hb, this);
        return this
    },
    wi: function(d, e) {
        var k = d._x
          , l = d._y
          , m = d._z;
        d = d.order;
        var n = Math.cos
          , q = Math.sin
          , E = n(.5 * k)
          , F = n(.5 * l);
        n = n(.5 * m);
        k = q(.5 * k);
        l = q(.5 * l);
        m = q(.5 * m);
        switch (d) {
        case "XYZ":
            this._x = k * F * n + E * l * m;
            this._y = E * l * n - k * F * m;
            this._z = E * F * m + k * l * n;
            this._w = E * F * n - k * l * m;
            break;
        case "YXZ":
            this._x = k * F * n + E * l * m;
            this._y = E * l * n - k * F * m;
            this._z = E * F * m - k * l * n;
            this._w = E * F * n + k * l * m;
            break;
        case "ZXY":
            this._x = k * F * n - E * l * m;
            this._y = E * l * n + k * F * m;
            this._z = E * F * m + k * l * n;
            this._w = E * F * n - k * l * m;
            break;
        case "ZYX":
            this._x = k * F * n - E * l * m;
            this._y = E * l * n + k * F * m;
            this._z = E * F * m - k * l * n;
            this._w = E * F * n + k * l * m;
            break;
        case "YZX":
            this._x = k * F * n + E * l * m;
            this._y = E * l * n + k * F * m;
            this._z = E * F * m - k * l * n;
            this._w = E * F * n - k * l * m;
            break;
        case "XZY":
            this._x = k * F * n - E * l * m;
            this._y = E * l * n - k * F * m;
            this._z = E * F * m + k * l * n;
            this._w = E * F * n + k * l * m;
            break;
        default:
            console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + d)
        }
        !1 !== e && this.Hb && ig(this.Hb, this);
        return this
    },
    Fl: function(d) {
        var e = Math.sin(.5 * d._x)
          , k = Math.cos(.5 * d._x)
          , l = Math.sin(.5 * d._y)
          , m = Math.cos(.5 * d._y)
          , n = Math.sin(.5 * d._z);
        d = Math.cos(.5 * d._z);
        this._x = e * m * d + k * l * n;
        this._y = k * l * d - e * m * n;
        this._z = k * m * n + e * l * d;
        this._w = k * m * d - e * l * n;
        return this
    },
    Wta: function(d, e, k) {
        var l = Math.cos(.5 * d)
          , m = Math.cos(.5 * e)
          , n = Math.cos(.5 * k);
        d = Math.sin(.5 * d);
        e = Math.sin(.5 * e);
        k = Math.sin(.5 * k);
        this._x = d * m * n + l * e * k;
        this._y = l * e * n - d * m * k;
        this._z = l * m * k + d * e * n;
        this._w = l * m * n - d * e * k;
        return this
    },
    Xta: function(d) {
        this._x = 0;
        this._y = Math.sin(.5 * d);
        this._z = 0;
        this._w = Math.cos(.5 * d);
        return this
    },
    ys: function(d, e) {
        e *= .5;
        var k = Math.sin(e);
        this._x = d.x * k;
        this._y = d.y * k;
        this._z = d.z * k;
        this._w = Math.cos(e);
        this.Hb && ig(this.Hb, this);
        return this
    },
    Ef: function(d) {
        var e = d.elements
          , k = e[0];
        d = e[4];
        var l = e[8]
          , m = e[1]
          , n = e[5]
          , q = e[9]
          , E = e[2]
          , F = e[6];
        e = e[10];
        var H = k + n + e;
        H > 0 ? (n = Math.sqrt(H + 1),
        k = .5 / n,
        this._x = (F - q) * k,
        this._y = (l - E) * k,
        this._z = (m - d) * k,
        this._w = .5 * n) : k > n && k > e ? (n = Math.sqrt(1 + k - n - e),
        k = .5 / n,
        this._x = .5 * n,
        this._y = (d + m) * k,
        this._z = (l + E) * k,
        this._w = (F - q) * k) : n > e ? (n = Math.sqrt(1 + n - k - e),
        k = .5 / n,
        this._x = (d + m) * k,
        this._y = .5 * n,
        this._z = (q + F) * k,
        this._w = (l - E) * k) : (n = Math.sqrt(1 + e - k - n),
        k = .5 / n,
        this._x = (l + E) * k,
        this._y = (q + F) * k,
        this._z = .5 * n,
        this._w = (m - d) * k);
        this.Hb && ig(this.Hb, this);
        return this
    },
    bw: function(d, e) {
        var k = d.dot(e) + 1;
        k < 1e-6 ? (Math.abs(d.x) > Math.abs(d.z) ? (this._x = -d.y,
        this._y = d.x,
        this._z = 0) : (this._x = 0,
        this._y = -d.z,
        this._z = d.y),
        this._w = 0) : (this._x = d.y * e.z - d.z * e.y,
        this._y = d.z * e.x - d.x * e.z,
        this._z = d.x * e.y - d.y * e.x,
        this._w = k);
        return this.normalize()
    },
    angleTo: function(d) {
        return 2 * Math.acos(Math.abs(Tc.clamp(this.dot(d), -1, 1)))
    },
    yGa: function(d, e) {
        var k = this.angleTo(d);
        if (0 === k)
            return this;
        this.slerp(d, Math.min(1, e / k));
        return this
    },
    inverse: function() {
        return this.conjugate()
    },
    invert: function() {
        return this.conjugate()
    },
    conjugate: function() {
        this._x *= -1;
        this._y *= -1;
        this._z *= -1;
        this.Hb && ig(this.Hb, this);
        return this
    },
    dot: function(d) {
        return this._x * d._x + this._y * d._y + this._z * d._z + this._w * d._w
    },
    lengthSq: function() {
        return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
    },
    length: function() {
        return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w)
    },
    normalize: function() {
        var d = this.lengthSq();
        if (1 === d)
            return this;
        0 === d ? (this._z = this._y = this._x = 0,
        this._w = 1) : (d = Math.abs(1 - d) < 2.107342e-8 ? 2 / (1 + d) : 1 / Math.sqrt(d),
        this._x = this._x * d,
        this._y = this._y * d,
        this._z = this._z * d,
        this._w = this._w * d);
        this.Hb && ig(this.Hb, this);
        return this
    },
    multiply: function(d) {
        return this.C4(this, d)
    },
    Xoa: function(d) {
        var e = this._x
          , k = this._y
          , l = this._z
          , m = this._w
          , n = d._z;
        d = d._w;
        this._x = e * d + k * n;
        this._y = k * d - e * n;
        this._z = l * d + m * n;
        this._w = m * d - l * n;
        this.Hb && ig(this.Hb, this);
        return this
    },
    premultiply: function(d) {
        return this.C4(d, this)
    },
    C4: function(d, e) {
        var k = d._x
          , l = d._y
          , m = d._z;
        d = d._w;
        var n = e._x
          , q = e._y
          , E = e._z;
        e = e._w;
        this._x = k * e + d * n + l * E - m * q;
        this._y = l * e + d * q + m * n - k * E;
        this._z = m * e + d * E + k * q - l * n;
        this._w = d * e - k * n - l * q - m * E;
        this.Hb && ig(this.Hb, this);
        return this
    },
    slerp: function(d, e) {
        if (0 === e)
            return this;
        if (1 === e)
            return this.copy(d);
        var k = this._x
          , l = this._y
          , m = this._z
          , n = this._w
          , q = n * d._w + k * d._x + l * d._y + m * d._z;
        q < 0 ? (this._w = -d._w,
        this._x = -d._x,
        this._y = -d._y,
        this._z = -d._z,
        q = -q) : this.copy(d);
        if (q >= 1)
            return this._w = n,
            this._x = k,
            this._y = l,
            this._z = m,
            this;
        d = 1 - q * q;
        if (d <= Number.EPSILON)
            return q = 1 - e,
            this._w = q * n + e * this._w,
            this._x = q * k + e * this._x,
            this._y = q * l + e * this._y,
            this._z = q * m + e * this._z,
            this.normalize(),
            this.Hb && ig(this.Hb, this),
            this;
        d = Math.sqrt(d);
        var E = Math.atan2(d, q);
        q = Math.sin((1 - e) * E) / d;
        e = Math.sin(e * E) / d;
        this._w = n * q + this._w * e;
        this._x = k * q + this._x * e;
        this._y = l * q + this._y * e;
        this._z = m * q + this._z * e;
        this.Hb && ig(this.Hb, this);
        return this
    },
    nF: function(d, e) {
        if (0 === e)
            return this;
        if (1 === e)
            return this.copy(d);
        var k = this.dot(d);
        var l;
        k >= 0 ? l = 1 : (l = -1,
        k = -k);
        var m = k - 1;
        k = 1 - e;
        for (var n = e * e, q = k * k, E = 7; E >= 0; --E)
            aj[E] = (Nr[E] * n - Or[E]) * m,
            bj[E] = (Nr[E] * q - Or[E]) * m;
        e = l * e * (1 + aj[0] * (1 + aj[1] * (1 + aj[2] * (1 + aj[3] * (1 + aj[4] * (1 + aj[5] * (1 + aj[6] * (1 + aj[7]))))))));
        l = k * (1 + bj[0] * (1 + bj[1] * (1 + bj[2] * (1 + bj[3] * (1 + bj[4] * (1 + bj[5] * (1 + bj[6] * (1 + bj[7]))))))));
        this._x = d._x * e + this._x * l;
        this._y = d._y * e + this._y * l;
        this._z = d._z * e + this._z * l;
        this._w = d._w * e + this._w * l;
        return this
    },
    equals: function(d) {
        return d._x === this._x && d._y === this._y && d._z === this._z && d._w === this._w
    },
    fromArray: function(d, e) {
        void 0 === e && (e = 0);
        this._x = d[e];
        this._y = d[e + 1];
        this._z = d[e + 2];
        this._w = d[e + 3];
        this.Hb && ig(this.Hb, this);
        return this
    },
    toArray: function(d, e) {
        void 0 === d && (d = []);
        void 0 === e && (e = 0);
        d[e] = this._x;
        d[e + 1] = this._y;
        d[e + 2] = this._z;
        d[e + 3] = this._w;
        return d
    },
    lda: function(d) {
        this.iL = d;
        return this
    },
    iL: function() {}
})