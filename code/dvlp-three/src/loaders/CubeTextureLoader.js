Tw();
Mw();
eg();
VI.prototype = Object.assign(Object.create(re.prototype), {
    constructor: VI,
    load: function(d, e, k, l) {
        function m(F) {
            q.load(d[F], function(H) {
                n.images[F] = H;
                E++;
                6 === E && (n.needsUpdate = !0,
                e) && e(n)
            }, void 0, l)
        }
        var n = new wj
          , q = new Sw(this.manager);
        q.El(this.crossOrigin);
        q.Bg(this.path);
        var E = 0;
        for (k = 0; k < d.length; ++k)
            m(k);
        return n
    }
})