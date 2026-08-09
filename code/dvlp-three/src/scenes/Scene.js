je();
sj.prototype = Object.assign(Object.create(Ec.prototype), {
    constructor: sj,
    nG: !0,
    copy: function(d, e) {
        Ec.prototype.copy.call(this, d, e);
        null !== d.background && (this.background = d.background.clone());
        null !== d.Be && (this.Be = d.Be.clone());
        null !== d.fog && (this.fog = d.fog.clone());
        null !== d.overrideMaterial && (this.overrideMaterial = d.overrideMaterial.clone());
        this.autoUpdate = d.autoUpdate;
        this.matrixAutoUpdate = d.matrixAutoUpdate;
        return this
    },
    toJSON: function(d) {
        var e = Ec.prototype.toJSON.call(this, d);
        null !== this.background && (e.object.background = this.background.toJSON(d));
        null !== this.Be && (e.object.Be = this.Be.toJSON(d));
        null !== this.fog && (e.object.fog = this.fog.toJSON());
        return e
    },
    dispose: function() {
        this.dispatchEvent({
            type: "dispose"
        })
    }
})