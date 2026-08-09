As = class {
    constructor() {
        this.sc = [];
        this.kF = [];
        this.Du = !1
    }
    Qg(d) {
        this.sc[d.name] = d;
        this.Du = !0
    }
    IH(d) {
        delete this.sc[d.name];
        this.Du = !0
    }
}