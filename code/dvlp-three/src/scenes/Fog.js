Rd();
Object.assign(Lz.prototype, {
    ema: !0,
    clone: function() {
        return new Lz(this.color,this.near,this.far)
    },
    toJSON: function() {
        return {
            type: "Fog",
            color: this.color.getHex(),
            near: this.near,
            far: this.far
        }
    }
})