wd();
Hd();
eg();
Hh();
gx = new WeakMap;
QR = ["position", "skinIndex", "skinWeight"];
YD = class extends re {
    constructor(d) {
        super(d);
        this.J = "";
        this.decoderConfig = {};
        this.B = null;
        this.K = 4;
        this.A = [];
        this.ma = 1;
        this.N = "";
        this.aa = {
            position: "POSITION",
            normal: "NORMAL",
            color: "COLOR",
            uv: "TEX_COORD"
        };
        this.ha = {
            position: "Float32Array",
            normal: "Float32Array",
            color: "Float32Array",
            uv: "Float32Array"
        }
    }
    z7() {
        this.J = "./assets/scripts/draco/"
    }
    T7() {
        this.K = 2
    }
    load(d, e, k, l) {
        var m = new Qg(this.manager);
        m.Bg(this.path);
        m.Wp("arraybuffer");
        m.setRequestHeader(this.Y6);
        m.tB(this.withCredentials);
        m.load(d, n => {
            this.u0(n, e).catch(l)
        }
        , k, l)
    }
    u0(d, e, k, l) {
        return this.Y(d, {
            tfa: k || this.aa,
            eE: l || this.ha,
            Xwa: !!k
        }).then(e)
    }
    Y(d, e) {
        for (var k in e.eE) {
            var l = e.eE[k];
            void 0 !== l.BYTES_PER_ELEMENT && (e.eE[k] = l.name)
        }
        k = JSON.stringify(e);
        if (gx.has(d)) {
            l = gx.get(d);
            if (l.key === k)
                return l.promise;
            if (0 === d.byteLength)
                throw Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")
        }
        var m, n = this.ma++;
        l = this.T(n, d.byteLength).then(q => {
            m = q;
            return new Promise( (E, F) => {
                m._callbacks[n] = {
                    resolve: E,
                    reject: F
                };
                m.postMessage({
                    type: "decode",
                    id: n,
                    Lva: e,
                    buffer: d
                }, [d])
            }
            )
        }
        ).then(q => this.P(q.geometry));
        l.catch( () => !0).then( () => {
            m && n && this.X(m, n)
        }
        );
        gx.set(d, {
            key: k,
            promise: l
        });
        return l
    }
    P(d) {
        var e = new qc;
        d.index && e.setIndex(new mc(d.index.array,1));
        for (let k = 0; k < d.attributes.length; k++) {
            let l = d.attributes[k]
              , m = l.name;
            ("undefined" !== typeof document || QR.includes(m)) && e.setAttribute(m, new mc(l.array,l.itemSize))
        }
        return e
    }
    C(d, e) {
        var k = new Qg(this.manager);
        k.Bg(this.J);
        k.Wp(e);
        k.tB(this.withCredentials);
        return new Promise( (l, m) => {
            k.load(d, l, void 0, m)
        }
        )
    }
    preload() {
        this.D();
        return this
    }
    D() {
        if (this.B)
            return this.B;
        var d = "object" !== typeof WebAssembly || "js" === this.decoderConfig.type
          , e = [];
        d ? e.push(this.C("draco_decoder.js", "text")) : (e.push(this.C("draco_wasm_wrapper.js", "text")),
        e.push(this.C("draco_decoder.wasm", "arraybuffer")));
        return this.B = Promise.all(e).then(k => {
            var l = k[0];
            d || (this.decoderConfig.wasmBinary = k[1]);
            k = iY.toString();
            l = ["/* draco decoder */", l, "\n/* worker */", k.substring(k.indexOf("{") + 1, k.lastIndexOf("}"))].join("\n");
            this.N = URL.createObjectURL(new Blob([l]))
        }
        )
    }
    T(d, e) {
        return this.D().then( () => {
            if (this.A.length < this.K) {
                let l = new Worker(this.N);
                l._callbacks = {};
                l.$L = {};
                l.Mq = 0;
                l.postMessage({
                    type: "init",
                    decoderConfig: this.decoderConfig
                });
                l.onmessage = function(m) {
                    m = m.data;
                    switch (m.type) {
                    case "decode":
                        l._callbacks[m.id].resolve(m);
                        break;
                    case "error":
                        l._callbacks[m.id].reject(m);
                        break;
                    default:
                        console.error('THREE.DRACOLoader: Unexpected message, "' + m.type + '"')
                    }
                }
                ;
                this.A.push(l)
            } else
                this.A.sort(function(l, m) {
                    return l.Mq > m.Mq ? -1 : 1
                });
            var k = this.A[this.A.length - 1];
            k.$L[d] = e;
            k.Mq += e;
            return k
        }
        )
    }
    X(d, e) {
        d.Mq -= d.$L[e];
        delete d._callbacks[e];
        delete d.$L[e]
    }
    debug() {
        console.log("Task load: ", this.A.map(d => d.Mq))
    }
    dispose() {
        for (let d = 0; d < this.A.length; ++d)
            this.A[d].terminate();
        this.A.length = 0;
        return this
    }
}