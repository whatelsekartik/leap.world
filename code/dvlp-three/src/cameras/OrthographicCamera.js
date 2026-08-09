Jw();
je();
Si.prototype = Object.assign(Object.create(jg.prototype), {
    constructor: Si,
    ug: !0,
    copy: function(d, e) {
        jg.prototype.copy.call(this, d, e);
        this.left = d.left;
        this.right = d.right;
        this.top = d.top;
        this.bottom = d.bottom;
        this.near = d.near;
        this.far = d.far;
        this.zoom = d.zoom;
        this.view = null === d.view ? null : Object.assign({}, d.view);
        return this
    },
    setViewOffset: function(d, e, k, l, m, n) {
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
        var d = (this.right - this.left) / (2 * this.zoom)
          , e = (this.top - this.bottom) / (2 * this.zoom)
          , k = (this.right + this.left) / 2
          , l = (this.top + this.bottom) / 2
          , m = k - d;
        k += d;
        d = l + e;
        e = l - e;
        null !== this.view && this.view.enabled && (l = (this.right - this.left) / this.view.fullWidth / this.zoom,
        e = (this.top - this.bottom) / this.view.fullHeight / this.zoom,
        m += l * this.view.offsetX,
        k = m + l * this.view.width,
        d -= e * this.view.offsetY,
        e = d - e * this.view.height);
        this.projectionMatrix.XP(m, k, d, e, this.near, this.far);
        this.projectionMatrix.updateTyped();
        this.mk.PO(this.projectionMatrix);
        this.mk.updateTyped()
    },
    toJSON: function(d) {
        d = Ec.prototype.toJSON.call(this, d);
        d.object.zoom = this.zoom;
        d.object.left = this.left;
        d.object.right = this.right;
        d.object.top = this.top;
        d.object.bottom = this.bottom;
        d.object.near = this.near;
        d.object.far = this.far;
        null !== this.view && (d.object.view = Object.assign({}, this.view));
        return d
    }
})