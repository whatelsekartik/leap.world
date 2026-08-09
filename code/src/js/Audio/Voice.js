op = class {
    constructor(d) {
        this.context = d;
        this.Lv = this.JA = 0;
        this.JO = [];
        this.interval = this.zN = 0;
        this.g3 = null;
        this.attack = .05 * .4;
        this.release = .05 * 1.5;
        this.density = .1;
        this.interval = 20;
        this.uva = 0
    }
}
;
op.prototype.Dla = function() {
    for (var d = Math.ceil(1e3 * (this.attack + this.release) / this.interval), e = 0; e < d; e++) {
        var k = this.JO
          , l = k.push
          , m = this.context;
        let n = m.createGain();
        n.BN = null;
        n.connect(m.gf);
        l.call(k, n)
    }
}
;
op.prototype.play = function(d, e, k) {
    this.Lv = e;
    this.JA = k;
    this.buffer = d;
    this.play = () => {
        var l = this.JO[this.zN++]
          , m = this.context
          , n = this.buffer
          , q = this.Lv
          , E = this.JA
          , F = this.attack
          , H = this.release
          , M = this.uva;
        l.BN && l.BN.disconnect(l);
        var O = m.currentTime;
        m = m.createBufferSource();
        m.playbackRate.value *= 1;
        m.buffer = n;
        m.connect(l);
        l.BN = m;
        n = n.duration / 100 * q;
        E *= .1;
        H < 0 && (H = .01);
        m.start(O, n + (Math.random() * M - M / 2), F + H);
        l.gain.setValueAtTime(0, O);
        l.gain.linearRampToValueAtTime(E, O + F);
        l.gain.linearRampToValueAtTime(0, O + (F + H));
        m.stop(O + F + H + .1);
        this.zN >= this.JO.length && (this.zN = 0)
    }
    ;
    this.g3 = setInterval(this.play, this.interval);
    this.play()
}
;
op.prototype.VH = function(d) {
    this.buffer = d
}
;
op.prototype.stop = function() {
    clearInterval(this.g3)
}