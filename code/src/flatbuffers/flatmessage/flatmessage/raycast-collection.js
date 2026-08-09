ox();
mE();
Tk = class {
    constructor() {
        this.A = null;
        this.B = 0
    }
    Jf(d, e) {
        this.B = d;
        this.A = e;
        return this
    }
    static J(d) {
        return (new Tk).Jf(d.nk(d.position()) + d.position(), d)
    }
    bboxOnly() {
        var d = this.A.hd(this.B, 4);
        return !!d && !!this.A.v6(this.B + d)
    }
    collectionName(d) {
        var e = this.A.hd(this.B, 6);
        return e ? this.A.qt(this.B + e, d) : null
    }
    raycaster(d) {
        var e = this.A.hd(this.B, 8);
        return e ? (d || new Sk).Jf(this.A.qC(this.B + e), this.A) : null
    }
    static K(d) {
        d.oI(3)
    }
    static A(d, e) {
        d.KZ(+e)
    }
    static C(d, e) {
        d.vm(1, e)
    }
    static B(d, e) {
        d.vm(2, e)
    }
    static D(d) {
        return d.fF()
    }
}