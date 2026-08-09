pp();
gS();
hS();
Vo = class {
    constructor(d) {
        this.Ac = d;
        this.A = 0;
        this.D = new TextDecoder
    }
    static allocate(d) {
        return new Vo(new Uint8Array(d))
    }
    clear() {
        this.A = 0
    }
    bytes() {
        return this.Ac
    }
    position() {
        return this.A
    }
    setPosition(d) {
        this.A = d
    }
    v6(d) {
        return this.C(d) << 24 >> 24
    }
    C(d) {
        return this.Ac[d]
    }
    WA(d) {
        return this.B(d) << 16 >> 16
    }
    B(d) {
        return this.Ac[d] | this.Ac[d + 1] << 8
    }
    nk(d) {
        return this.Ac[d] | this.Ac[d + 1] << 8 | this.Ac[d + 2] << 16 | this.Ac[d + 3] << 24
    }
    Kp(d) {
        Ds[0] = this.nk(d);
        return iE[0]
    }
    PB(d, e) {
        this.Ac[d] = e
    }
    RT(d, e) {
        this.Ac[d] = e;
        this.Ac[d + 1] = e >> 8
    }
    jq(d, e) {
        this.Ac[d] = e;
        this.Ac[d + 1] = e >> 8;
        this.Ac[d + 2] = e >> 16;
        this.Ac[d + 3] = e >> 24
    }
    Tl(d, e) {
        iE[0] = e;
        this.jq(d, Ds[0])
    }
    hd(d, e) {
        d -= this.nk(d);
        return e < this.WA(d) ? this.WA(d + e) : 0
    }
    qt(d, e) {
        d += this.nk(d);
        var k = this.nk(d);
        d += xl;
        d = this.Ac.subarray(d, d + k);
        return e === jE.UTF8_BYTES ? d : this.D.decode(d)
    }
    qC(d) {
        return d + this.nk(d)
    }
    uba(d) {
        return d + this.nk(d) + xl
    }
    vba(d) {
        return this.nk(d + this.nk(d))
    }
}