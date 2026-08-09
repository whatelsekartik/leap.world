Zc();
Object.assign(hJ.prototype, {
    play: function() {
        this.Nh.yba(this);
        return this
    },
    stop: function() {
        this.Nh.FC(this);
        return this.reset()
    },
    reset: function() {
        this.paused = !1;
        this.enabled = !0;
        this.time = 0;
        this.$C = -1;
        this.xd = null;
        return this.TS().zB()
    },
    $Da: function() {
        return this.enabled && !this.paused && 0 !== this.Ai && null === this.xd && this.Nh.VC(this)
    },
    aEa: function() {
        return this.Nh.VC(this)
    },
    QHa: function(d) {
        this.xd = d;
        return this
    },
    pS: function(d, e) {
        this.loop = d;
        this.OH = e;
        return this
    },
    VGa: function(d) {
        this.weight = d;
        this.rK = this.enabled ? d : 0;
        return this.TS()
    },
    uCa: function() {
        return this.rK
    },
    q1: function(d) {
        return this.VY(d, 0, 1)
    },
    uO: function(d) {
        return this.VY(d, 1, 0)
    },
    Kha: function(d, e, k) {
        d.uO(e);
        this.q1(e);
        if (k) {
            k = this.bm.duration;
            var l = d.bm.duration
              , m = k / l;
            d.LT(1, l / k, e);
            this.LT(m, 1, e)
        }
        return this
    },
    mBa: function(d, e, k) {
        return d.Kha(this, e, k)
    },
    TS: function() {
        var d = this.Ay;
        null !== d && (this.Ay = null,
        this.Nh.hZ(d));
        return this
    },
    UGa: function(d) {
        this.Ai = d;
        this.JC = this.paused ? 0 : d;
        return this.zB()
    },
    tCa: function() {
        return this.JC
    },
    TGa: function(d) {
        this.Ai = this.bm.duration / d;
        return this.zB()
    },
    YHa: function(d) {
        this.time = d.time;
        this.Ai = d.Ai;
        return this.zB()
    },
    fDa: function(d) {
        return this.LT(this.JC, 0, d)
    },
    LT: function(d, e, k) {
        var l = this.Nh
          , m = l.time
          , n = this.py
          , q = this.Ai;
        null === n && (this.py = n = l.PX());
        l = n.Dv;
        n = n.Pp;
        l[0] = m;
        l[1] = m + k;
        n[0] = d / q;
        n[1] = e / q;
        return this
    },
    zB: function() {
        var d = this.py;
        null !== d && (this.py = null,
        this.Nh.hZ(d));
        return this
    },
    LCa: function() {
        return this.Nh
    },
    pCa: function() {
        return this.bm
    },
    Zi: function() {
        return this.ZC || this.Nh.Kq
    },
    lb: function(d, e, k, l) {
        if (this.enabled) {
            var m = this.xd;
            if (null !== m) {
                e = (d - m) * k;
                if (e < 0 || 0 === k)
                    return;
                this.xd = null;
                e *= k
            }
            e *= this.vea(d);
            k = this.uea(e);
            d = this.uZ(d);
            if (d > 0)
                switch (e = this.DX,
                m = this.Lt,
                this.Vc) {
                case xC:
                    for (var n = 0, q = e.length; n !== q; ++n)
                        e[n].evaluate(k),
                        m[n].Fea(d);
                    break;
                default:
                    for (n = 0,
                    q = e.length; n !== q; ++n)
                        e[n].evaluate(k),
                        m[n].Eea(l, d)
                }
        } else
            this.uZ(d)
    },
    uZ: function(d) {
        var e = 0;
        if (this.enabled) {
            e = this.weight;
            var k = this.Ay;
            if (null !== k) {
                var l = k.evaluate(d)[0];
                e *= l;
                d > k.Dv[1] && (this.TS(),
                0 === l) && (this.enabled = !1)
            }
        }
        return this.rK = e
    },
    vea: function(d) {
        var e = 0;
        if (!this.paused) {
            e = this.Ai;
            var k = this.py;
            if (null !== k) {
                var l = k.evaluate(d)[0];
                e *= l;
                d > k.Dv[1] && (this.zB(),
                0 === e ? this.paused = !0 : this.Ai = e)
            }
        }
        return this.JC = e
    },
    uea: function(d) {
        var e = this.time + d
          , k = this.bm.duration
          , l = this.loop
          , m = this.$C
          , n = l === MN;
        if (0 === d)
            return -1 !== m && n && 1 === (1 & m) ? k - e : e;
        if (l === LN)
            a: {
                if (-1 === m && (this.$C = 0,
                this.ny(!0, !0, !1)),
                e >= k)
                    e = k;
                else {
                    if (!(e < 0)) {
                        this.time = e;
                        break a
                    }
                    e = 0
                }
                this.T_ ? this.paused = !0 : this.enabled = !1;
                this.time = e;
                this.Nh.dispatchEvent({
                    type: "finished",
                    action: this,
                    direction: d < 0 ? -1 : 1
                })
            }
        else {
            -1 === m && (d >= 0 ? (m = 0,
            this.ny(!0, 0 === this.OH, n)) : this.ny(0 === this.OH, !0, n));
            if (e >= k || e < 0) {
                l = Math.floor(e / k);
                e -= k * l;
                m += Math.abs(l);
                var q = this.OH - m;
                q <= 0 ? (this.T_ ? this.paused = !0 : this.enabled = !1,
                this.time = e = d > 0 ? k : 0,
                this.Nh.dispatchEvent({
                    type: "finished",
                    action: this,
                    direction: d > 0 ? 1 : -1
                })) : (1 === q ? (d = d < 0,
                this.ny(d, !d, n)) : this.ny(!1, !1, n),
                this.$C = m,
                this.time = e,
                this.Nh.dispatchEvent({
                    type: "loop",
                    action: this,
                    xEa: l
                }))
            } else
                this.time = e;
            if (n && 1 === (1 & m))
                return k - e
        }
        return e
    },
    ny: function(d, e, k) {
        var l = this.Hca;
        k ? (l.hF = Wm,
        l.gF = Wm) : (l.hF = d ? this.wxa ? Wm : vm : Lr,
        l.gF = e ? this.vxa ? Wm : vm : Lr)
    },
    VY: function(d, e, k) {
        var l = this.Nh
          , m = l.time
          , n = this.Ay;
        null === n && (this.Ay = n = l.PX());
        l = n.Dv;
        n = n.Pp;
        l[0] = m;
        n[0] = e;
        l[1] = m + d;
        n[1] = k;
        return this
    }
})