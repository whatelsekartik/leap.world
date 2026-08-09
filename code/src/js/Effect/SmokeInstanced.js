oc();
qS();
rE();
yl();
Ac();
Cm = null;
on = class extends nn {
    constructor(d, e, k, l) {
        super(_.defaults({}, {
            loop: !1 !== l
        }));
        this.$p = [];
        this.scene = d;
        this.position = e;
        this.size = k;
        this.hqa = 100;
        Date.now();
        this.mH = Math.random();
        this.scene.children.includes(Cm) || this.scene.add(Cm);
        this.aq = Cm;
        this.JS = eK;
        this.hc = !1
    }
    remove() {
        for (var d = this.$p.length; d--; ) {
            let e = this.$p[d];
            e && (e.position.y = 1e7,
            e.position.z = 1e7,
            e.opacity = 0,
            this.QI(e),
            this.JS.FO(e))
        }
        this.$p.length = 0;
        this.aq.needsUpdate("matrix");
        this.aq.needsUpdate("opacities");
        super.remove()
    }
}
;
on.prototype.lva = function(d) {
    for (let e = 0; e < this.hqa; e++)
        this.Sea(d, e)
}
;
zS = new Xc;
on.prototype.Sea = function(d, e) {
    setTimeout( () => {
        var k = this.JS.Y1();
        k.position.set(this.position.x - this.size / 2 + Math.random() * this.size, this.position.y - this.size / 2 + Math.random() * this.size, this.position.z - this.size + Math.random() * this.size * 2.2);
        k.QS = k.position.clone();
        k.scale.set(.7, .7, .7);
        var l = .1 * Math.random();
        k.color.setRGB(.15 + l, .15 + l, .1 + .2 * Math.random());
        k.Rga = .1 * Math.random();
        k.opacity = 1;
        k.iteration = 0;
        k.mH = this.mH;
        k.quaternion.copy(d.quaternion);
        k.quaternion.multiply(zS.Fl({
            _x: 0,
            _y: 0,
            _z: Math.random() * Math.PI * 2,
            Sz: !0,
            order: "XYZ"
        }));
        this.$p[e] = k;
        this.QI(k)
    }
    , 35 * e)
}
;
Es = [];
for (Ne = 0; Ne < 1e3; Ne++)
    Es[Ne] = Math.random();
on.prototype.step = function(d) {
    if (this.hc) {
        for (var e = this.$p.length, k = this.position.x, l = this.position.y, m = this.position.z, n = this.size; e--; ) {
            let q = this.$p[e];
            if (q)
                if (q.mH !== this.mH)
                    this.$p[e] = null;
                else {
                    q.quaternion.Xoa(q.hta);
                    q.position.y += .03;
                    q.scale.multiplyScalar(1.01);
                    q.color.addScalar(q.Rga);
                    q.opacity *= .975;
                    if (q.position.y > q.QS.y + 5) {
                        q.position.set(k - n / 2 + Es[e] * n, l - n / 8 + Es[e + 4] * n * .25, m - n + Es[e + 11] * n * 2.2);
                        q.QS.copy(q.position);
                        let E = .2 * Math.random();
                        q.color.setRGB(.15 + E, .15 + E, .1 + .2 * Math.random());
                        q.scale.set(.7, .7, .7);
                        q.quaternion.copy(d.quaternion);
                        q.opacity = 1;
                        q.iteration++
                    }
                    q.iteration >= 5 ? (q.opacity = 0,
                    this.QI(q),
                    this.JS.FO(q),
                    this.$p[e] = null) : this.QI(q)
                }
        }
        this.aq.needsUpdate("matrix");
        this.aq.needsUpdate("opacities");
        this.aq.needsUpdate("colors")
    } else
        this.hc = !0,
        this.lva(d)
}
;
AS = new fc;
on.prototype.QI = function(d) {
    var e = d.index;
    this.aq.ZH(e, d.opacity);
    this.aq.Mta(e, d.color);
    this.aq.pB(e, AS.compose(d.position, d.quaternion, d.scale).elements)
}