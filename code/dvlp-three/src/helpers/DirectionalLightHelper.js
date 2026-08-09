Oc();
je();
hj();
wd();
Hd();
dg();
QD = new pa;
us = new pa;
RD = new pa;
Rq.prototype = Object.create(Ec.prototype);
Rq.prototype.constructor = Rq;
Rq.prototype.dispose = function() {
    this.gv.geometry.dispose();
    this.gv.material.dispose();
    this.Is.geometry.dispose();
    this.Is.material.dispose()
}
;
Rq.prototype.update = function() {
    QD.setFromMatrixPosition(this.Ba.H);
    us.setFromMatrixPosition(this.Ba.target.H);
    RD.subVectors(us, QD);
    this.gv.lookAt(us);
    void 0 !== this.color ? (this.gv.material.color.set(this.color),
    this.Is.material.color.set(this.color)) : (this.gv.material.color.copy(this.Ba.color),
    this.Is.material.color.copy(this.Ba.color));
    this.Is.lookAt(us);
    this.Is.scale.z = RD.length()
}