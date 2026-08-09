Mc();
ie();
nn = class {
    constructor(d) {
        this.config = _.defaults({}, d, {
            startTime: 0,
            progress: 0,
            frames: 100,
            target: null,
            loop: !1,
            hc: !1
        });
        _.assign(this, this.config)
    }
}
;
nn.prototype.start = function() {
    Ra.A(Za.S0, this);
    this.hc = !0
}
;
nn.prototype.remove = function() {
    this.target && this.target.remove(this.mesh);
    Ra.A(Za.R0, this);
    this.hc = !1;
    return this
}
;
nn.prototype.update = function(d) {
    if (!this.hc)
        throw Error("Effect not started");
    this.progress++;
    this.loop || this.progress < this.frames ? this.step(d) : this.remove()
}