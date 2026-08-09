Gh();
Oc();
Gd();
we();
Rd();
Zc();
({HO: Cg, H8: Dg} = Tc);
Object.defineProperty(mc.prototype, "needsUpdate", {
    set: function(d) {
        !0 === d && this.version++
    }
});
Object.assign(mc.prototype, {
    IDa: !0,
    iH: function() {},
    sB: function(d) {
        this.usage = d;
        return this
    },
    copy: function(d) {
        this.name = d.name;
        this.array = new d.array.constructor(d.array);
        this.itemSize = d.itemSize;
        this.count = d.count;
        this.normalized = d.normalized;
        this.usage = d.usage;
        return this
    },
    bha: function(d, e, k) {
        d *= this.itemSize;
        k *= e.itemSize;
        for (var l = 0, m = this.itemSize; l < m; l++)
            this.array[d + l] = e.array[k + l];
        return this
    },
    h0: function(d) {
        this.array.set(d);
        return this
    },
    qN: function(d) {
        for (var e = this.array, k = 0, l = 0, m = d.length; l < m; l++) {
            var n = d[l];
            void 0 === n && (console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined", l),
            n = new tc);
            e[k++] = n.r;
            e[k++] = n.g;
            e[k++] = n.b
        }
        return this
    },
    sN: function(d) {
        for (var e = this.array, k = 0, l = 0, m = d.length; l < m; l++) {
            var n = d[l];
            void 0 === n && (console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined", l),
            n = new Cb);
            e[k++] = n.x;
            e[k++] = n.y
        }
        return this
    },
    mu: function(d) {
        for (var e = this.array, k = 0, l = 0, m = d.length; l < m; l++) {
            var n = d[l];
            void 0 === n && (console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined", l),
            n = new pa);
            e[k++] = n.x;
            e[k++] = n.y;
            e[k++] = n.z
        }
        return this
    },
    i0: function(d) {
        for (var e = this.array, k = 0, l = 0, m = d.length; l < m; l++) {
            var n = d[l];
            void 0 === n && (console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined", l),
            n = new Le);
            e[k++] = n.x;
            e[k++] = n.y;
            e[k++] = n.z;
            e[k++] = n.w
        }
        return this
    },
    applyMatrix3: function(d) {
        var e = this.array;
        d = d.elements;
        if (this.Ee)
            for (var k = 0, l = this.count, m = 0; k < l; k++,
            m = 3 * k) {
                var n = Cg(e[m]);
                var q = Cg(e[m + 1]);
                var E = Cg(e[m + 2]);
                e[m] = Dg(d[0] * n + d[3] * q + d[6] * E);
                e[m + 1] = Dg(d[1] * n + d[4] * q + d[7] * E);
                e[m + 2] = Dg(d[2] * n + d[5] * q + d[8] * E)
            }
        else
            for (k = 0,
            l = this.count,
            m = 0; k < l; k++,
            m = 3 * k)
                n = e[m],
                q = e[m + 1],
                E = e[m + 2],
                e[m] = d[0] * n + d[3] * q + d[6] * E,
                e[m + 1] = d[1] * n + d[4] * q + d[7] * E,
                e[m + 2] = d[2] * n + d[5] * q + d[8] * E;
        return this
    },
    applyMatrix4: function(d) {
        var e = this.array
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
          , ba = k[14]
          , ca = k[15];
        if (n + H + R === 0 && 1 === ca)
            if (this.Ee)
                for (var fa = 0, la = this.count, Z = 0; fa < la; fa++,
                Z = 3 * fa) {
                    var ka = Cg(e[Z]);
                    var qa = Cg(e[Z + 1]);
                    var ya = Cg(e[Z + 2]);
                    e[Z] = Dg(d * ka + q * qa + M * ya + S);
                    e[Z + 1] = Dg(l * ka + E * qa + O * ya + W);
                    e[Z + 2] = Dg(m * ka + F * qa + Q * ya + ba)
                }
            else
                for (fa = 0,
                la = this.count,
                Z = 0; fa < la; fa++,
                Z = 3 * fa)
                    ka = e[Z],
                    qa = e[Z + 1],
                    ya = e[Z + 2],
                    e[Z] = d * ka + q * qa + M * ya + S,
                    e[Z + 1] = l * ka + E * qa + O * ya + W,
                    e[Z + 2] = m * ka + F * qa + Q * ya + ba;
        else if (this.Ee)
            for (fa = 0,
            la = this.count,
            Z = 0; fa < la; fa++,
            Z = 3 * fa)
                ka = Cg(e[Z]),
                qa = Cg(e[Z + 1]),
                ya = Cg(e[Z + 2]),
                k = 1 / (n * ka + H * qa + R * ya + ca),
                e[Z] = Dg(d * ka + q * qa + M * ya + S) * k,
                e[Z + 1] = Dg(l * ka + E * qa + O * ya + W) * k,
                e[Z + 2] = Dg(m * ka + F * qa + Q * ya + ba) * k;
        else
            for (fa = 0,
            la = this.count,
            Z = 0; fa < la; fa++,
            Z = 3 * fa)
                ka = e[Z],
                qa = e[Z + 1],
                ya = e[Z + 2],
                k = 1 / (n * ka + H * qa + R * ya + ca),
                e[Z] = (d * ka + q * qa + M * ya + S) * k,
                e[Z + 1] = (l * ka + E * qa + O * ya + W) * k,
                e[Z + 2] = (m * ka + F * qa + Q * ya + ba) * k;
        return this
    },
    applyNormalMatrix: function(d) {
        var e = this.array;
        d = d.elements;
        if (this.Ee)
            for (var k = 0, l = this.count, m = 0; k < l; k++,
            m = 3 * k) {
                var n = Cg(e[m]);
                var q = Cg(e[m + 1]);
                var E = Cg(e[m + 2]);
                var F = d[0] * n + d[3] * q + d[6] * E;
                var H = d[1] * n + d[4] * q + d[7] * E;
                n = d[2] * n + d[5] * q + d[8] * E;
                q = F * F + H * H + n * n;
                q = 0 === q ? 0 : 1 / Math.sqrt(q);
                e[m] = Dg(F * q);
                e[m + 1] = Dg(H * q);
                e[m + 2] = Dg(n * q)
            }
        else
            for (k = 0,
            l = this.count,
            m = 0; k < l; k++,
            m = 3 * k)
                n = e[m],
                q = e[m + 1],
                E = e[m + 2],
                F = d[0] * n + d[3] * q + d[6] * E,
                H = d[1] * n + d[4] * q + d[7] * E,
                n = d[2] * n + d[5] * q + d[8] * E,
                q = F * F + H * H + n * n,
                q = 0 === q ? 0 : 1 / Math.sqrt(q),
                e[m] = F * q,
                e[m + 1] = H * q,
                e[m + 2] = n * q;
        return this
    },
    transformDirection: function(d) {
        var e = this.array;
        d = d.elements;
        if (this.Ee)
            for (var k = 0, l = this.count, m = 0; k < l; k++,
            m = 3 * k) {
                var n = Cg(e[m]);
                var q = Cg(e[m + 1]);
                var E = Cg(e[m + 2]);
                var F = d[0] * n + d[4] * q + d[8] * E;
                var H = d[1] * n + d[5] * q + d[9] * E;
                n = d[2] * n + d[6] * q + d[10] * E;
                q = F * F + H * H + n * n;
                q = 0 === q ? 0 : 1 / Math.sqrt(q);
                e[m] = Dg(F * q);
                e[m + 1] = Dg(H * q);
                e[m + 2] = Dg(n * q)
            }
        else
            for (k = 0,
            l = this.count,
            m = 0; k < l; k++,
            m = 3 * k)
                n = e[m],
                q = e[m + 1],
                E = e[m + 2],
                F = d[0] * n + d[4] * q + d[8] * E,
                H = d[1] * n + d[5] * q + d[9] * E,
                n = d[2] * n + d[6] * q + d[10] * E,
                q = F * F + H * H + n * n,
                q = 0 === q ? 0 : 1 / Math.sqrt(q),
                e[m] = F * q,
                e[m + 1] = H * q,
                e[m + 2] = n * q;
        return this
    },
    set: function(d, e) {
        void 0 === e && (e = 0);
        this.array.set(d, e);
        return this
    },
    Gb: function(d) {
        return this.array[d * this.itemSize]
    },
    setX: function(d, e) {
        this.array[d * this.itemSize] = e;
        return this
    },
    Ym: function(d) {
        return this.array[d * this.itemSize + 1]
    },
    setY: function(d, e) {
        this.array[d * this.itemSize + 1] = e;
        return this
    },
    cp: function(d) {
        return this.array[d * this.itemSize + 2]
    },
    setZ: function(d, e) {
        this.array[d * this.itemSize + 2] = e;
        return this
    },
    i2: function(d) {
        return this.array[d * this.itemSize + 3]
    },
    Yp: function(d, e, k, l) {
        d *= this.itemSize;
        this.array[d] = e;
        this.array[d + 1] = k;
        this.array[d + 2] = l;
        return this
    },
    Fpa: function(d) {
        this.iH = d;
        return this
    },
    clone: function() {
        return new this.constructor(this.array,this.itemSize).copy(this)
    },
    toJSON: function() {
        return {
            itemSize: this.itemSize,
            type: this.array.constructor.name,
            array: Array.prototype.slice.call(this.array),
            normalized: this.normalized
        }
    }
});
Ey.prototype = Object.create(mc.prototype);
Ey.prototype.constructor = Ey;
$p.prototype = Object.create(mc.prototype);
$p.prototype.constructor = $p;
Fy.prototype = Object.create(mc.prototype);
Fy.prototype.constructor = Fy;
Gy.prototype = Object.create(mc.prototype);
Gy.prototype.constructor = Gy;
Zl.prototype = Object.create(mc.prototype);
Zl.prototype.constructor = Zl;
Hy.prototype = Object.create(mc.prototype);
Hy.prototype.constructor = Hy;
Nn.prototype = Object.create(mc.prototype);
Nn.prototype.constructor = Nn;
Nm = class extends mc {
    constructor(d, e, k) {
        super(new Uint16Array(d), e, k);
        this.Ee = !0
    }
}
;
yc.prototype = Object.create(mc.prototype);
yc.prototype.constructor = yc;
Iy.prototype = Object.create(mc.prototype);
Iy.prototype.constructor = Iy