$i();
Oc();
Se();
we();
CC = new fc;
DC = new Xc;
Ig.w$ = "XYZ";
Object.defineProperties(Ig.prototype, {
    x: {
        get: function() {
            return this._x
        },
        set: function(d) {
            this._x = d;
            this.Bf && Bk(this, this.Bf)
        }
    },
    y: {
        get: function() {
            return this._y
        },
        set: function(d) {
            this._y = d;
            this.Bf && Bk(this, this.Bf)
        }
    },
    z: {
        get: function() {
            return this._z
        },
        set: function(d) {
            this._z = d;
            this.Bf && Bk(this, this.Bf)
        }
    },
    order: {
        get: function() {
            return this._order
        },
        set: function(d) {
            this._order = d;
            this.Bf && Bk(this, this.Bf)
        }
    }
});
Object.assign(Ig.prototype, {
    Sz: !0,
    set: function(d, e, k, l) {
        this._x = d;
        this._y = e;
        this._z = k;
        this._order = l || this._order;
        this.Bf && Bk(this, this.Bf);
        return this
    },
    clone: function() {
        return new this.constructor(this._x,this._y,this._z,this._order)
    },
    copy: function(d) {
        this._x = d._x;
        this._y = d._y;
        this._z = d._z;
        this._order = d._order;
        this.Bf && Bk(this, this.Bf);
        return this
    },
    Ef: function(d, e, k) {
        var l = Tc.clamp
          , m = d.elements;
        d = m[0];
        var n = m[4]
          , q = m[8]
          , E = m[1]
          , F = m[5]
          , H = m[9]
          , M = m[2]
          , O = m[6];
        m = m[10];
        e = e || this._order;
        switch (e) {
        case "XYZ":
            this._y = Math.asin(l(q, -1, 1));
            Math.abs(q) < .9999999 ? (this._x = Math.atan2(-H, m),
            this._z = Math.atan2(-n, d)) : (this._x = Math.atan2(O, F),
            this._z = 0);
            break;
        case "YXZ":
            this._x = Math.asin(-l(H, -1, 1));
            Math.abs(H) < .9999999 ? (this._y = Math.atan2(q, m),
            this._z = Math.atan2(E, F)) : (this._y = Math.atan2(-M, d),
            this._z = 0);
            break;
        case "ZXY":
            this._x = Math.asin(l(O, -1, 1));
            Math.abs(O) < .9999999 ? (this._y = Math.atan2(-M, m),
            this._z = Math.atan2(-n, F)) : (this._y = 0,
            this._z = Math.atan2(E, d));
            break;
        case "ZYX":
            this._y = Math.asin(-l(M, -1, 1));
            Math.abs(M) < .9999999 ? (this._x = Math.atan2(O, m),
            this._z = Math.atan2(E, d)) : (this._x = 0,
            this._z = Math.atan2(-n, F));
            break;
        case "YZX":
            this._z = Math.asin(l(E, -1, 1));
            Math.abs(E) < .9999999 ? (this._x = Math.atan2(-H, F),
            this._y = Math.atan2(-M, d)) : (this._x = 0,
            this._y = Math.atan2(q, m));
            break;
        case "XZY":
            this._z = Math.asin(-l(n, -1, 1));
            Math.abs(n) < .9999999 ? (this._x = Math.atan2(O, F),
            this._y = Math.atan2(q, d)) : (this._x = Math.atan2(-H, m),
            this._y = 0);
            break;
        default:
            console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e)
        }
        this._order = e;
        !1 !== k && this.Bf && Bk(this, this.Bf);
        return this
    },
    Zta: function(d, e, k) {
        return "XYZ" !== this._order || e && "XYZ" !== e ? (CC.Kr(d),
        this.Ef(CC, e, k)) : this.$ta(d)
    },
    $ta: function(d) {
        var e = 2 * (d._x * d._z + d._w * d._y)
          , k = -2 * (d._x * d._y - d._w * d._z)
          , l = d._w * d._w + d._x * d._x - d._y * d._y - d._z * d._z;
        this._x = Math.atan2(-2 * (d._y * d._z - d._w * d._x), d._w * d._w - d._x * d._x - d._y * d._y + d._z * d._z);
        this._y = Math.asin(e);
        this._z = Math.atan2(k, l);
        return this
    },
    As: function(d, e) {
        return this.set(d.x, d.y, d.z, e || this._order)
    },
    mGa: function(d) {
        DC.wi(this);
        return this.Zta(DC, d)
    },
    equals: function(d) {
        return d._x === this._x && d._y === this._y && d._z === this._z && d._order === this._order
    },
    fromArray: function(d) {
        this._x = d[0];
        this._y = d[1];
        this._z = d[2];
        void 0 !== d[3] && (this._order = d[3]);
        this.Bf && Bk(this, this.Bf);
        return this
    },
    toArray: function(d, e) {
        void 0 === d && (d = []);
        void 0 === e && (e = 0);
        d[e] = this._x;
        d[e + 1] = this._y;
        d[e + 2] = this._z;
        d[e + 3] = this._order;
        return d
    },
    awa: function(d) {
        return d ? d.set(this._x, this._y, this._z) : new pa(this._x,this._y,this._z)
    },
    lda: function(d) {
        this.iL = d;
        return this
    },
    iL: function() {}
})