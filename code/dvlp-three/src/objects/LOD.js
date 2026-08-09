Oc();
je();
hs = new pa;
cD = new pa;
Nz.prototype = Object.assign(Object.create(Ec.prototype), {
    constructor: Nz,
    mma: !0,
    copy: function(d) {
        Ec.prototype.copy.call(this, d, !1);
        for (var e = d.levels, k = 0, l = e.length; k < l; k++) {
            var m = e[k];
            this.addLevel(m.object.clone(), m.distance)
        }
        this.autoUpdate = d.autoUpdate;
        return this
    },
    addLevel: function(d, e) {
        void 0 === e && (e = 0);
        e = Math.abs(e);
        for (var k = this.levels, l = 0; l < k.length && !(e < k[l].distance); l++)
            ;
        k.splice(l, 0, {
            distance: e,
            object: d
        });
        this.add(d);
        return this
    },
    qCa: function() {
        return this.KW
    },
    getObjectForDistance: function(d) {
        var e = this.levels;
        if (e.length > 0) {
            for (var k = 1, l = e.length; k < l && !(d < e[k].distance); k++)
                ;
            return e[k - 1].object
        }
        return null
    },
    raycast: function(d, e) {
        if (this.levels.length > 0) {
            hs.setFromMatrixPosition(this.H);
            var k = d.ray.origin.distanceTo(hs);
            this.getObjectForDistance(k).raycast(d, e)
        }
    },
    update: function(d) {
        var e = this.levels;
        if (e.length > 1) {
            hs.setFromMatrixPosition(d.H);
            cD.setFromMatrixPosition(this.H);
            d = hs.distanceTo(cD) / d.zoom;
            e[0].object.visible = !0;
            for (var k = 1, l = e.length; k < l; k++) {
                if (!(d >= e[k].distance))
                    break;
                e[k - 1].object.visible = !1,
                e[k].object.visible = !0
            }
            for (this.KW = k - 1; k < l; k++)
                e[k].object.visible = !1
        }
    },
    toJSON: function(d) {
        d = Ec.prototype.toJSON.call(this, d);
        !1 === this.autoUpdate && (d.object.autoUpdate = !1);
        d.object.levels = [];
        for (var e = this.levels, k = 0, l = e.length; k < l; k++) {
            var m = e[k];
            d.object.levels.push({
                object: m.object.uuid,
                distance: m.distance
            })
        }
        return d
    }
})