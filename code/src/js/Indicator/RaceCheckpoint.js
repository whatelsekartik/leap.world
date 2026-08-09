oc();
JS();
KS();
EE();
MS = class extends sx {
    constructor(d) {
        var e = Object.assign({}, d);
        d = d.radius;
        super((delete e.radius,
        e));
        e = new ug(new pa(0,0),new pa(0,25));
        d = new Lk(e,20,d,24,!1);
        this.material = e = new Ce({
            lights: !1,
            transparent: !0,
            uniforms: {
                iTime: {
                    value: 0
                }
            },
            vertexShader: DE,
            fragmentShader: CE,
            blending: mg,
            side: Ud,
            depthTest: !0,
            depthWrite: !1
        });
        this.mesh = new vc(d,e);
        this.mesh.position.copy(this.position);
        this.mesh.name = "race checkpoint"
    }
    vn(d) {
        super.vn(d);
        return !0
    }
}