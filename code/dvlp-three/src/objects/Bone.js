je();
mm.prototype = Object.assign(Object.create(Ec.prototype), {
    constructor: mm,
    isBone: !0
});
mm.prototype.copy = function(d, e) {
    void 0 === e && (e = !0);
    this.name = d.name;
    this.up.copy(d.up);
    this.position.copy(d.position);
    this.scale.copy(d.scale);
    this.matrix.copy(d.matrix);
    this.H.copy(d.H);
    this.matrixAutoUpdate = d.matrixAutoUpdate;
    this.visible = d.visible;
    this.castShadow = d.castShadow;
    this.receiveShadow = d.receiveShadow;
    this.frustumCulled = d.frustumCulled;
    this.renderOrder = d.renderOrder;
    this.userData = JSON.parse(JSON.stringify(d.userData || {}));
    if (!0 === e)
        for (e = 0; e < d.children.length; e++)
            this.add(d.children[e].clone());
    return this
}