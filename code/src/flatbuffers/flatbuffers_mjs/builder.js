kE();
pp();
Su = class {
    constructor(d) {
        this.J = 1;
        this.B = null;
        this.Y = 0;
        this.D = !1;
        this.T = 0;
        this.K = [];
        this.X = 0;
        this.C = !1;
        this.oa = new TextEncoder;
        var d;
        d = d || 1024;
        this.A = Vo.allocate(d);
        this.Sb = d
    }
    clear() {
        this.A.clear();
        this.Sb = this.A.Ac.length;
        this.J = 1;
        this.B = null;
        this.Y = 0;
        this.D = !1;
        this.T = 0;
        this.K = [];
        this.X = 0;
        this.C = !1
    }
    $Z() {
        return this.A.bytes().subarray(this.A.position(), this.A.position() + this.offset())
    }
    lk(d, e) {
        d > this.J && (this.J = d);
        for (var k = 1 + ~(this.A.Ac.length - this.Sb + e) & d - 1; this.Sb < k + d + e; ) {
            let l = this.A.Ac.length;
            this.A = Su.A(this.A);
            this.Sb += this.A.Ac.length - l
        }
        this.pad(k)
    }
    pad(d) {
        for (let e = 0; e < d; e++)
            this.A.PB(--this.Sb, 0)
    }
    PB(d) {
        this.A.PB(--this.Sb, d)
    }
    RT(d) {
        this.A.RT(this.Sb -= 2, d)
    }
    jq(d) {
        this.A.jq(this.Sb -= 4, d)
    }
    Tl(d) {
        this.A.Tl(this.Sb -= 4, d)
    }
    aa(d) {
        this.lk(1, 0);
        this.PB(d)
    }
    N(d) {
        this.lk(2, 0);
        this.RT(d)
    }
    P(d) {
        this.lk(4, 0);
        this.jq(d)
    }
    ma(d) {
        this.lk(4, 0);
        this.Tl(d)
    }
    KZ(d) {
        (this.C || 0 != d) && (this.aa(d),
        this.slot(0))
    }
    Oea(d) {
        (this.C || 0 != d) && (this.P(d),
        this.slot(7))
    }
    Nea(d) {
        (this.C || 0 != d) && (this.ma(d),
        this.slot(2))
    }
    vm(d, e) {
        (this.C || 0 != e) && (this.mM(e),
        this.slot(d))
    }
    Ey(d, e) {
        0 != e && (this.bk(e),
        this.slot(d))
    }
    bk(d) {
        if (d != this.offset())
            throw new TypeError("FlatBuffers: struct must be serialized inline.")
    }
    ha() {
        if (this.D)
            throw new TypeError("FlatBuffers: object serialization must not be nested.")
    }
    slot(d) {
        null !== this.B && (this.B[d] = this.offset())
    }
    offset() {
        return this.A.Ac.length - this.Sb
    }
    static A(d) {
        var e = d.Ac.length;
        if (3221225472 & e)
            throw Error("FlatBuffers: cannot grow buffer beyond 2 gigabytes.");
        var k = e << 1
          , l = Vo.allocate(k);
        l.setPosition(k - e);
        l.bytes().set(d.bytes(), k - e);
        return l
    }
    mM(d) {
        this.lk(xl, 0);
        this.jq(this.offset() - d + xl)
    }
    oI(d) {
        this.ha();
        null == this.B && (this.B = []);
        this.Y = d;
        for (let e = 0; e < d; e++)
            this.B[e] = 0;
        this.D = !0;
        this.T = this.offset()
    }
    fF() {
        if (null == this.B || !this.D)
            throw Error("FlatBuffers: endObject called without startObject");
        this.P(0);
        for (var d = this.offset(), e = this.Y - 1; e >= 0 && 0 == this.B[e]; e--)
            ;
        for (var k = e + 1; e >= 0; e--)
            this.N(0 != this.B[e] ? d - this.B[e] : 0);
        this.N(d - this.T);
        k = (k + 2) * nx;
        this.N(k);
        var l = 0
          , m = this.Sb;
        e = 0;
        a: for (; e < this.K.length; e++) {
            let n = this.A.Ac.length - this.K[e];
            if (k == this.A.WA(n)) {
                for (let q = nx; q < k; q += nx)
                    if (this.A.WA(m + q) != this.A.WA(n + q))
                        continue a;
                l = this.K[e];
                break
            }
        }
        l ? (this.Sb = this.A.Ac.length - d,
        this.A.jq(this.Sb, l - d)) : (this.K.push(this.offset()),
        this.A.jq(this.A.Ac.length - d, this.offset() - d));
        this.D = !1;
        return d
    }
    finish(d, e, k) {
        k = k ? fS : 0;
        if (e) {
            this.lk(this.J, xl + Cs + k);
            if (e.length != Cs)
                throw new TypeError("FlatBuffers: file identifier must be length " + Cs);
            for (let l = Cs - 1; l >= 0; l--)
                this.PB(e.charCodeAt(l))
        }
        this.lk(this.J, xl + k);
        this.mM(d);
        k && this.P(this.A.Ac.length - this.Sb);
        this.A.setPosition(this.Sb)
    }
    t8(d, e, k) {
        this.ha();
        this.X = e;
        this.lk(xl, d * e);
        this.lk(k, d * e)
    }
    a1() {
        this.jq(this.X);
        return this.offset()
    }
    ou(d) {
        if (null === d || void 0 === d)
            return 0;
        d = d instanceof Uint8Array ? d : this.oa.encode(d);
        this.aa(0);
        this.t8(1, d.length, 1);
        this.A.setPosition(this.Sb -= d.length);
        for (let e = 0, k = this.Sb, l = this.A.bytes(); e < d.length; e++)
            l[k++] = d[e];
        return this.a1()
    }
}