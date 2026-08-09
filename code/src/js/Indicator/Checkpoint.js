oc();
JS();
KS();
EE();
LS = class extends sx {
    constructor(d) {
        var e = Object.assign({}, d);
        var k = d.radius;
        d = d.color;
        super((delete e.radius,
        delete e.color,
        e));
        e = new ug(new pa(0,0),new pa(0,25));
        k = new Lk(e,20,k,24,!1);
        this.material = d = new Ce({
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
            vertexShader: DE,
            fragmentShader: CE,
            blending: mg,
            side: Ud,
            depthTest: !0,
            depthWrite: !1
        });
        this.material.name = "checkpoint-material";
        k.Ra();
        this.mesh = new vc(k,d);
        this.mesh.position.copy(this.position);
        this.mesh.name = "checkpoint"
    }
    vn(d) {
        super.vn(d);
        return !0
    }
}