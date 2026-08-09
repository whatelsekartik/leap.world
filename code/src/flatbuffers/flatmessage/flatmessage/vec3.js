yo = class {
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
    static wB() {
        return 12
    }
    static A(d, e, k, l) {
        d.lk(4, 12);
        d.Tl(l);
        d.Tl(k);
        d.Tl(e);
        return d.offset()
    }
}