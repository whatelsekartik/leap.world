hj();
Eg();
dg();
fj();
wd();
Hd();
je();
Zc();
Du.prototype = Object.create(hf.prototype);
Du.prototype.constructor = Du;
Du.prototype.$ = function(d) {
    var e = -this.Cf.constant;
    Math.abs(e) < 1e-8 && (e = 1e-8);
    this.scale.set(.5 * this.size, .5 * this.size, e);
    this.children[0].material.side = e < 0 ? te : Pe;
    this.lookAt(this.Cf.normal);
    Ec.prototype.$.call(this, d)
}