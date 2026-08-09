Zc();
Hh();
as();
eg();
UI.prototype = Object.assign(Object.create(re.prototype), {
    constructor: UI,
    load: function(d, e, k, l) {
        var m = this
          , n = new vj
          , q = new Qg(this.manager);
        q.Wp("arraybuffer");
        q.Bg(this.path);
        q.load(d, function(E) {
            (E = m.parse(E)) && (void 0 !== E.image ? n.image = E.image : void 0 !== E.data && (n.image.width = E.width,
            n.image.height = E.height,
            n.image.data = E.data),
            n.wrapS = void 0 !== E.wrapS ? E.wrapS : Jf,
            n.wrapT = void 0 !== E.wrapT ? E.wrapT : Jf,
            n.magFilter = void 0 !== E.magFilter ? E.magFilter : Zd,
            n.minFilter = void 0 !== E.minFilter ? E.minFilter : Zd,
            n.anisotropy = void 0 !== E.anisotropy ? E.anisotropy : 4,
            void 0 !== E.format && (n.format = E.format),
            void 0 !== E.type && (n.type = E.type),
            void 0 !== E.mipmaps && (n.mipmaps = E.mipmaps,
            n.minFilter = Xl),
            1 === E.mipmapCount && (n.minFilter = Zd),
            n.needsUpdate = !0,
            e) && e(n, E)
        }, k, l);
        return n
    }
})