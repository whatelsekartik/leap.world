Oc();
Gh();
FR();
je();
KD = new pa;
new pa;
Ok.prototype = Object.assign(Object.create(yu.prototype), {
    constructor: Ok,
    Mu: function() {
        return this.gf
    },
    RCa: function() {
        return this.gf.refDistance
    },
    rB: function(d) {
        this.gf.refDistance = d;
        return this
    },
    TCa: function() {
        return this.gf.rolloffFactor
    },
    pua: function(d) {
        this.gf.rolloffFactor = d;
        return this
    },
    sCa: function() {
        return this.gf.distanceModel
    },
    RGa: function(d) {
        this.gf.distanceModel = d;
        return this
    },
    KCa: function() {
        return this.gf.maxDistance
    },
    bHa: function(d) {
        this.gf.maxDistance = d;
        return this
    },
    QGa: function(d, e, k) {
        this.gf.coneInnerAngle = d;
        this.gf.coneOuterAngle = e;
        this.gf.coneOuterGain = k;
        return this
    },
    $: function(d) {
        if (d || !0 !== this.OF || !1 !== this.lc) {
            if (this.parent) {
                if (this.parent.H.Ql === this.joa)
                    return;
                this.joa = this.parent.H.Ql
            } else if (!Ec.prototype.$.call(this))
                return;
            d = performance.now();
            var e = d - this.rp;
            if (!(e < this.updateInterval)) {
                var k = (this.parent || this).H.elements;
                if (!(Math.abs(this.fA.x - k[12]) < .05 && Math.abs(this.fA.y - k[13]) < .05 && Math.abs(this.fA.z - k[14]) < .05 && Math.abs(this.fA.w - k[1]) < .02)) {
                    var l = this.fA;
                    (0 === l.x && 0 === l.y || e > 500) && l.set(k[12], k[13], k[14], k[1]);
                    KD.set(k[12], k[13], k[14]);
                    e = Math.abs(KD.sub(l).lengthSq()) / (e * e * 1e-6);
                    this.updateInterval = e > 25 ? 20 : e > .25 ? 50 : e > .05 * .05 ? 100 : 250;
                    l.set(k[12], k[13], k[14], k[1]);
                    e = this.gf;
                    Number.isNaN(l.x) || Number.isNaN(l.y) || Number.isNaN(l.z) ? console.warn("The panner position is NaN and it would crash the engine") : (this.rp = d,
                    void 0 !== e.positionX ? (e.positionX.value = l.x,
                    e.positionY.value = l.y,
                    e.positionZ.value = l.z,
                    e.orientationX.value = k[8],
                    e.orientationY.value = k[9],
                    e.orientationZ.value = k[10]) : (e.setPosition(l.x, l.y, l.z),
                    e.setOrientation(k[8], k[9], k[10])))
                }
            }
        }
    }
})