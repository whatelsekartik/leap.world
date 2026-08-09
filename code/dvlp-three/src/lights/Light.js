je();
Rd();
Oc();
jf.prototype = Object.assign(Object.create(Ec.prototype), {
    constructor: jf,
    gn: !0,
    copy: function(d) {
        Ec.prototype.copy.call(this, d);
        this.color.copy(d.color);
        this.intensity = d.intensity;
        return this
    },
    toJSON: function(d) {
        d = Ec.prototype.toJSON.call(this, d);
        d.object.color = this.color.getHex();
        d.object.intensity = this.intensity;
        void 0 !== this.groundColor && (d.object.groundColor = this.groundColor.getHex());
        void 0 !== this.distance && (d.object.distance = this.distance);
        void 0 !== this.angle && (d.object.angle = this.angle);
        void 0 !== this.decay && (d.object.decay = this.decay);
        void 0 !== this.penumbra && (d.object.penumbra = this.penumbra);
        void 0 !== this.shadow && (d.object.shadow = this.shadow.toJSON());
        return d
    }
})