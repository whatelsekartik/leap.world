je();
yu.prototype = Object.assign(Object.create(Ec.prototype), {
    constructor: yu,
    Mu: function() {
        return this.gain
    },
    fHa: function(d) {
        this.OF = !1;
        this.source = d;
        this.connect();
        return this
    },
    cHa: function(d) {
        this.OF = !1;
        this.source = this.context.createMediaElementSource(d);
        this.connect();
        return this
    },
    dHa: function(d) {
        this.OF = !1;
        this.source = this.context.createMediaStreamSource(d);
        this.connect();
        return this
    },
    copy: function(d) {
        this.buffer = d.buffer;
        return this
    },
    VH: function(d) {
        this.buffer = d;
        this.autoplay && this.play();
        return this
    },
    play: function(d) {
        void 0 === d && (d = 0);
        this.YL = this.context.currentTime + d;
        d = this.context.createBufferSource();
        d.buffer = this.buffer;
        d.loop = this.loop;
        d.loopStart = this.loopStart;
        d.loopEnd = this.loopEnd;
        d.onended = this.onEnded.bind(this);
        d.start(this.YL, this.Jt + this.offset, this.duration);
        this.lc = !0;
        this.source = d;
        this.Qta(this.detune);
        this.mua(this.playbackRate);
        return this.connect()
    },
    pause: function() {
        !0 === this.lc && (this.Jt += Math.max(this.context.currentTime - this.YL, 0) * this.playbackRate,
        !0 === this.loop && (this.Jt = this.Jt % (this.duration || this.buffer.duration)),
        this.source.stop(),
        this.source.onended = null,
        this.lc = !1);
        return this
    },
    stop: function() {
        this.Jt = 0;
        this.source.stop();
        this.source.onended = null;
        this.lc = !1;
        return this
    },
    connect: function() {
        if (this.filters.length > 0) {
            this.source.connect(this.filters[0]);
            for (var d = 1, e = this.filters.length; d < e; d++)
                this.filters[d - 1].connect(this.filters[d]);
            this.filters[this.filters.length - 1].connect(this.Mu())
        } else
            this.source.connect(this.Mu());
        return this
    },
    disconnect: function() {
        if (this.filters.length > 0) {
            this.source.disconnect(this.filters[0]);
            for (var d = 1, e = this.filters.length; d < e; d++)
                this.filters[d - 1].disconnect(this.filters[d]);
            this.filters[this.filters.length - 1].disconnect(this.Mu())
        } else
            this.source.disconnect(this.Mu());
        return this
    },
    vCa: function() {
        return this.filters
    },
    Uta: function(d) {
        d = d || [];
        !0 === this.lc ? (this.disconnect(),
        this.filters = d,
        this.connect()) : this.filters = d;
        return this
    },
    Qta: function(d) {
        this.detune = d;
        if (void 0 !== this.source.detune)
            return !0 === this.lc && this.source.detune.setTargetAtTime(this.detune, this.context.currentTime, .01),
            this
    },
    rCa: function() {
        return this.detune
    },
    Dka: function() {
        return this.filters[0]
    },
    Tta: function(d) {
        return this.Uta(d ? [d] : [])
    },
    mua: function(d) {
        this.playbackRate = d;
        !0 === this.lc && this.source.playbackRate.setTargetAtTime(this.playbackRate, this.context.currentTime, .01);
        return this
    },
    NCa: function() {
        return this.playbackRate
    },
    onEnded: function() {
        this.lc = !1
    },
    HCa: function() {
        return this.loop
    },
    pS: function(d) {
        this.loop = d;
        !0 === this.lc && (this.source.loop = this.loop);
        return this
    },
    $Ga: function(d) {
        this.loopStart = d;
        return this
    },
    ZGa: function(d) {
        this.loopEnd = d;
        return this
    },
    YCa: function() {
        return this.gain.gain.value
    },
    setVolume: function(d) {
        this.gain.gain.setTargetAtTime(d, this.context.currentTime, .01);
        return this
    }
})