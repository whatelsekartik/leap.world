Ac();
RS();
mk();
sp = class extends qh {
    constructor(d) {
        super(_.defaults({}, d, {
            label: "Bag"
        }));
        this.label = this.config.label;
        this.bone = this.Xh = null;
        Object.seal(this)
    }
}
;
sp.prototype.activate = function() {
    qh.prototype.activate.call(this);
    this.Zg();
    return this
}
;
sp.prototype.Zy = function(d) {
    qh.prototype.Zy.call(this, d);
    this.bz()
}
;
sp.prototype.Zg = function() {
    this.Xh = Ka.meshes["e0b020163fb3472eacef6691-model.glb"].Bag02_Lod2.clone();
    this.Xh.scale.multiplyScalar(.5);
    this.Xh.rotation.set(Math.PI / 2, -Math.PI / 2, 0);
    this.Xh.position.x = -.15;
    this.Xh.position.y = -.025;
    this.Xh.position.z = .05;
    this.Xh.Na();
    this.Xh.parent === this.bone && console.warn("Bag item already asssigned");
    var d = this.parent.parent;
    this.bone = d.bones.RightHand;
    this.Xh.scale.divide(d.scale);
    this.Xh.position.divide(d.scale);
    this.bone.add(this.Xh);
    Ka.C.LD(this);
    this.Qg(new HE(!0));
    this.Qg(new rp(this.Xh));
    return this
}
;
sp.prototype.bz = function() {
    this.Xh && (this.sc.forceRenderable.value = !1,
    setTimeout( () => {
        this.sc.mesh3d.value = null;
        Ka.C.JH(this)
    }
    , 200))
}