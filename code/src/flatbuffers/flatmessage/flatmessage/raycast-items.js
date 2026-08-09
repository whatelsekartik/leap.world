ox();
kS();
mE();
Mj = class {
    constructor() {
        this.A = null;
        this.B = 0
    }
    Jf(d, e) {
        this.B = d;
        this.A = e;
        return this
    }
    static K(d) {
        return (new Mj).Jf(d.nk(d.position()) + d.position(), d)
    }
    bboxOnly() {
        var d = this.A.hd(this.B, 4);
        return !!d && !!this.A.v6(this.B + d)
    }
    items(d, e) {
        var k = this.A.hd(this.B, 6);
        return k ? (e || new Rg).Jf(this.A.qC(this.A.uba(this.B + k) + 4 * d), this.A) : null
    }
    Oma() {
        var d = this.A.hd(this.B, 6);
        return d ? this.A.vba(this.B + d) : 0
    }
    raycaster(d) {
        var e = this.A.hd(this.B, 8);
        return e ? (d || new Sk).Jf(this.A.qC(this.B + e), this.A) : null
    }
    static N(d) {
        d.oI(3)
    }
    static A(d, e) {
        d.KZ(+e)
    }
    static C(d, e) {
        d.vm(1, e)
    }
    static D(d, e) {
        d.t8(4, e.length, 4);
        for (let k = e.length - 1; k >= 0; k--)
            d.mM(e[k]);
        return d.a1()
    }
    static B(d, e) {
        d.vm(2, e)
    }
    static J(d) {
        return d.fF()
    }
}