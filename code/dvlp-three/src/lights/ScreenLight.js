hk();
Oc();
Qf();
ER = (new Oe).set(-1, 0, 0, 0, 1, 0, 0, 0, -1);
HD = class extends jf {
    constructor(d, e, k, l, m) {
        k = void 0 === k ? 1 : k;
        l = void 0 !== l && l;
        super(m || d.material.color, void 0 === e ? 1 : e);
        this.Tj = !0;
        this.type = "RectAreaLight";
        this.size = new pa;
        d.geometry.Ra();
        d.geometry.boundingBox.getSize(this.size);
        this.width = this.size.x;
        this.height = this.size.y;
        this.Cf = d;
        d.dGa = this;
        this.A = m;
        this.G0 = k;
        this.twoSided = l;
        this.F6 = 100
    }
    $() {
        this.color.copy(this.A || this.Cf.material.color);
        this.Cf.geometry.boundingBox.getSize(this.size);
        this.width = this.size.x;
        this.height = this.size.y;
        this.H.qO(this.Cf.H);
        var d = (new Oe).setFromMatrix4(this.Cf.H);
        d.multiply(ER);
        d.transpose();
        d = d.elements;
        this.H.set(d[0], d[1], d[2], 0, d[3], d[4], d[5], 0, d[6], d[7], d[8], 0, 0, 0, 1);
        this.H.scale(this.scale).copyPosition(this.Cf.H)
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