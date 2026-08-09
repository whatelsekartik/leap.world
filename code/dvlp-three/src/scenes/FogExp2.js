Rd();
Object.assign(Vt.prototype, {
    q3: !0,
    clone: function() {
        return new Vt(this.color,this.density)
    },
    toJSON: function() {
        return {
            type: "FogExp2",
            color: this.color.getHex(),
            density: this.density
        }
    }
})