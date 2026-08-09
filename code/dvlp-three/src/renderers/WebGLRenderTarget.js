bk();
cg();
Zc();
Gh();
ii.prototype = Object.assign({}, hg.prototype, {
    constructor: ii,
    sG: !0,
    setSize: function(d, e) {
        this.width === d && this.height === e || (this.width = d,
        this.height = e,
        this.texture && (this.texture.image.width = d,
        this.texture.image.height = e),
        this.dispose());
        this.viewport.set(0, 0, d, e);
        this.scissor.set(0, 0, d, e)
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    copy: function(d) {
        this.width = d.width;
        this.height = d.height;
        this.viewport.copy(d.viewport);
        this.texture = d.texture.clone();
        this.Pm = d.Pm;
        this.Kn = d.Kn;
        this.Cd = d.Cd;
        this.Qp = d.Qp;
        return this
    },
    dispose: function() {
        this.dispatchEvent({
            type: "dispose"
        })
    }
})