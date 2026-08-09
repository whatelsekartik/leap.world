DR();
Hh();
eg();
bJ.prototype = Object.assign(Object.create(re.prototype), {
    constructor: bJ,
    load: function(d, e, k, l) {
        var m = this
          , n = new Qg(this.manager);
        n.Bg(this.path);
        n.load(d, function(q) {
            try {
                var E = JSON.parse(q)
            } catch (F) {
                console.warn("THREE.FontLoader: typeface.js support is being deprecated. Use typeface.json instead."),
                E = JSON.parse(q.substring(65, q.length - 2))
            }
            q = m.parse(E);
            e && e(q)
        }, k, l)
    },
    parse: function(d) {
        return new aJ(d)
    }
})