Oc();
$i();
je();
GD();
xu.prototype = Object.assign(Object.create(Ec.prototype), {
    constructor: xu,
    BCa: function() {
        return this.gain
    },
    fGa: function() {
        null !== this.filter && (this.gain.disconnect(this.filter),
        this.filter.disconnect(this.context.destination),
        this.gain.connect(this.context.destination),
        this.filter = null);
        return this
    },
    Dka: function() {
        return this.filter
    },
    Tta: function(d) {
        (null !== this.filter ? (this.gain.disconnect(this.filter),
        this.filter) : this.gain).disconnect(this.context.destination);
        this.filter = d;
        this.gain.connect(this.filter);
        this.filter.connect(this.context.destination);
        return this
    },
    JCa: function() {
        return this.gain.gain.value
    },
    aHa: function(d) {
        this.gain.gain.setTargetAtTime(d, this.context.currentTime, .01);
        return this
    },
    $: function() {
        var d = this.parent.H;
        if (d.Ql !== this.Wpa) {
            this.Wpa = d.Ql;
            var e = this.context.listener
              , k = performance.now();
            k - this.mFa < 30 || (this.oldTime = k,
            d = d.elements,
            void 0 !== e.positionX ? (e.positionX.value = d[12],
            e.positionY.value = d[13],
            e.positionZ.value = d[14],
            e.forwardX.value = -d[8],
            e.forwardY.value = -d[9],
            e.forwardZ.value = -d[10],
            e.upX.value = d[4],
            e.upY.value = d[5],
            e.upZ.value = d[6]) : (e.setPosition(d[12], d[13], d[14]),
            e.setOrientation(-d[8], -d[9], -d[10], d[4], d[5], d[6])))
        }
    }
})