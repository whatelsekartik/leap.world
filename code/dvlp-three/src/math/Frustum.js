Oc();
yi();
xw();
fn = new Ye;
Xg = new pa;
bs = new pa;
Object.assign(cq.prototype, {
    set: function(d, e, k, l, m, n) {
        var q = this.planes;
        q[0].copy(d);
        q[1].copy(e);
        q[2].copy(k);
        q[3].copy(l);
        q[4].copy(m);
        q[5].copy(n);
        return this
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    copy: function(d) {
        for (var e = this.planes, k = 0; k < 6; k++)
            e[k].copy(d.planes[k]);
        return this
    },
    nB: function(d) {
        var e = this.planes
          , k = d.elements;
        d = k[0];
        var l = k[1]
          , m = k[2]
          , n = k[3]
          , q = k[4]
          , E = k[5]
          , F = k[6]
          , H = k[7]
          , M = k[8];
        var O = k[9];
        var Q = k[10];
        var R = k[11];
        var S = k[12];
        var W = k[13]
          , ba = k[14];
        k = k[15];
        e[0].setComponents(n - d, H - q, R - M, k - S).normalize();
        e[1].setComponents(n + d, H + q, R + M, k + S).normalize();
        e[2].setComponents(n + l, H + E, R + O, k + W).normalize();
        e[3].setComponents(n - l, H - E, R - O, k - W).normalize();
        e[4].setComponents(n - m, H - F, R - Q, k - ba).normalize();
        e[5].setComponents(n + m, H + F, R + Q, k + ba).normalize();
        return this
    },
    D7: function(d) {
        var e = this.planes
          , k = d.elements;
        d = k[0];
        var l = k[1]
          , m = k[2]
          , n = k[3]
          , q = k[4]
          , E = k[5]
          , F = k[6]
          , H = k[7]
          , M = k[8];
        var O = k[9];
        var Q = k[10];
        var R = k[11];
        var S = k[12];
        var W = k[13]
          , ba = k[14];
        k = k[15];
        e[0].setComponents(n - d, H - q, R - M, k - S).normalize();
        e[1].setComponents(n + d, H + q, R + M, k + S).normalize();
        e[2].setComponents(n + l, H + E, R + O, k + W).normalize();
        e[3].setComponents(n - l, H - E, R - O, k - W).normalize();
        e[4].setComponents(n - m, H - F, R - Q, k - ba).normalize();
        e[5].setComponents(n + m, H + F, R + Q, k + ba).normalize();
        return this
    },
    intersectsObject: function(d) {
        var e = this.planes;
        if (d.hg)
            Xg.copy(d.uf),
            d = -d.rg;
        else {
            var k = !!d.Md
              , l = d.Md || d.geometry.Z || d.geometry.La();
            Xg.copy(l.center);
            k || Xg.applyMatrix4(d.H);
            d = 2 * -l.radius * d.scale.rA
        }
        return !(e[0].tc(Xg) < d || e[1].tc(Xg) < d || e[2].tc(Xg) < d || e[3].tc(Xg) < d)
    },
    Sla: function(d) {
        var e = this.planes;
        if (d.hg)
            Xg.copy(d.uf),
            d = -d.rg;
        else {
            var k = !!d.Md
              , l = d.Md || d.geometry.Z || d.geometry.La();
            Xg.copy(l.center);
            k || Xg.applyMatrix4(d.H);
            d = 2 * -l.radius * d.scale.rA
        }
        return !(e[0].tc(Xg) < d || e[1].tc(Xg) < d || e[2].tc(Xg) < d || e[3].tc(Xg) < d)
    },
    ADa: function(d) {
        var e = d.geometry;
        null === e.Z && e.La();
        fn.copy(e.Z).applyMatrix4(d.H);
        return this.cf(fn)
    },
    BDa: function(d) {
        fn.center.set(0, 0, 0);
        fn.radius = .7071067811865476;
        fn.applyMatrix4(d.H);
        return this.cf(fn)
    },
    cf: function(d) {
        var e = this.planes
          , k = d.center;
        d = -d.radius;
        for (var l = 0; l < 6; l++)
            if (e[l].tc(k) < d)
                return !1;
        return !0
    },
    zf: function(d) {
        for (var e = this.planes, k = 0; k < 6; k++) {
            var l = e[k];
            bs.x = (l.normal.x > 0 ? d.max : d.min).x;
            bs.y = (l.normal.y > 0 ? d.max : d.min).y;
            bs.z = (l.normal.z > 0 ? d.max : d.min).z;
            if (l.tc(bs) < 0)
                return !1
        }
        return !0
    },
    Mo: function(d) {
        for (var e = this.planes, k = 0; k < 6; k++)
            if (e[k].tc(d) < 0)
                return !1;
        return !0
    }
})