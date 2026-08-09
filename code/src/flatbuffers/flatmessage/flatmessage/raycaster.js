ox();
lE();
Sk = class {
    constructor() {
        this.A = null;
        this.B = 0
    }
    Jf(d, e) {
        this.B = d;
        this.A = e;
        return this
    }
    origin(d) {
        var e = this.A.hd(this.B, 4);
        return e ? (d || new yo).Jf(this.B + e, this.A) : null
    }
    direction(d) {
        var e = this.A.hd(this.B, 6);
        return e ? (d || new yo).Jf(this.B + e, this.A) : null
    }
    far() {
        var d = this.A.hd(this.B, 8);
        return d ? this.A.Kp(this.B + d) : 0
    }
    static J(d) {
        d.oI(3)
    }
    static C(d, e) {
        d.Ey(0, e)
    }
    static A(d, e) {
        d.Ey(1, e)
    }
    static B(d, e) {
        d.Nea(e)
    }
    static D(d) {
        return d.fF()
    }
}