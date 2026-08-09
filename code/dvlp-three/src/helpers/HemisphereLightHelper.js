Oc();
Rd();
je();
Eg();
fj();
VQ();
wd();
OR = new pa;
OD = new tc;
PD = new tc;
Qq.prototype = Object.create(Ec.prototype);
Qq.prototype.constructor = Qq;
Qq.prototype.dispose = function() {
    this.children[0].geometry.dispose();
    this.children[0].material.dispose()
}
;
Qq.prototype.update = function() {
    var d = this.children[0];
    if (void 0 !== this.color)
        this.material.color.set(this.color);
    else {
        var e = d.geometry.getAttribute("color");
        OD.copy(this.Ba.color);
        PD.copy(this.Ba.groundColor);
        for (var k = 0, l = e.count; k < l; k++) {
            var m = k < l / 2 ? OD : PD;
            e.Yp(k, m.r, m.g, m.b)
        }
        e.needsUpdate = !0
    }
    d.lookAt(OR.setFromMatrixPosition(this.Ba.H).negate())
}