GD();
Hh();
eg();
jA.prototype = Object.assign(Object.create(re.prototype), {
    constructor: jA,
    load: function(d, e, k, l) {
        var m = this
          , n = new Qg(m.manager);
        n.Wp("arraybuffer");
        n.Bg(m.path);
        n.load(d, function(q) {
            try {
                var E = q.slice(0);
                kA.getContext().decodeAudioData(E, function(F) {
                    e(F)
                })
            } catch (F) {
                l ? l(F) : console.error(F),
                m.manager.cj(d)
            }
        }, k, l)
    }
})