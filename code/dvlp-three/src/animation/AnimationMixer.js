b8();
bk();
sD();
dx();
GR();
lp();
Zc();
jJ.prototype = Object.assign(Object.create(hg.prototype), {
    constructor: jJ,
    sW: function(d, e) {
        var k = d.ZC || this.Kq
          , l = d.bm.tracks
          , m = l.length
          , n = d.Lt;
        d = d.DX;
        var q = k.uuid
          , E = this.tC
          , F = E[q];
        void 0 === F && (F = {},
        E[q] = F);
        for (E = 0; E !== m; ++E) {
            var H = l[E]
              , M = H.name
              , O = F[M];
            if (void 0 === O) {
                O = n[E];
                if (void 0 !== O) {
                    null === O.Mc && (++O.IR,
                    this.nW(O, q, M));
                    continue
                }
                O = new fJ(vg.create(k, M, e && e.Lt[E].My.aR),H.Hk,H.Qj());
                ++O.IR;
                this.nW(O, q, M)
            }
            n[E] = O;
            d[E].Op = O.buffer
        }
    },
    yba: function(d) {
        if (!this.VC(d)) {
            if (null === d.Mc) {
                var e = (d.ZC || this.Kq).uuid
                  , k = d.bm.uuid
                  , l = this.uq[k];
                this.sW(d, l && l.cA[0]);
                this.mW(d, k, e)
            }
            e = d.Lt;
            k = 0;
            for (l = e.length; k !== l; ++k) {
                var m = e[k];
                0 === m.r9++ && (this.Xca(m),
                m.saveOriginalState())
            }
            this.Wca(d)
        }
    },
    FC: function(d) {
        if (this.VC(d)) {
            for (var e = d.Lt, k = 0, l = e.length; k !== l; ++k) {
                var m = e[k];
                0 === --m.r9 && (m.g7(),
                this.hea(m))
            }
            this.gea(d)
        }
    },
    Eca: function() {
        this.Zl = [];
        this.Px = 0;
        this.uq = {};
        this.Kf = [];
        this.bL = 0;
        this.tC = {};
        this.GW = [];
        this.eY = 0
    },
    VC: function(d) {
        d = d.Mc;
        return null !== d && d < this.Px
    },
    mW: function(d, e, k) {
        var l = this.Zl
          , m = this.uq
          , n = m[e];
        void 0 === n ? (n = {
            cA: [d],
            Cy: {}
        },
        d.ut = 0,
        m[e] = n) : (e = n.cA,
        d.ut = e.length,
        e.push(d));
        d.Mc = l.length;
        l.push(d);
        n.Cy[k] = d
    },
    OY: function(d) {
        var e = this.Zl
          , k = e[e.length - 1]
          , l = d.Mc;
        k.Mc = l;
        e[l] = k;
        e.pop();
        d.Mc = null;
        e = d.bm.uuid;
        k = this.uq;
        l = k[e];
        var m = l.cA
          , n = m[m.length - 1]
          , q = d.ut;
        n.ut = q;
        m[q] = n;
        m.pop();
        d.ut = null;
        delete l.Cy[(d.ZC || this.Kq).uuid];
        0 === m.length && delete k[e];
        this.QY(d)
    },
    QY: function(d) {
        d = d.Lt;
        for (var e = 0, k = d.length; e !== k; ++e) {
            var l = d[e];
            0 === --l.IR && this.PY(l)
        }
    },
    Wca: function(d) {
        var e = this.Zl
          , k = d.Mc
          , l = this.Px++
          , m = e[l];
        d.Mc = l;
        e[l] = d;
        m.Mc = k;
        e[k] = m
    },
    gea: function(d) {
        var e = this.Zl
          , k = d.Mc
          , l = --this.Px
          , m = e[l];
        d.Mc = l;
        e[l] = d;
        m.Mc = k;
        e[k] = m
    },
    nW: function(d, e, k) {
        var l = this.tC
          , m = l[e]
          , n = this.Kf;
        void 0 === m && (m = {},
        l[e] = m);
        m[k] = d;
        d.Mc = n.length;
        n.push(d)
    },
    PY: function(d) {
        var e = this.Kf
          , k = d.My
          , l = k.ZR.uuid;
        k = k.path;
        var m = this.tC
          , n = m[l]
          , q = e[e.length - 1];
        d = d.Mc;
        q.Mc = d;
        e[d] = q;
        e.pop();
        delete n[k];
        0 === Object.keys(n).length && delete m[l]
    },
    Xca: function(d) {
        var e = this.Kf
          , k = d.Mc
          , l = this.bL++
          , m = e[l];
        d.Mc = l;
        e[l] = d;
        m.Mc = k;
        e[k] = m
    },
    hea: function(d) {
        var e = this.Kf
          , k = d.Mc
          , l = --this.bL
          , m = e[l];
        d.Mc = l;
        e[l] = d;
        m.Mc = k;
        e[k] = m
    },
    PX: function() {
        var d = this.GW
          , e = this.eY++
          , k = d[e];
        void 0 === k && (k = new su(new Float32Array(2),new Float32Array(2),1,this.Nba),
        k.XJ = e,
        d[e] = k);
        return k
    },
    hZ: function(d) {
        var e = this.GW
          , k = d.XJ
          , l = --this.eY
          , m = e[l];
        d.XJ = l;
        e[l] = d;
        m.XJ = k;
        e[k] = m
    },
    Nba: new Float32Array(1),
    dBa: function(d, e, k) {
        var l = e || this.Kq
          , m = l.uuid;
        l = "string" === typeof d ? jh.v1(l, d) : d;
        d = null !== l ? l.uuid : d;
        var n = this.uq[d]
          , q = null;
        void 0 === k && (k = null !== l ? l.Vc : $z);
        if (void 0 !== n) {
            q = n.Cy[m];
            if (void 0 !== q && q.Vc === k)
                return q;
            q = n.cA[0];
            null === l && (l = q.bm)
        }
        if (null === l)
            return null;
        e = new hJ(this,l,e,k);
        this.sW(e, q);
        this.mW(e, d, m);
        return e
    },
    oja: function(d, e) {
        var k = e || this.Kq;
        e = k.uuid;
        k = "string" === typeof d ? jh.v1(k, d) : d;
        d = this.uq[k ? k.uuid : d];
        return void 0 !== d && d.Cy[e] || null
    },
    THa: function() {
        for (var d = this.Zl, e = this.Px - 1; e >= 0; --e)
            d[e].stop();
        return this
    },
    update: function(d) {
        d *= this.Ai;
        for (var e = this.Zl, k = this.Px, l = this.time += d, m = Math.sign(d), n = this.hW ^= 1, q = 0; q !== k; ++q)
            e[q].lb(l, d, m, n);
        d = this.Kf;
        e = this.bL;
        for (q = 0; q !== e; ++q)
            d[q].apply(n);
        return this
    },
    setTime: function(d) {
        for (var e = this.time = 0; e < this.Zl.length; e++)
            this.Zl[e].time = 0;
        return this.update(d)
    },
    Zi: function() {
        return this.Kq
    },
    xIa: function(d) {
        var e = this.Zl;
        d = d.uuid;
        var k = this.uq
          , l = k[d];
        if (void 0 !== l) {
            l = l.cA;
            for (var m = 0, n = l.length; m !== n; ++m) {
                var q = l[m];
                this.FC(q);
                var E = q.Mc
                  , F = e[e.length - 1];
                q.Mc = null;
                q.ut = null;
                F.Mc = E;
                e[E] = F;
                e.pop();
                this.QY(q)
            }
            delete k[d]
        }
    },
    yIa: function(d) {
        d = d.uuid;
        var e = this.uq;
        for (l in e) {
            var k = e[l].Cy[d];
            void 0 !== k && (this.FC(k),
            this.OY(k))
        }
        var l = this.tC[d];
        if (void 0 !== l)
            for (var m in l)
                d = l[m],
                d.g7(),
                this.PY(d)
    },
    wIa: function(d, e) {
        d = this.oja(d, e);
        null !== d && (this.FC(d),
        this.OY(d))
    }
})