ie();
uN = class {
    constructor() {
        this.Ib = {};
        this.J = {};
        this.N = {};
        this.T = {};
        this.counter = this.X = 10;
        this.Y = {}
    }
    on(d, e, k) {
        k = void 0 === k ? 64 : k;
        if (void 0 === d && this.Ib[d])
            throw Error("EventEmitter.on: Cannot add handler: type is undefined");
        if ("function" !== typeof e)
            console.warn("EventEmitter.on: Wrong handler type for event type", d);
        else if (this.Ib[d]) {
            var l = this.Ib[d].indexOf(e);
            if (-1 !== l)
                this.J[d][l] = 1;
            else {
                l = this.Ib[d].length;
                var m = this.J[d].indexOf(0);
                false,
                m <= l - 1 ? (this.Ib[d][m] = e,
                this.J[d][m] = 1) : (e = this.Ib[d].push(e) - 1,
                this.J[d][e] = 1)
            }
        } else
            this.Ib[d] = [e],
            this.J[d] = new Uint8Array(k),
            this.J[d][0] = 1
    }
    once(d, e) {
        var k = (l, m, n, q) => {
            e(l, m, n, q);
            this.off(d, k)
        }
        ;
        this.on(d, k)
    }
    off(d, e) {
        this.counter-- <= 0 && (this.counter = this.X,
        this.Yk());
        if (void 0 === d)
            throw Error("EventEmitter.off: Cannot remove handler: type is undefined");
        if (this.Ib[d]) {
            var k = this.J[d]
              , l = this.Ib[d].findIndex( (m, n) => 1 === k[n] && m === e);
            -1 === l ? console.log("EventEmitter.off: Function is not a listener for this type", d) : this.J[d][l] = 0
        } else
            console.log("EventEmitter.off: No events registerd for this type", d)
    }
    removeListener(d, e) {
        this.off(d, e)
    }
    Yk() {
        Object.keys(this.Ib).forEach(d => {
            var e = this.Ib[d].length;
            if (this.J[d].indexOf(0) <= e - 1) {
                let m = this.J[d];
                this.Ib[d] = this.Ib[d].filter( (n, q) => 1 === m[q]);
                for (var k = 0, l = this.Ib[d].length; k < l; k++)
                    this.J[d][k] = 1;
                for (k = this.Ib[d].length; k < e; k++)
                    this.J[d][k] = 0
            }
        }
        )
    }
    emit(d, e, k, l, m) {
        var n = this.Ib[d];
        d = this.J[d];
        for (var q = 0, E = n.length; q < E; q++)
            1 === d[q] && n[q](e, k, l, m)
    }
    C(d, e) {
        this.Ib[d] ? this.emit(d, e, void 0, void 0, void 0, void 0, void 0) : this.Y[d] || (this.Y[d] = !0,
        console.warn("EventEmitter.emitSafe: No handler for type", d))
    }
    B(d, e) {
        this.N[d] = e;
        this.T[d] && this.T[d](e)
    }
    D(d, e) {
        this.T[d] = e;
        e(this.N[d] || function() {}
        )
    }
    A(d, e) {
        return this.N[d](e)
    }
    K(d, e) {
        this.N[d] && this.N[d](e)
    }
    P(d, e, k) {
        this.N[d] && this.N[d](e, k)
    }
    aa(d, e, k) {
        this.N[d](e, k)
    }
}
;
Ra = new uN;
false