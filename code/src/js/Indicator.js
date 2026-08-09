oc();
sx = class {
    constructor(d) {
        var e, k;
        ({type: d, uuid: e, position: k} = d);
        this.uuid = e;
        this.type = d;
        this.position = new pa(k.x,k.y,k.z)
    }
    vn(d) {
        if (!this.mesh)
            throw Error("Object has to be created before it is added to scene");
        d.scene.add(this.mesh);
        return !0
    }
    EA(d) {
        d.scene.remove(this.mesh);
        return !0
    }
    onUpdate() {}
    update() {}
}