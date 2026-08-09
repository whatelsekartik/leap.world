n7();
wf();
Hd();
wd();
Gd();
Oc();
Pw();
Zc();
Dq.prototype = Object.create(td.prototype);
Dq.prototype.constructor = Dq;
Dq.prototype.toJSON = function() {
    var d = td.prototype.toJSON.call(this);
    return QI(this.parameters.shapes, this.parameters.options, d)
}
;
Mi = Array(1e5);
Mk.prototype = Object.create(qc.prototype);
Mk.prototype.constructor = Mk;
Mk.prototype.toJSON = function() {
    var d = qc.prototype.toJSON.call(this);
    return QI(this.parameters.shapes, this.parameters.options, d)
}
;
PI = {
    Ju: function(d, e, k, l, m) {
        d = e[3 * l];
        l = e[3 * l + 1];
        var n = e[3 * m];
        m = e[3 * m + 1];
        return [new Cb(e[3 * k],e[3 * k + 1]), new Cb(d,l), new Cb(n,m)]
    },
    Iu: function(d, e, k, l, m, n) {
        d = e[3 * k];
        var q = e[3 * k + 1];
        k = e[3 * k + 2];
        var E = e[3 * l]
          , F = e[3 * l + 1];
        l = e[3 * l + 2];
        var H = e[3 * m]
          , M = e[3 * m + 1];
        m = e[3 * m + 2];
        var O = e[3 * n]
          , Q = e[3 * n + 1];
        e = e[3 * n + 2];
        return Math.abs(q - F) < .01 ? [new Cb(d,1 - k), new Cb(E,1 - l), new Cb(H,1 - m), new Cb(O,1 - e)] : [new Cb(q,1 - k), new Cb(F,1 - l), new Cb(M,1 - m), new Cb(Q,1 - e)]
    }
}