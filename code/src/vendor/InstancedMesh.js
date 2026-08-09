oc();
a9();
zs();
sE();
Ac();
br = new zj;
br.depthPacking = fz;
br.gu = !0;
br.defines = {
    INSTANCE_TRANSFORM: ""
};
RA = 1e7;
SA = -1e7;
qx = ji.distanceRGBA;
xS = Ft.clone(qx.uniforms);
yS = {
    USE_SHADOWMAP: "",
    INSTANCE_TRANSFORM: ""
};
dK = new Ce({
    defines: yS,
    uniforms: xS,
    vertexShader: qx.vertexShader,
    fragmentShader: qx.fragmentShader,
    gu: !0
});
kd.prototype = Object.create(vc.prototype);
kd.constructor = kd;
Object.defineProperties(kd.prototype, {
    material: {
        set: function(d) {
            this.e4(d);
            this.$X = d
        },
        get: function() {
            return this.$X
        }
    },
    VG: {
        set: function(d) {
            this.Nf = d;
            this.Cg(d);
            this.Ya.forEach(e => e.VG = d);
            this.OL();
            this.pA = new Uint16Array(d);
            this.Te >= this.Ty && this.XO();
            this.xc.Ct = d
        },
        get: function() {
            return this.Nf
        }
    },
    geometry: {
        set: function(d) {
            d.attributes.instancePosition ? (this.xc = new Nq,
            this.OL()) : this.xc = d
        },
        get: function() {
            return this.xc
        }
    }
});
kd.prototype.update = function() {}
;
kd.prototype.dua = function(d, e) {
    this.e4(e);
    this.$X[d] = e;
    e.needsUpdate = !0
}
;
kd.prototype.e4 = function(d) {
    (Array.isArray(d) ? d : [d]).forEach(e => {
        e.defines ? (e.defines.INSTANCE_TRANSFORM = "",
        this.pZ ? e.defines.INSTANCE_UNIFORM = "" : delete e.defines.INSTANCE_UNIFORM,
        this.Qx ? e.defines.INSTANCE_MATRIX_NORMAL_IN_SHADER = "" : delete e.defines.INSTANCE_MATRIX_NORMAL_IN_SHADER,
        this.St ? e.defines.INSTANCE_TEXTURE_ID = "" : delete e.defines.INSTANCE_TEXTURE_ID,
        this.xt ? e.defines.INSTANCE_COLOR = "" : delete e.defines.INSTANCE_COLOR,
        this.Gt ? e.defines.INSTANCE_OPACITY = "" : delete e.defines.INSTANCE_OPACITY) : (e.defines = {
            INSTANCE_TRANSFORM: ""
        },
        this.pZ && (e.defines.INSTANCE_UNIFORM = ""),
        this.Qx && (e.defines.INSTANCE_MATRIX_NORMAL_IN_SHADER = ""),
        this.St && (e.defines.INSTANCE_TEXTURE_ID = ""),
        this.xt && (e.defines.INSTANCE_COLOR = ""),
        this.Gt && (e.defines.INSTANCE_OPACITY = ""))
    }
    )
}
;
lk = new pa;
oh = new pa;
ph = new pa;
kd.prototype.iu = function() {
    if (this.frustumCulled) {
        var d = Ka.time;
        if (!(d - this.mE < 150)) {
            this.mE = d;
            oh.set(1e7, 1e7, 1e7);
            ph.set(-1e7, -1e7, -1e7);
            d = 0;
            for (var e = this.Nf; d < e; d++)
                this.fQ ? this.Oka(d, lk) : this.Nka(d, lk),
                oh.x = Math.min(oh.x, lk.x),
                oh.y = Math.min(oh.y, lk.y),
                oh.z = Math.min(oh.z, lk.z),
                ph.x = Math.max(ph.x, lk.x),
                ph.y = Math.max(ph.y, lk.y),
                ph.z = Math.max(ph.z, lk.z);
            this.Md.center.x = .5 * (oh.x + ph.x);
            this.Md.center.y = .5 * (oh.y + ph.y);
            this.Md.center.z = .5 * (oh.z + ph.z);
            this.xc.Z || this.xc.La();
            void 0 === this.$W && (this.$W = Math.max(Math.abs(this.xc.Z.center.x), Math.abs(this.xc.Z.center.y), Math.abs(this.xc.Z.center.z)));
            this.Md.radius = .5 * Math.max(Math.abs(ph.x - oh.x), Math.abs(ph.y - oh.y), Math.abs(ph.z - oh.z)) + this.xc.Z.radius + this.$W;
            this.uf.copy(this.Md.center);
            this.rg = this.Md.radius;
            this.Pf = 2 * this.rg;
            this.Ho = this.Pf * this.Pf * 2
        }
    }
}
;
kd.prototype.Bs = function(d, e) {
    var k = d << 4
      , l = this.Ro
      , m = this.ih;
    l || (Math.abs(m[k] - e[0]) > .001 || Math.abs(m[k + 1] - e[1]) > .001 || Math.abs(m[k + 2] - e[2]) > .001 || Math.abs(m[k + 4] - e[4]) > .001 || Math.abs(m[k + 5] - e[5]) > .001 || Math.abs(m[k + 6] - e[6]) > .001 || Math.abs(m[k + 8] - e[8]) > .001 || Math.abs(m[k + 9] - e[9]) > .001 || Math.abs(m[k + 10] - e[10]) > .001 ? (l = !0,
    m[k] = e[0],
    m[k + 1] = e[1],
    m[k + 2] = e[2],
    m[k + 4] = e[4],
    m[k + 5] = e[5],
    m[k + 6] = e[6],
    m[k + 8] = e[8],
    m[k + 9] = e[9],
    m[k + 10] = e[10]) : (Math.abs(m[k + 12] - e[12]) > .001 || Math.abs(m[k + 13] - e[13]) > .001 || Math.abs(m[k + 14] - e[14]) > .001) && (l = !0));
    l && this.pB(d, e);
    return l
}
;
kd.prototype.fua = function(d, e, k) {
    var l = d << 4
      , m = e[k]
      , n = e[k + 1]
      , q = e[k + 2]
      , E = e[k + 3]
      , F = m + m
      , H = n + n
      , M = q + q
      , O = m * F
      , Q = m * H
      , R = m * M;
    m = n * H;
    n *= M;
    q *= M;
    var S = E * F
      , W = E * H;
    F = E * M;
    E = 1 - (m + q);
    M = Q + F;
    H = R - W;
    Q -= F;
    q = 1 - (O + q);
    F = n + S;
    R += W;
    n -= S;
    O = 1 - (O + m);
    m = e[k + 4];
    S = e[k + 5];
    e = e[k + 6];
    k = this.Ro;
    W = this.ih;
    (Math.abs(W[l] - E) > .001 || Math.abs(W[l + 1] - M) > .001 || Math.abs(W[l + 2] - H) > .001 || Math.abs(W[l + 4] - Q) > .001 || Math.abs(W[l + 5] - q) > .001 || Math.abs(W[l + 6] - F) > .001 || Math.abs(W[l + 8] - R) > .001 || Math.abs(W[l + 9] - n) > .001 || Math.abs(W[l + 10] - O) > .001 || Math.abs(W[l + 12] - m) > .001 || Math.abs(W[l + 13] - S) > .001 || Math.abs(W[l + 14] - e) > .001) && (k = !0,
    this.Qb[l] = W[l] = E,
    this.Qb[l + 1] = W[l + 1] = M,
    this.Qb[l + 2] = W[l + 2] = H,
    this.Qb[l + 4] = W[l + 4] = Q,
    this.Qb[l + 5] = W[l + 5] = q,
    this.Qb[l + 6] = W[l + 6] = F,
    this.Qb[l + 8] = W[l + 8] = R,
    this.Qb[l + 9] = W[l + 9] = n,
    this.Qb[l + 10] = W[l + 10] = O,
    this.Qb[l + 12] = W[l + 12] = m,
    this.Qb[l + 13] = W[l + 13] = S,
    this.Qb[l + 14] = W[l + 14] = e);
    k && this.HG(d);
    return k
}
;
kd.prototype.gua = function(d) {
    this.Qb[13 + (d << 4)] += 99999999;
    this.Ro = !0;
    this.To = Math.min(this.To, d);
    this.So = Math.max(this.So, d)
}
;
kd.prototype.pB = function(d, e) {
    var k = d << 4;
    this.Qb[k] = e[0];
    this.Qb[k + 1] = e[1];
    this.Qb[k + 2] = e[2];
    this.Qb[k + 4] = e[4];
    this.Qb[k + 5] = e[5];
    this.Qb[k + 6] = e[6];
    this.Qb[k + 8] = e[8];
    this.Qb[k + 9] = e[9];
    this.Qb[k + 10] = e[10];
    this.Qb[k + 12] = e[12];
    this.Qb[k + 13] = e[13];
    this.Qb[k + 14] = e[14];
    this.ih[k + 12] = e[12];
    this.ih[k + 13] = e[13];
    this.ih[k + 14] = e[14];
    this.HG(d)
}
;
kd.prototype.B4 = function(d, e) {
    var k = d << 4
      , l = this.Qb
      , m = e.elements;
    e = l[k];
    var n = l[k + 1]
      , q = l[k + 2]
      , E = l[k + 4]
      , F = l[k + 5]
      , H = l[k + 6]
      , M = l[k + 8]
      , O = l[k + 9]
      , Q = l[k + 10]
      , R = l[k + 12]
      , S = l[k + 13]
      , W = l[k + 14]
      , ba = m[0]
      , ca = m[1]
      , fa = m[2]
      , la = m[4]
      , Z = m[5]
      , ka = m[6]
      , qa = m[8]
      , ya = m[9]
      , ja = m[10]
      , wa = m[12]
      , xa = m[13];
    m = m[14];
    l[k] = e * ba + E * ca + M * fa;
    l[k + 1] = n * ba + F * ca + O * fa;
    l[k + 2] = q * ba + H * ca + Q * fa;
    l[k + 4] = e * la + E * Z + M * ka;
    l[k + 5] = n * la + F * Z + O * ka;
    l[k + 6] = q * la + H * Z + Q * ka;
    l[k + 8] = e * qa + E * ya + M * ja;
    l[k + 9] = n * qa + F * ya + O * ja;
    l[k + 10] = q * qa + H * ya + Q * ja;
    l[k + 12] = e * wa + E * xa + M * m + R;
    l[k + 13] = n * wa + F * xa + O * m + S;
    l[k + 14] = q * wa + H * xa + Q * m + W;
    this.ih[k + 12] = l[k + 12];
    this.ih[k + 13] = l[k + 13];
    this.ih[k + 14] = l[k + 14];
    this.HG(d)
}
;
Ei = new Oe;
kd.prototype.HG = function(d) {
    var e = d << 4;
    if (!this.Qx) {
        let k = Ei.elements
          , l = this.Qb;
        k[0] = l[e];
        k[1] = l[e + 1];
        k[2] = l[e + 2];
        k[3] = l[e + 4];
        k[4] = l[e + 5];
        k[5] = l[e + 6];
        k[6] = l[e + 8];
        k[7] = l[e + 9];
        k[8] = l[e + 10];
        e = 9 * d;
        this.fj[e++] = Ei.elements[0];
        this.fj[e++] = Ei.elements[1];
        this.fj[e++] = Ei.elements[2];
        this.fj[e++] = Ei.elements[3];
        this.fj[e++] = Ei.elements[4];
        this.fj[e++] = Ei.elements[5];
        this.fj[e++] = Ei.elements[6];
        this.fj[e++] = Ei.elements[7];
        this.fj[e] = Ei.elements[8]
    }
    this.Ro = !0;
    this.To = Math.min(this.To, d);
    this.So = Math.max(this.So, d);
    this.uQ = !0
}
;
kd.prototype.R7 = function(d, e, k, l) {
    var m = 3 * d
      , n = m + d
      , q = !1;
    (Math.abs(this.es[m] - e.x) > .001 || Math.abs(this.es[m + 1] - e.y) > .001 || Math.abs(this.es[m + 2] - e.z) > .001) && (this.es[m] = e.x,
    this.es[m + 1] = e.y,
    this.es[m + 2] = e.z,
    q = !0);
    (q || Math.abs(this.UA[n + 3] - k._w) > .001) && (this.UA[n] = k._x,
    this.UA[n + 1] = k._y,
    this.UA[n + 2] = k._z,
    this.UA[n + 3] = k._w,
    q = !0);
    (q || Math.abs(this.Zv[m] - l.x) > .001 || Math.abs(this.Zv[m + 1] - l.y) > .001 || Math.abs(this.Zv[m + 2] - l.z) > .001) && (this.Zv[m] = l.x,
    this.Zv[m + 1] = l.y,
    this.Zv[m + 2] = l.z,
    q = !0);
    q && (this.Ro = !0,
    this.To = Math.min(this.To, d),
    this.So = Math.max(this.So, d))
}
;
kd.prototype.wua = function(d, e) {
    false,
    this.C8[d] !== e && (this.C8[d] = e,
    this.needsUpdate("textureIds", e))
}
;
kd.prototype.Mta = function(d, e) {
    this.xt ? (this.lN[3 * d] = e.r,
    this.lN[3 * d + 1] = e.g,
    this.lN[3 * d + 2] = e.b) : console.warn("InstancedMesh: color not enabled")
}
;
kd.prototype.ZH = function(d, e) {
    this.Gt ? this.Hpa[d] = e : console.warn("InstancedMesh: opacity not enabled")
}
;
kd.prototype.Nka = function(d, e) {
    var k = this.es;
    d *= 3;
    e ? e.set(k[d++], k[d++], k[d]) : new pa(k[d++],k[d++],k[d])
}
;
kd.prototype.Oka = function(d, e) {
    d <<= 4;
    e.set(this.ih[d + 12], this.ih[d + 13], this.ih[d + 14])
}
;
kd.prototype.XO = function() {
    this.Ty = 2 * this.Ty;
    var d = new Int32Array(this.Ty);
    this.Gj && (d.length < this.Gj.length ? d.set(this.Gj.subarray(0, d.length)) : d.set(this.Gj));
    this.Gj = d
}
;
kd.prototype.TR = function() {
    this.Cm = {};
    this.cu = [];
    this.QM = [];
    this.Te = 0
}
;
kd.prototype.L6 = function(d) {
    var e = this.cu.indexOf(d);
    if (-1 !== e) {
        this.cu.splice(e, 1);
        this.QM.splice(e, 1);
        d = Object.values(this.Cm).indexOf(d);
        e = Object.keys(this.Cm)[d];
        delete this.Cm[e];
        d = this.Gj;
        e = this.Gj.indexOf(parseInt(e, 10));
        var k = this.Te;
        if (e < 0)
            throw Error("Cannot start below 0");
        for (let l = e, m = k - 1; l < m; l++)
            d[l] = d[l + 1];
        for (let l = k - 1, m = k; l < m; l++)
            d[l] = 0;
        this.Gj = d;
        this.Te--;
        false
    }
}
;
kd.prototype.xR = function(d, e) {
    if (!this.cu.includes(d)) {
        e = Math.round(1e4 * e);
        false;
        for (; this.Cm[e]; )
            e++;
        this.Te + 1 >= this.Ty && this.XO();
        false;
        this.Gj[this.Te] = e;
        this.Cm[e] = d;
        this.cu.push(d);
        this.QM.push(d.uf);
        this.Te++;
        this.Te > this.VG && (this.VG = Math.min(100, 2 * this.Te));
        false
    }
}
;
kd.prototype.e9 = function() {
    this.uQ && (this.iu(),
    this.Ro = this.uQ = !1)
}
;
kd.prototype.Cg = function(d) {
    this.xc.dn = d
}
;
kd.prototype.Wt = function(d) {
    void 0 === this.Ld && (this.Ld = 0);
    if (this.Ld >= this.Nf)
        return console.warn("InstancedMesh pool full"),
        -1;
    var e = this.Ld;
    this.pB(e, d);
    this.needsUpdate("matrix", e);
    this.Ld++;
    this.Cg(this.Ld);
    return e
}
;
kd.prototype.LH = function(d) {
    if (void 0 === this.Ld || 0 === this.Ld)
        return -1;
    this.Ld--;
    if (d < this.Ld)
        return this.Iva(this.Ld, d),
        this.Cg(this.Ld),
        d;
    this.Cg(this.Ld);
    return -1
}
;
kd.prototype.Iva = function(d, e) {
    d <<= 4;
    for (var k = e << 4, l = this.Qb, m = 0; m < 16; m++)
        l[k + m] = l[d + m];
    this.ih[k + 12] = l[k + 12];
    this.ih[k + 13] = l[k + 13];
    this.ih[k + 14] = l[k + 14];
    this.HG(e)
}
;
kd.prototype.ova = function() {
    if (this.Te) {
        var d = this.Gj;
        d.length > this.Te && (d = d.subarray(0, this.Te));
        d.sort();
        return d
    }
}
;
kd.prototype.uT = function(d, e) {
    var k = !1;
    this.AQ % 200 === 0 && this.AQ < 1e3 && this.cu.forEach(F => {
        F.H.version = -10;
        F.$()
    }
    );
    this.AQ++ % 10 === 0 && (k = d && d.Hla(this.cu, this.QM, e));
    if (this.kQ || k) {
        this.kQ = !1;
        false;
        if (this.Te) {
            d = Math.min(this.Nf, this.Te);
            var l = this.Cm
              , m = this.Gj;
            m.length > this.Te && (m = m.subarray(0, this.Te));
            m.sort();
            e = [];
            var n = 0
              , q = 0;
            if (d < 500) {
                k = 0;
                for (var E = d; k < E; k++)
                    (n = m[k]) && l[n] && l[n].inFrustum && (q++,
                    e.push(l[n]))
            } else
                for (e = Array(d),
                k = 0,
                E = d; k < E; k++)
                    (n = m[k]) && l[n] && l[n].inFrustum ? (e[k] = l[n],
                    q++) : e[k] = null;
            this.Cg(q);
            d = Math.min(d, q, 500);
            if (this.fQ)
                for (k = 0; k < d; k++)
                    (l = e[k]) && this.pA[k] !== l.H.version && (this.pA[k] = l.H.version,
                    this.Bs(k, l.H.elements),
                    l.gk());
            else
                for (k = 0; k < d; k++)
                    (l = e[k]) && this.pA[k] !== l.H.version && (this.pA[k] = l.H.version,
                    this.R7(k, l.position, l.quaternion, l.scale),
                    this.Bs(k, l.H.elements),
                    l.gk());
            this.iu();
            this.Yv()
        }
    }
}
;
kd.prototype.Yv = function() {
    this.Ro && (false,
    this.needsUpdate("matrix", this.To, this.So),
    this.Ro = !1,
    this.To = RA,
    this.So = SA)
}
;
kd.prototype.gk = Tc.Tr;
kd.prototype.ZG = Tc.Tr;
kd.prototype.Xp = function(d, e, k) {
    var l = -1 !== d.Bh.count;
    if (void 0 === e)
        d.Bh.offset = 0,
        d.Bh.count = -1;
    else {
        var m = e * d.itemSize
          , n = +d.itemSize;
        k && (n = (k + 1 - e) * d.itemSize);
        l ? (e = Math.min(m, d.Bh.offset),
        m = Math.max(m + n, d.Bh.offset + d.Bh.count),
        d.Bh.offset = e,
        d.Bh.count = m - e) : (d.Bh.offset = m,
        d.Bh.count = n)
    }
}
;
kd.prototype.needsUpdate = function(d, e, k) {
    switch (d) {
    case "matrix":
        this.Xp(this.l4, e, k);
        this.l4.needsUpdate = !0;
        this.wA && (this.Xp(this.wA, e, k),
        this.wA.needsUpdate = !0);
        break;
    case "position":
        this.Xp(this.X5, e, k);
        this.X5.needsUpdate = !0;
        break;
    case "quaternion":
        this.Xp(this.q6, e, k);
        this.q6.needsUpdate = !0;
        break;
    case "scale":
        this.Xp(this.r7, e, k);
        this.r7.needsUpdate = !0;
        break;
    case "textureIds":
        this.Xp(this.D8, e, k);
        this.D8.needsUpdate = !0;
        break;
    case "colors":
        this.Xp(this.mN, e, k);
        this.mN.needsUpdate = !0;
        break;
    case "opacities":
        this.Xp(this.f5, e, k);
        this.f5.needsUpdate = !0;
        break;
    default:
        throw Error("InstancedMesh.needsUpdate() without attribute prohibited. Use explicit attributes i.e. needsUpdate('matrix')")
    }
}
;
kd.prototype.OL = function() {
    var d = {
        instancePosition: [new Float32Array(3 * this.Nf), 3, !1, 1],
        instanceQuaternion: [new Float32Array(4 * this.Nf), 4, !1, 1],
        instanceScale: [new Float32Array(3 * this.Nf), 3, !1, 1]
    };
    this.St && (d.instanceTextureId = [new Uint16Array(this.Nf), 1, !1, 1]);
    this.xt && (d.instanceColor = [new Float32Array(3 * this.Nf), 3, !1, 1]);
    this.Gt && (d.instanceOpacity = [new Float32Array(this.Nf), 1, !0, 1]);
    Object.keys(d).forEach(l => {
        var m = new um(...d[l]);
        m.name = l;
        this.$ba && (m.sB ? m.sB(zC) : m.dynamic = !0);
        this.xc.setAttribute ? this.xc.setAttribute(l, m) : this.xc.addAttribute(l, m)
    }
    );
    this.en = new um(new Float32Array(16 * this.Nf),16);
    this.en.name = "instanceMatrixNew";
    this.Qx || (this.fn = new um(new Float32Array(9 * this.Nf),9),
    this.fn.name = "instanceMatrixNormal",
    this.wA = this.fn,
    this.fj = this.fn.array);
    this.l4 = this.en;
    this.X5 = this.xc.attributes.instancePosition;
    this.q6 = this.xc.attributes.instanceQuaternion;
    this.r7 = this.xc.attributes.instanceScale;
    this.St && (this.D8 = this.xc.attributes.instanceTextureId);
    this.xt && (this.mN = this.xc.attributes.instanceColor);
    this.Gt && (this.f5 = this.xc.attributes.instanceOpacity);
    this.Qb = this.en.array;
    for (var e = 0, k = this.Nf; e < k; e++)
        this.Qb[16 * e + 15] = 1;
    this.ih = Array.from(this.Qb);
    this.es = this.xc.attributes.instancePosition.array;
    this.UA = this.xc.attributes.instanceQuaternion.array;
    this.Zv = this.xc.attributes.instanceScale.array;
    this.St && (this.C8 = this.xc.attributes.instanceTextureId.array);
    this.xt && (this.lN = this.xc.attributes.instanceColor.array);
    this.Gt && (this.Hpa = this.xc.attributes.instanceOpacity.array)
}
;
"undefined" !== typeof window && (window.InstancedMesh = kd)