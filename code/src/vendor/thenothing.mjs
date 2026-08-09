Mc();
Iu = !1;
ix = d => !Array.isArray(d) && null !== d && "object" === typeof d && !(d instanceof Element);
zA = d => ix(d) && 0 === Object.keys(d).length;
AA = d => Array.isArray(d) && 0 === d.length;
zJ = (d, e) => {
    if (!ix(d) || !ix(e))
        return !1;
    var k = Object.keys(d)
      , l = Object.keys(e);
    return k.length === l.length && k.filter(m => yJ(d[m], e[m])).length === k.length
}
;
Oj = class {
    constructor(d) {
        this.set = (e, k) => {
            if (void 0 === k)
                throw Error("Undefined is not a valid prop value, use null instead");
            if ("domChild" === e && !(k instanceof Element || null === k))
                throw Error("domChild must be an HTML element or null");
            if ("html" !== e && void 0 === this[e])
                throw Error("Field not present in component:" + e);
            if (!yJ(this[e], k)) {
                this[e] = k;
                if (Array.isArray(k)) {
                    let l = k.push;
                    k.push = (...m) => {
                        l.apply(k, m);
                        this.A = !0;
                        this.B()
                    }
                }
                "parent" !== e && (this.A = !0,
                this.isMounted) && "html" !== e && this.B()
            }
        }
        ;
        this.get = e => this[e];
        if (!d.parent)
            throw Error("Parent not passed to the element constructor");
        this.isMounted = !1;
        this.D = [];
        Object.keys(d).forEach(e => this[e] = d[e])
    }
    Zi() {
        for (var d = this.parent || this; d.parent; )
            d = d.parent;
        return d
    }
    nr(d) {
        this.Zi().store.nr(d)
    }
    on(d, e) {
        this.D.push([d, e]);
        Ra.on(d, e)
    }
    getState() {
        return this.Zi().store.getState()
    }
    OZ(d, e) {
        this.Zi().store.OZ(d, e)
    }
    ap() {
        if (this.parent.OHa)
            return this;
        var d = this.render.toString().slice(10)
          , e = d.indexOf("html`");
        [")=>", ") =>", "function(", "function (", "makeCallback"].map(k => d.indexOf(k)).filter(k => k > e);
        return k => {
            (this.Rha = k) && Object.keys(k).forEach(l => this.set(l, k[l]));
            k && k.parent && (this.parent = k.parent);
            if (this.isMounted)
                this.A && this.set("html", this.render(k));
            else {
                this.C && this.C(k);
                this.isMounted = !0;
                let l = !1;
                this.B = () => {
                    var m = this.render(k);
                    if (this.html !== m || !l) {
                        l = !0;
                        this.set("html", m);
                        for (m = this.parent; m; )
                            m.render && m.set("html", m.render(m.Rha)),
                            m = m.parent;
                        this.A = !1
                    }
                }
                ;
                this.set("html", this.render(k))
            }
            return this.html
        }
    }
}
;
globalThis.tncallbacks = {};
globalThis.refs = {};
Pj = (d, ...e) => String.raw({
    raw: d
}, ...e)