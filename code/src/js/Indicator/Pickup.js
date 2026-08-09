oc();
e9();
f9();
EE();
PS = ne(df());
({If: {Zw: {Type: Fs}}} = PS.default);
QS = class extends sx {
    constructor(d) {
        var e = Object.assign({}, d);
        var k = d.model;
        var l = d.radius;
        d = d.color;
        e = (delete e.model,
        delete e.radius,
        delete e.color,
        e);
        super(e);
        var m = ![Fs.lV, Fs.CV].includes(e.pickupType);
        this.pickupType = e.pickupType;
        this.mesh = new Ec;
        this.mesh.position.copy(this.position);
        m && (e = new xm(l,20,20),
        this.material = m = new Ce({
            lights: !1,
            transparent: !0,
            uniforms: {
                uColor: {
                    value: new tc((d >> 16 & 255) / 255,(d >> 8 & 255) / 255,(255 & d) / 255)
                },
                iTime: {
                    value: 0
                }
            },
            vertexShader: OS,
            fragmentShader: NS,
            blending: mg,
            side: Ud,
            depthTest: !0,
            depthWrite: !1
        }),
        this.material.name = "pickup-material",
        this.A = new vc(e,m),
        this.A.name = "pickup-indicator",
        this.mesh.add(this.A));
        this.model = k;
        k.geometry.Ra();
        k.geometry.La();
        e = k.geometry.boundingBox;
        l /= Math.max(e.max.x - e.min.x, e.max.z - e.min.z);
        this.mesh.add(this.model);
        this.model.scale.set(l, l, l);
        this.model.position.x = 0;
        this.model.position.y = -this.model.geometry.Z.center.y;
        this.model.position.z = 0;
        this.model.name = "pickup-model-" + k.name;
        this.mesh.name = "pickup";
        this.Ba = new Ri(d,3,7,1);
        this.Ba.position.copy(this.mesh.position);
        ++this.Ba.position.y;
        this.Ba.$(!0);
        this.B = (new fc).Vna(new Ig(0,.025,0))
    }
    vn(d) {
        super.vn(d);
        ![Fs.lV, Fs.CV].includes(this.pickupType) && d.renderer.qR(d.ba.get(), d.scene, this.A);
        d.renderer.qR(d.ba.get(), d.scene, this.model);
        d.scene.Qu(this.Ba);
        return !0
    }
    EA(d) {
        super.EA(d);
        d.scene.fq(this.Ba);
        return !0
    }
    onUpdate() {
        this.model.H.multiply(this.B)
    }
}