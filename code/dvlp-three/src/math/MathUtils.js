for (Ne = 0; Ne < 256; Ne++)
    Ne.toString(16);
Tc = {
    Rn: Math.PI / 180,
    nC: 180 / Math.PI,
    Tr: function() {},
    bi: function() {
        var d = Math.trunc(4294967296 * Math.random())
          , e = Math.trunc(4294967296 * Math.random());
        return "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[d >>> 0 & 63] + "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[d >>> 6 & 63] + "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[d >>> 12 & 63] + "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[d >>> 18 & 63] + "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[d >>> 24 & 63] + "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[d >>> 30 & 63] + "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[e >>> 0 & 63] + "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[e >>> 6 & 63] + "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[e >>> 12 & 63] + "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[e >>> 18 & 63] + "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[e >>> 24 & 63] + "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[e >>> 30 & 63]
    },
    clamp: function(d, e, k) {
        return Math.max(e, Math.min(k, d))
    },
    mja: function(d, e) {
        return (d % e + e) % e
    },
    EEa: function(d, e, k, l, m) {
        return l + (d - e) * (m - l) / (k - e)
    },
    lerp: function(d, e, k) {
        return (1 - k) * d + k * e
    },
    GHa: function(d, e, k) {
        if (d <= e)
            return 0;
        if (d >= k)
            return 1;
        d = (d - e) / (k - e);
        return d * d * (3 - 2 * d)
    },
    EHa: function(d, e, k) {
        if (d <= e)
            return 0;
        if (d >= k)
            return 1;
        d = (d - e) / (k - e);
        return d * d * d * (d * (6 * d - 15) + 10)
    },
    VFa: function(d, e) {
        return d + Math.floor(Math.random() * (e - d + 1))
    },
    randFloat: function(d, e) {
        return d + Math.random() * (e - d)
    },
    UFa: function(d) {
        return d * (.5 - Math.random())
    },
    kia: function(d) {
        return d * Tc.Rn
    },
    r6: function(d) {
        return d * Tc.nC
    },
    wP: function(d) {
        return 0 === (d & d - 1) && 0 !== d
    },
    uga: function(d) {
        return Math.pow(2, Math.ceil(Math.log(d) / Math.LN2))
    },
    Uja: function(d) {
        return Math.pow(2, Math.floor(Math.log(d) / Math.LN2))
    },
    gHa: function(d, e, k, l, m) {
        var n = Math.cos
          , q = Math.sin
          , E = n(k / 2);
        k = q(k / 2);
        var F = n((e + l) / 2)
          , H = q((e + l) / 2)
          , M = n((e - l) / 2)
          , O = q((e - l) / 2);
        n = n((l - e) / 2);
        e = q((l - e) / 2);
        switch (m) {
        case "XYX":
            d.set(E * H, k * M, k * O, E * F);
            break;
        case "YZY":
            d.set(k * O, E * H, k * M, E * F);
            break;
        case "ZXZ":
            d.set(k * M, k * O, E * H, E * F);
            break;
        case "XZX":
            d.set(E * H, k * e, k * n, E * F);
            break;
        case "YXY":
            d.set(k * n, E * H, k * e, E * F);
            break;
        case "ZYZ":
            d.set(k * e, k * n, E * H, E * F);
            break;
        default:
            console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + m)
        }
    },
    tF(d) {
        if ("undefined" !== typeof Float16Array)
            return new Uint16Array(new Float16Array(d).buffer);
        var e = new Int32Array(d.buffer)
          , k = new Uint16Array(d.length)
          , l = 0;
        for (d = d.length; l < d; l++) {
            var m = e[l]
              , n = m >> 16 & 32768
              , q = m >> 12 & 2047
              , E = m >> 23 & 255;
            E < 103 || (E > 142 ? (n |= 31744,
            n |= (255 == E ? 0 : 1) && 8388607 & m) : E < 113 ? (q |= 2048,
            n |= (q >> 114 - E) + (q >> 113 - E & 1)) : (n |= E - 112 << 10 | q >> 1,
            n += 1 & q));
            k[l] = n
        }
        return k
    },
    Sja(d) {
        if ("undefined" !== typeof Float16Array)
            return new Float32Array(new Float16Array(d.buffer));
        var e = new Float32Array(d.length);
        for (let k = 0; k < d.length; k++)
            e[k] = rG(d[k]);
        return e
    }
};
sy = new Float32Array(1);
qG = new Int32Array(sy.buffer);
Tc.HO = rG;
Tc.H8 = zW