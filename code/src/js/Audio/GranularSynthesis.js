P8();
lx = function(d, e) {
    this.Nqa = d;
    this.context = d.context;
    d.setVolume(e);
    e = d.gain;
    e.connect(this.context.destination);
    this.context.GEa = e;
    this.context.gf = d.gf;
    this.data = null;
    this.z9 = [];
    this.hxa = [];
    this.load(d.buffer);
    Object.seal(this)
}
;
lx.prototype.afa = function() {
    var d = new op(this.context);
    d.Dla();
    d.play(this.buffer, 50, 10);
    this.Nqa.lc = !0;
    this.z9.push(d);
    this.hxa[0] = d
}
;
lx.prototype.load = function(d) {
    this.buffer = d;
    this.data = d.getChannelData(0)
}