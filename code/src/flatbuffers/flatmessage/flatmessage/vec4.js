PA = class {
    constructor() {
        this.A = null;
        this.B = 0
    }
    Jf(d, e) {
        this.B = d;
        this.A = e;
        return this
    }
    x() {
        return this.A.Kp(this.B)
    }
    y() {
        return this.A.Kp(this.B + 4)
    }
    z() {
        return this.A.Kp(this.B + 8)
    }
    w() {
        return this.A.Kp(this.B + 12)
    }
    static wB() {
        return 16
    }
    static A(d, e, k, l, m) {
        d.lk(4, 16);
        d.Tl(m);
        d.Tl(l);
        d.Tl(k);
        d.Tl(e);
        return d.offset()
    }
}