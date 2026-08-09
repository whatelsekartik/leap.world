hk();
N7();
Ri.prototype = Object.assign(Object.create(jf.prototype), {
    constructor: Ri,
    Yz: !0,
    copy: function(d) {
        jf.prototype.copy.call(this, d);
        this.distance = d.distance;
        this.decay = d.decay;
        this.shadow = d.shadow.clone();
        return this
    }
})