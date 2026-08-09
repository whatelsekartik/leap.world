Eg();
fj();
Iw();
nl();
xs = function(d, e) {
    e = void 0 !== e ? e : 8947848;
    this.object = d;
    this.box = new Xe;
    vc.call(this, new Zr(1,1,1), new Id({
        color: e,
        wireframe: !0
    }))
}
;
xs.prototype = Object.create(vc.prototype);
xs.prototype.constructor = xs;
xs.prototype.update = function() {
    this.box = this.object.geometry.boundingBox;
    this.box.B7(this.position, this.scale)
}