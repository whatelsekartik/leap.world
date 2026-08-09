Jw();
je();
we();
Qe.prototype = Object.assign(Object.create(jg.prototype), {
    constructor: Qe,
    hn: !0,
    copy: function(d, e) {
        jg.prototype.copy.call(this, d, e);
        this.fov = d.fov;
        this.zoom = d.zoom;
        this.near = d.near;
        this.far = d.far;
        this.G4 = this.near * this.near;
        this.s1 = this.far * this.far;
        this.focus = d.focus;
        this.aspect = d.aspect;
        this.view = null === d.view ? null : Object.assign({}, d.view);
        this.filmGauge = d.filmGauge;
        this.filmOffset = d.filmOffset;
        return this
    },
    aw: function(d) {
        this.fov = 2 * Tc.nC * Math.atan(.5 * this.OO() / d);
        this.Kc()
    },
    wCa: function() {
        return .5 * this.OO() / Math.tan(.5 * Tc.Rn * this.fov)
    },
    Sta: function(d) {
        this.aw(.5 * this.OO() / Math.tan(.5 * Tc.Rn * d))
    },
    yka: function() {
        return 2 * Tc.nC * Math.atan(Math.tan(.5 * Tc.Rn * this.fov) / this.zoom)
    },
    Cka: function() {
        return this.filmGauge * Math.min(this.aspect, 1)
    },
    OO: function() {
        return this.filmGauge / Math.max(this.aspect, 1)
    },
    setViewOffset: function(d, e, k, l, m, n) {
        this.aspect = d / e;
        null === this.view && (this.view = {
            enabled: !0,
            fullWidth: 1,
            fullHeight: 1,
            offsetX: 0,
            offsetY: 0,
            width: 1,
            height: 1
        });
        this.view.enabled = !0;
        this.view.fullWidth = d;
        this.view.fullHeight = e;
        this.view.offsetX = k;
        this.view.offsetY = l;
        this.view.width = m;
        this.view.height = n;
        this.Kc()
    },
    Fga: function() {
        null !== this.view && (this.view.enabled = !1);
        this.Kc()
    },
    Kc: function() {
        var d = this.near
          , e = d * Math.tan(.5 * Tc.Rn * this.fov) / this.zoom
          , k = 2 * e
          , l = this.aspect * k
          , m = -.5 * l
          , n = this.view;
        if (null !== this.view && this.view.enabled) {
            var q = n.fullWidth
              , E = n.fullHeight;
            m += n.offsetX * l / q;
            e -= n.offsetY * k / E;
            l *= n.width / q;
            k *= n.height / E
        }
        n = this.filmOffset;
        0 !== n && (m += d * n / this.Cka());
        this.projectionMatrix.Una(m, m + l, e, e - k, d, this.far);
        this.mk.Ku(this.projectionMatrix)
    },
    toJSON: function(d) {
        d = Ec.prototype.toJSON.call(this, d);
        d.object.fov = this.fov;
        d.object.zoom = this.zoom;
        d.object.near = this.near;
        d.object.far = this.far;
        d.object.focus = this.focus;
        d.object.aspect = this.aspect;
        null !== this.view && (d.object.view = Object.assign({}, this.view));
        d.object.filmGauge = this.filmGauge;
        d.object.filmOffset = this.filmOffset;
        return d
    }
})