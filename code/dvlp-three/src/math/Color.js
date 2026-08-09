VN();
we();
WN = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074
};
Vg = {
    h: 0,
    s: 0,
    l: 0
};
Vr = {
    h: 0,
    s: 0,
    l: 0
};
Object.assign(tc.prototype, {
    isColor: !0,
    r: 1,
    g: 1,
    b: 1,
    prevR: -1,
    prevG: -1,
    prevB: -1,
    isZero: !1,
    cacheKey: -1,
    sourceColorCacheKey: 0,
    sourceIntensity: 0,
    set: function(d) {
        d && d.isColor ? this.copy(d) : "number" === typeof d ? this.setHex(d) : "string" === typeof d && this.setStyle(d);
        return this
    },
    setScalar: function(d) {
        this.b = this.g = this.r = d;
        this.updateCacheKey();
        return this
    },
    setHex: function(d) {
        d = Math.floor(d);
        this.r = (d >> 16 & 255) / 255;
        this.g = (d >> 8 & 255) / 255;
        this.b = (255 & d) / 255;
        this.updateCacheKey();
        return this
    },
    setRGB: function(d, e, k) {
        this.r = d;
        this.g = e;
        this.b = k;
        this.updateCacheKey();
        return this
    },
    setHSL: function(d, e, k) {
        d = Tc.mja(d, 1);
        e = Tc.clamp(e, 0, 1);
        k = Tc.clamp(k, 0, 1);
        0 === e ? this.r = this.g = this.b = k : (e = k <= .5 ? k * (1 + e) : k + e - k * e,
        k = 2 * k - e,
        this.r = By(k, e, d + 1 / 3),
        this.g = By(k, e, d),
        this.b = By(k, e, d - 1 / 3));
        this.updateCacheKey();
        return this
    },
    setStyle: function(d) {
        function e(q) {
            void 0 !== q && parseFloat(q) < 1 && console.warn("THREE.Color: Alpha component of " + d + " will be ignored.")
        }
        var k;
        if (k = /^((?:rgb|hsl)a?)\(\s*([^\)]*)\)/.exec(d)) {
            var l = k[2];
            switch (k[1]) {
            case "rgb":
            case "rgba":
                if (k = /^(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(,\s*([0-9]*\.?[0-9]+)\s*)?$/.exec(l))
                    return this.r = Math.min(255, parseInt(k[1], 10)) / 255,
                    this.g = Math.min(255, parseInt(k[2], 10)) / 255,
                    this.b = Math.min(255, parseInt(k[3], 10)) / 255,
                    e(k[5]),
                    this.updateCacheKey(),
                    this;
                if (k = /^(\d+)%\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(,\s*([0-9]*\.?[0-9]+)\s*)?$/.exec(l))
                    return this.r = Math.min(100, parseInt(k[1], 10)) / 100,
                    this.g = Math.min(100, parseInt(k[2], 10)) / 100,
                    this.b = Math.min(100, parseInt(k[3], 10)) / 100,
                    e(k[5]),
                    this.updateCacheKey(),
                    this;
                break;
            case "hsl":
            case "hsla":
                if (k = /^([0-9]*\.?[0-9]+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(,\s*([0-9]*\.?[0-9]+)\s*)?$/.exec(l)) {
                    l = parseFloat(k[1]) / 360;
                    var m = parseInt(k[2], 10) / 100
                      , n = parseInt(k[3], 10) / 100;
                    e(k[5]);
                    return this.setHSL(l, m, n)
                }
            }
        } else if (k = /^#([A-Fa-f0-9]+)$/.exec(d)) {
            k = k[1];
            l = k.length;
            if (3 === l)
                return this.r = parseInt(k.charAt(0) + k.charAt(0), 16) / 255,
                this.g = parseInt(k.charAt(1) + k.charAt(1), 16) / 255,
                this.b = parseInt(k.charAt(2) + k.charAt(2), 16) / 255,
                this.updateCacheKey(),
                this;
            if (6 === l)
                return this.r = parseInt(k.charAt(0) + k.charAt(1), 16) / 255,
                this.g = parseInt(k.charAt(2) + k.charAt(3), 16) / 255,
                this.b = parseInt(k.charAt(4) + k.charAt(5), 16) / 255,
                this.updateCacheKey(),
                this
        }
        if (d && d.length > 0)
            return this.setColorName(d);
        this.updateCacheKey();
        return this
    },
    setColorName: function(d) {
        var e = WN[d];
        void 0 !== e ? this.setHex(e) : console.warn("THREE.Color: Unknown color " + d);
        this.updateCacheKey();
        return this
    },
    clone: function() {
        return new this.constructor(this.r,this.g,this.b)
    },
    copy: function(d) {
        if (this.cacheKey === d.cacheKey)
            return this;
        this.r = d.r;
        this.g = d.g;
        this.b = d.b;
        this.updateCacheKey();
        return this
    },
    copyGammaToLinear: function(d, e) {
        void 0 === e && (e = 2);
        this.r = Math.pow(d.r, e);
        this.g = Math.pow(d.g, e);
        this.b = Math.pow(d.b, e);
        this.updateCacheKey();
        return this
    },
    copyLinearToGamma: function(d, e) {
        void 0 === e && (e = 2);
        e = e > 0 ? 1 / e : 1;
        this.r = Math.pow(d.r, e);
        this.g = Math.pow(d.g, e);
        this.b = Math.pow(d.b, e);
        this.updateCacheKey();
        return this
    },
    convertGammaToLinear: function(d) {
        this.copyGammaToLinear(this, d);
        return this
    },
    convertLinearToGamma: function(d) {
        this.copyLinearToGamma(this, d);
        return this
    },
    copySRGBToLinear: function(d) {
        this.r = In(d.r);
        this.g = In(d.g);
        this.b = In(d.b);
        this.updateCacheKey();
        return this
    },
    copyLinearToSRGB: function(d) {
        this.r = Jn(d.r);
        this.g = Jn(d.g);
        this.b = Jn(d.b);
        this.updateCacheKey();
        return this
    },
    convertSRGBToLinear: function() {
        this.copySRGBToLinear(this);
        return this
    },
    convertLinearToSRGB: function() {
        this.copyLinearToSRGB(this);
        return this
    },
    getHex: function() {
        return 255 * this.r << 16 ^ 255 * this.g << 8 ^ 255 * this.b << 0
    },
    getHexString: function() {
        return ("000000" + this.getHex().toString(16)).slice(-6)
    },
    getHSL: function(d) {
        var e = this.r, k = this.g, l = this.b, m = Math.max(e, k, l), n = Math.min(e, k, l), q, E = (n + m) / 2;
        if (n === m)
            n = q = 0;
        else {
            var F = m - n;
            n = E <= .5 ? F / (m + n) : F / (2 - m - n);
            switch (m) {
            case e:
                q = (k - l) / F + (k < l ? 6 : 0);
                break;
            case k:
                q = (l - e) / F + 2;
                break;
            case l:
                q = (e - k) / F + 4
            }
            q /= 6
        }
        d.h = q;
        d.s = n;
        d.l = E;
        return d
    },
    QCa(d, e) {
        e = void 0 === e ? NC.OB : e;
        NC.G9(Wr.copy(this), e);
        d.r = Wr.r;
        d.g = Wr.g;
        d.b = Wr.b;
        return d
    },
    getStyle: function() {
        return "rgb(" + (255 * this.r | 0) + "," + (255 * this.g | 0) + "," + (255 * this.b | 0) + ")"
    },
    offsetHSL: function(d, e, k) {
        this.getHSL(Vg);
        Vg.h += d;
        Vg.s += e;
        Vg.l += k;
        this.setHSL(Vg.h, Vg.s, Vg.l);
        return this
    },
    add: function(d) {
        this.r += d.r;
        this.g += d.g;
        this.b += d.b;
        this.updateCacheKey();
        return this
    },
    addColors: function(d, e) {
        this.r = d.r + e.r;
        this.g = d.g + e.g;
        this.b = d.b + e.b;
        this.updateCacheKey();
        return this
    },
    addScalar: function(d) {
        this.r += d;
        this.g += d;
        this.b += d;
        this.updateCacheKey();
        return this
    },
    sub: function(d) {
        this.r = Math.max(0, this.r - d.r);
        this.g = Math.max(0, this.g - d.g);
        this.b = Math.max(0, this.b - d.b);
        this.updateCacheKey();
        return this
    },
    multiply: function(d) {
        this.r *= d.r;
        this.g *= d.g;
        this.b *= d.b;
        this.updateCacheKey();
        return this
    },
    multiplyScalar: function(d) {
        if (1 === d)
            return this;
        this.r *= d;
        this.g *= d;
        this.b *= d;
        this.updateCacheKey();
        return this
    },
    lerp: function(d, e) {
        this.r += (d.r - this.r) * e;
        this.g += (d.g - this.g) * e;
        this.b += (d.b - this.b) * e;
        this.updateCacheKey();
        return this
    },
    lerpHSL: function(d, e) {
        this.getHSL(Vg);
        d.getHSL(Vr);
        d = Tc.lerp(Vg.h, Vr.h, e);
        var k = Tc.lerp(Vg.s, Vr.s, e);
        e = Tc.lerp(Vg.l, Vr.l, e);
        this.setHSL(d, k, e);
        return this
    },
    equals: function(d) {
        return this.cacheKey === d.cacheKey
    },
    fromArray: function(d, e) {
        void 0 === e && (e = 0);
        this.r = d[e];
        this.g = d[e + 1];
        this.b = d[e + 2];
        this.updateCacheKey();
        return this
    },
    toArray: function(d, e) {
        void 0 === d && (d = []);
        void 0 === e && (e = 0);
        d[e] = this.r;
        d[e + 1] = this.g;
        d[e + 2] = this.b;
        return d
    },
    setWithIntensity: function(d, e) {
        if (this.sourceColorCacheKey === d.cacheKey && this.sourceIntensity === e)
            return !1;
        this.sourceColorCacheKey = d.cacheKey;
        this.sourceIntensity = e;
        if (0 === e)
            return this.zero();
        this.setRGB(d.r * e, d.g * e, d.b * e);
        this.updateCacheKey();
        return !0
    },
    zero: function() {
        this.b = this.g = this.r = 0;
        this.isZero = !0;
        this.cacheKey = 0;
        return this
    },
    updateCacheKey: function() {
        if (this.prevR === this.r && this.prevG === this.g && this.prevB === this.b)
            return this;
        this.prevR = this.r;
        this.prevG = this.g;
        this.prevB = this.b;
        this.isZero = 0 === this.r && 0 === this.g && 0 === this.b;
        this.cacheKey = Math.round(1e6 * this.r) + Math.round(1e3 * this.g) + Math.round(this.b);
        return this
    },
    toJSON: function() {
        return this.getHex()
    }
});
Wr = new tc