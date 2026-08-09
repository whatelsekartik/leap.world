lp();
Hh();
eg();
SI.prototype = Object.assign(Object.create(re.prototype), {
    constructor: SI,
    load: function(d, e, k, l) {
        var m = this
          , n = new Qg(m.manager);
        n.Bg(m.path);
        n.load(d, function(q) {
            try {
                e(m.parse(JSON.parse(q)))
            } catch (E) {
                l ? l(E) : console.error(E),
                m.manager.cj(d)
            }
        }, k, l)
    },
    parse: function(d) {
        for (var e = [], k = 0; k < d.length; k++) {
            var l = jh.parse(d[k]);
            e.push(l)
        }
        return e
    }
})