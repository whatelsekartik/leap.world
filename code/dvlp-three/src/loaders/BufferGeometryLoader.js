yi();
Oc();
wd();
Hd();
Hh();
eg();
yR();
zR();
iA.prototype = Object.assign(Object.create(re.prototype), {
    constructor: iA,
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
        var e = new (d.Uz ? Nq : qc)
          , k = d.data.index;
        if (void 0 !== k) {
            var l = new bx[k.type](k.array);
            e.setIndex(new mc(l,1))
        }
        k = d.data.attributes;
        for (var m in k) {
            var n = k[m];
            l = new bx[n.type](n.array);
            l = new (n.tP ? um : mc)(l,n.itemSize,n.normalized);
            void 0 !== n.name && (l.name = n.name);
            e.setAttribute(m, l)
        }
        var q = d.data.morphAttributes;
        if (q)
            for (m in q) {
                var E = q[m]
                  , F = [];
                k = 0;
                for (var H = E.length; k < H; k++)
                    n = E[k],
                    l = new bx[n.type](n.array),
                    l = new mc(l,n.itemSize,n.normalized),
                    void 0 !== n.name && (l.name = n.name),
                    F.push(l);
                e.morphAttributes[m] = F
            }
        d.data.morphTargetsRelative && (e.morphTargetsRelative = !0);
        m = d.data.groups || d.data.drawcalls || d.data.offsets;
        if (void 0 !== m)
            for (k = 0,
            n = m.length; k !== n; ++k)
                l = m[k],
                e.qg(l.start, l.count, l.materialIndex);
        k = d.data.Z;
        void 0 !== k && (m = new pa,
        void 0 !== k.center && m.fromArray(k.center),
        e.Z = new Ye(m,k.radius));
        d.name && (e.name = d.name);
        d.userData && (e.userData = d.userData);
        return e
    }
});
bx = {
    Int8Array: Int8Array,
    Uint8Array: Uint8Array,
    Uint8ClampedArray: "undefined" !== typeof Uint8ClampedArray ? Uint8ClampedArray : Uint8Array,
    Int16Array: Int16Array,
    Uint16Array: Uint16Array,
    Int32Array: Int32Array,
    Uint32Array: Uint32Array,
    Float32Array: Float32Array,
    Float64Array: Float64Array
}