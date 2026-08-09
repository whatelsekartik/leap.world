ox();
lE();
jS();
Rg = class {
    constructor() {
        this.A = null;
        this.B = 0
    }
    Jf(d, e) {
        this.B = d;
        this.A = e;
        return this
    }
    uuid(d) {
        var e = this.A.hd(this.B, 4);
        return e ? this.A.qt(this.B + e, d) : null
    }
    position(d) {
        var e = this.A.hd(this.B, 6);
        return e ? (d || new yo).Jf(this.B + e, this.A) : null
    }
    quaternion(d) {
        var e = this.A.hd(this.B, 8);
        return e ? (d || new PA).Jf(this.B + e, this.A) : null
    }
    scale(d) {
        var e = this.A.hd(this.B, 10);
        return e ? (d || new yo).Jf(this.B + e, this.A) : null
    }
    name(d) {
        var e = this.A.hd(this.B, 12);
        return e ? this.A.qt(this.B + e, d) : null
    }
    modelClass(d) {
        var e = this.A.hd(this.B, 14);
        return e ? this.A.qt(this.B + e, d) : null
    }
    animation(d) {
        var e = this.A.hd(this.B, 16);
        return e ? this.A.qt(this.B + e, d) : null
    }
    animationFrame() {
        var d = this.A.hd(this.B, 18);
        return d ? this.A.nk(this.B + d) : 0
    }
    type(d) {
        var e = this.A.hd(this.B, 20);
        return e ? this.A.qt(this.B + e, d) : null
    }
    root(d) {
        var e = this.A.hd(this.B, 22);
        return e ? (d || new Rg).Jf(this.A.qC(this.B + e), this.A) : null
    }
    static X(d) {
        d.oI(10)
    }
    static P(d, e) {
        d.vm(0, e)
    }
    static C(d, e) {
        d.Ey(1, e)
    }
    static D(d, e) {
        d.Ey(2, e)
    }
    static K(d, e) {
        d.Ey(3, e)
    }
    static A(d, e) {
        d.vm(4, e)
    }
    static jM(d, e) {
        d.vm(6, e)
    }
    static B(d, e) {
        d.Oea(e)
    }
    static N(d, e) {
        d.vm(8, e)
    }
    static J(d, e) {
        d.vm(9, e)
    }
    static T(d) {
        return d.fF()
    }
}