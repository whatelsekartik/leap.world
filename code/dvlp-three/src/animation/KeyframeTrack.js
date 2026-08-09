Zc();
dR();
sD();
eR();
rD();
Object.assign(tg, {
    toJSON: function(d) {
        var e = d.constructor;
        if (void 0 !== e.toJSON)
            e = e.toJSON(d);
        else {
            e = {
                name: d.name,
                times: Re.ku(d.times, Array),
                values: Re.ku(d.values, Array)
            };
            var k = d.T1();
            k !== d.mq && (e.Qz = k)
        }
        e.type = d.Hk;
        return e
    }
});
Object.assign(tg.prototype, {
    constructor: tg,
    Waa: Float32Array,
    TJ: Float32Array,
    mq: Vm,
    UU: function(d) {
        return new Vz(this.times,this.values,this.Qj(),d)
    },
    Ow: function(d) {
        return new su(this.times,this.values,this.Qj(),d)
    },
    Pw: function(d) {
        return new Uz(this.times,this.values,this.Qj(),d)
    },
    F7: function(d) {
        switch (d) {
        case Xo:
            var e = this.UU;
            break;
        case Vm:
            e = this.Ow;
            break;
        case nw:
            e = this.Pw
        }
        if (void 0 === e) {
            e = "unsupported interpolation for " + this.Hk + " keyframe track named " + this.name;
            if (void 0 === this.No) {
                if (d === this.mq)
                    throw Error(e);
                this.F7(this.mq)
            }
            console.warn("THREE.KeyframeTrack:", e);
            return this
        }
        this.No = e;
        return this
    },
    T1: function() {
        switch (this.No) {
        case this.UU:
            return Xo;
        case this.Ow:
            return Vm;
        case this.Pw:
            return nw
        }
    },
    Qj: function() {
        return this.values.length / this.times.length
    },
    shift: function(d) {
        if (0 !== d)
            for (var e = this.times, k = 0, l = e.length; k !== l; ++k)
                e[k] += d;
        return this
    },
    scale: function(d) {
        if (1 !== d)
            for (var e = this.times, k = 0, l = e.length; k !== l; ++k)
                e[k] *= d;
        return this
    },
    trim: function(d, e) {
        for (var k = this.times, l = k.length, m = 0, n = l - 1; m !== l && k[m] < d; )
            ++m;
        for (; -1 !== n && k[n] > e; )
            --n;
        ++n;
        0 === m && n === l || (m >= n && (n = Math.max(n, 1),
        m = n - 1),
        d = this.Qj(),
        this.times = Re.Sk(k, m, n),
        this.values = Re.Sk(this.values, m * d, n * d));
        return this
    },
    validate: function() {
        var d = !0
          , e = this.Qj();
        e - Math.floor(e) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this),
        d = !1);
        var k = this.times;
        e = this.values;
        var l = k.length;
        0 === l && (console.error("THREE.KeyframeTrack: Track is empty.", this),
        d = !1);
        for (var m = null, n = 0; n !== l; n++) {
            var q = k[n];
            if ("number" === typeof q && isNaN(q)) {
                console.error("THREE.KeyframeTrack: Time is not a valid number.", this, n, q);
                d = !1;
                break
            }
            if (null !== m && m > q) {
                console.error("THREE.KeyframeTrack: Out of order keys.", this, n, q, m);
                d = !1;
                break
            }
            m = q
        }
        if (void 0 !== e && Re.B3(e))
            for (n = 0,
            k = e.length; n !== k; ++n)
                if (l = e[n],
                isNaN(l)) {
                    console.error("THREE.KeyframeTrack: Value is not a valid number.", this, n, l);
                    d = !1;
                    break
                }
        return d
    },
    h5: function() {
        for (var d = Re.Sk(this.times), e = Re.Sk(this.values), k = this.Qj(), l = this.T1() === nw, m = 1, n = d.length - 1, q = 1; q < n; ++q) {
            var E = !1
              , F = d[q];
            if (F !== d[q + 1] && (1 !== q || F !== F[0]))
                if (l)
                    E = !0;
                else {
                    var H = q * k
                      , M = H - k
                      , O = H + k;
                    for (F = 0; F !== k; ++F) {
                        var Q = e[H + F];
                        if (Q !== e[M + F] || Q !== e[O + F]) {
                            E = !0;
                            break
                        }
                    }
                }
            if (E) {
                if (q !== m)
                    for (d[m] = d[q],
                    E = q * k,
                    H = m * k,
                    F = 0; F !== k; ++F)
                        e[H + F] = e[E + F];
                ++m
            }
        }
        if (n > 0) {
            d[m] = d[n];
            E = n * k;
            H = m * k;
            for (F = 0; F !== k; ++F)
                e[H + F] = e[E + F];
            ++m
        }
        m !== d.length ? (this.times = Re.Sk(d, 0, m),
        this.values = Re.Sk(e, 0, m * k)) : (this.times = d,
        this.values = e);
        return this
    },
    clone: function() {
        var d = Re.Sk(this.times, 0)
          , e = Re.Sk(this.values, 0);
        d = new this.constructor(this.name,d,e);
        d.No = this.No;
        return d
    }
})