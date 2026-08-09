Bi();
Se();
dg();
Rd();
Oc();
Hd();
wd();
je();
ik = new pa;
ts = new fc;
ex = new fc;
Au.prototype = Object.create(rf.prototype);
Au.prototype.constructor = Au;
Au.prototype.$ = function(d) {
    var e = this.bones
      , k = this.geometry
      , l = k.getAttribute("position");
    ex.getInverse(this.root.H);
    for (var m = 0, n = 0; m < e.length; m++) {
        var q = e[m];
        q.parent && q.parent.isBone && (ts.wg(ex, q.H),
        ik.setFromMatrixPosition(ts),
        l.Yp(n, ik.x, ik.y, ik.z),
        ts.wg(ex, q.parent.H),
        ik.setFromMatrixPosition(ts),
        l.Yp(n + 1, ik.x, ik.y, ik.z),
        n += 2)
    }
    k.getAttribute("position").needsUpdate = !0;
    Ec.prototype.$.call(this, d)
}