oc();
Ac();
gE = class extends vc {
    constructor(d) {
        var e = d.Oqa;
        e || (e = {},
        _.defaults(e, d.material, {
            side: Pe,
            blending: mg,
            transparent: !1,
            map: Ka.textures.lensFlare,
            depthWrite: !1,
            polygonOffset: !0,
            polygonOffsetFactor: -200
        }),
        e = new Id(e));
        var k = new Ff(d.Cf.x,d.Cf.y,1,1);
        super(k, e);
        k.Ra();
        this.name = d.name || "flare";
        this.position.copy(d.position);
        this.Na();
        this.matrixAutoUpdate = !1;
        Object.seal(this)
    }
}
;
gE.prototype.update = function() {}