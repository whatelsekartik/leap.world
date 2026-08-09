TA = class {
    constructor(d, e, k) {
        this.A = Array.from(Array(e)).fill(null);
        this.C = [];
        this.B = e;
        this.J = d;
        this.D = 0;
        this.Xo = k || !1;
        this.K()
    }
    K() {
        for (let d = 0; d < this.B; d++)
            this.C[d] = this.J(d)
    }
    Y1() {
        var d = null
          , e = this.A.findIndex(k => null === k);
        e >= 0 ? (d = this.C[e],
        this.A[e] = d,
        this.D = e) : (d = this.Xo ? this.P() : this.J(),
        this.Xo || (this.C[this.B] = d,
        this.A[this.B] = d,
        this.B++,
        this.D = this.B));
        return d
    }
    FO(d) {
        d = this.A.indexOf(d);
        this.N(d)
    }
    N(d) {
        this.A[d] = null
    }
    P() {
        var d = (this.D + 1) % this.B
          , e = this.C[d];
        this.A[d] = e;
        this.D = d;
        return e
    }
}