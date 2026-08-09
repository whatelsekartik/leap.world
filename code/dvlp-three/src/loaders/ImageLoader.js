Rw();
eg();
Sw = class extends re {
    constructor(d) {
        super(d)
    }
    load(d, e, k, l) {
        void 0 !== this.path && (d = this.path + d);
        d = this.manager.f7(d);
        var m = this
          , n = gk.get("image:" + d);
        if (void 0 !== n)
            return m.manager.itemStart(d),
            setTimeout( () => {
                e && e(n);
                m.manager.itemEnd(d)
            }
            , 0),
            n;
        m.manager.itemStart(d);
        k = {};
        void 0 !== this.crossOrigin && (k.mode = "cors");
        k = fetch(d, k).then(q => {
            if (!q.ok)
                throw Error(`Failed to load ${d}: ` + q.statusText);
            return q.blob()
        }
        ).then(q => createImageBitmap(q)).then(q => {
            gk.add("image:" + d, q);
            e && e(q);
            m.manager.itemEnd(d);
            return q
        }
        ).catch(q => {
            l && l(q);
            gk.remove("image:" + d);
            m.manager.cj(d);
            m.manager.itemEnd(d)
        }
        );
        gk.add("image:" + d, k);
        return k
    }
}