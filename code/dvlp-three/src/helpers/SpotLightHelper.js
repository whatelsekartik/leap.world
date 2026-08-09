Oc();
je();
Bi();
dg();
wd();
Hd();
ND = new pa;
Oq.prototype = Object.create(Ec.prototype);
Oq.prototype.constructor = Oq;
Oq.prototype.dispose = function() {
    this.Rf.geometry.dispose();
    this.Rf.material.dispose()
}
;
Oq.prototype.update = function() {
    this.Ba.$();
    var d = this.Ba.distance || 1e3
      , e = d * Math.tan(this.Ba.angle);
    this.Rf.scale.set(e, e, d);
    ND.setFromMatrixPosition(this.Ba.target.H);
    this.Rf.lookAt(ND);
    void 0 !== this.color ? this.Rf.material.color.set(this.color) : this.Rf.material.color.copy(this.Ba.color)
}