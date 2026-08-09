Zc();
oD();
Tw();
cg();
eg();
"undefined" !== typeof window && $X();
ni.prototype = Object.assign(Object.create(re.prototype), {
    constructor: ni,
    dG: function(d) {
        if (!dA)
            throw Error("TextureLoader: Format support list not loaded");
        return dA[d]
    },
    load: function(d, e, k, l) {
        var m = d.split(".");
        if ("webp" !== m[m.length - 1] || this.cpa) {
            let n = new Td;
            m = new Sw(this.manager);
            m.El(this.crossOrigin);
            m.Bg(this.path);
            m.load(d, function(q) {
                n.image = q;
                n.needsUpdate = !0;
                void 0 !== e && e(n)
            }, k, l);
            return n
        }
        return this.t1(d, e)
    },
    F1: function(d, e) {
        var k = this;
        return my(function*() {
            if (k.dG("astc"))
                var l = aY;
            else {
                if (!k.dG("dxt"))
                    throw alert("TextureLoader: texture compression not supported"),
                    Error("TextureLoader: texture compression not supported");
                l = bY
            }
            if (!(e instanceof ArrayBuffer))
                throw Error("Wrong imageData type");
            l = yield l(new Uint8Array(e));
            d.image.width = l.width;
            d.image.height = l.height;
            d.mipmaps = l.mipmaps;
            1 === l.mipmapCount ? d.minFilter = Zd : (d.magFilter = Ee,
            d.minFilter = im);
            d.format = l.format;
            d.needsUpdate = !0
        })
    },
    vna: function(d) {
        var e = this;
        return my(function*() {
            var k = new nm;
            yield e.F1(k, d);
            return k
        })
    },
    t1: function(d, e) {
        var k = new nm;
        fetch(d).then(l => {
            var m = this;
            return my(function*() {
                yield m.F1(k, yield l.arrayBuffer());
                e && e(k)
            })
        }
        );
        return k
    }
})