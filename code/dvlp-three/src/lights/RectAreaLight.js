hk();
uR = class extends jf {
    constructor(d, e, k, l) {
        k = void 0 === k ? 10 : k;
        l = void 0 === l ? 10 : l;
        super(d, e);
        this.Tj = !0;
        this.type = "RectAreaLight";
        this.width = k;
        this.height = l
    }
    get cg() {
        return this.intensity * this.width * this.height * Math.PI
    }
    set cg(d) {
        this.intensity = d / (this.width * this.height * Math.PI)
    }
    copy(d) {
        super.copy(d);
        this.width = d.width;
        this.height = d.height;
        return this
    }
    toJSON(d) {
        d = super.toJSON(d);
        d.object.width = this.width;
        d.object.height = this.height;
        return d
    }
}