Rw();
eg();
ZI.prototype = Object.assign(Object.create(re.prototype), {
    constructor: ZI,
    setOptions: function(d) {
        this.options = d;
        return this
    },
    load: function(d, e, k, l) {
        void 0 === d && (d = "");
        void 0 !== this.path && (d = this.path + d);
        d = this.manager.f7(d);
        var m = this
          , n = gk.get(d);
        if (void 0 !== n)
            return m.manager.itemStart(d),
            setTimeout(function() {
                e && e(n);
                m.manager.itemEnd(d)
            }, 0),
            n;
        fetch(d).then(function(q) {
            return q.blob()
        }).then(function(q) {
            return void 0 === m.options ? createImageBitmap(q) : createImageBitmap(q, m.options)
        }).then(function(q) {
            gk.add(d, q);
            e && e(q);
            m.manager.itemEnd(d)
        }).catch(function(q) {
            l && l(q);
            m.manager.cj(d);
            m.manager.itemEnd(d)
        });
        m.manager.itemStart(d)
    }
})