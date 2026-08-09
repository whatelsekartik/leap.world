F8();
Wk = class {
    constructor(d) {
        this.config = d || {};
        this.U9 = {
            debug: !1,
            speed: 1,
            size: 1,
            px: 0,
            NFa: 0,
            OFa: 0,
            Eo: 1,
            gb: this.config.gb
        };
        this.fileName = "";
        this.xO = this.ki = !1;
        this.ab = new hx(this.config)
    }
}
;
Wk.prototype.update = function() {
    this.ab.update()
}
;
Wk.prototype.load = function(d, e, k) {
    if (d.fileName === this.fileName && this.ki === d.ki)
        return !1;
    if (this.xO)
        return setTimeout( () => this.load(d, e, k), 500),
        !1;
    this.fileName = d.fileName;
    this.ki = d.ki;
    this.xO = !0;
    void 0 !== k && (this.ab.mb = k);
    this.config.target && (this.ab.speed = d.speed || this.U9.speed);
    this.ab.DG(d, () => {
        this.xO = !1;
        e && e()
    }
    );
    return !0
}
;
Wk.prototype.hS = function(d, e, k) {
    this.load(d);
    this.ab.hS(e, k)
}
;
Wk.prototype.hN = function() {
    this.ab.hN()
}