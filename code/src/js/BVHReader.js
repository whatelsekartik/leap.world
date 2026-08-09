oc();
Ac();
Mc();
ie();
Md();
ij = Math.PI / 180;
nh = new Xc;
bE = new Xc;
ln = new Ig;
new pa;
ul = new Xc;
cE = new Xc;
hx = class {
    constructor(d) {
        this.config = d;
        this.oh = {};
        this.Fp = {};
        this.lH = {};
        this.bones = [];
        this.Eo = .2;
        this.data = this.channels = this.mb = null;
        this.fileName = "";
        this.frame = 0;
        this.loaded = !1;
        this.Fe = !0;
        this.material = new qm;
        this.s4 = this.config.target ? this.config.target.T9() : [];
        this.A8 = this.config.target ? this.config.target.skeleton : 0;
        this.nodes = null;
        this.Yb = 0;
        this.play = !1;
        this.position = new pa(0,0,0);
        this.root = null;
        this.scale = 1;
        this.Tp = 0;
        this.z8 = 1 / 60;
        this.dh = 1;
        this.gb = this.skeleton = null;
        this.o8 = this.speed = 1;
        this.startTime = null;
        this.mw = this.config.start || 0;
        this.Ny = this.Oy = null;
        this.Vg = this.GM = 0;
        this.ar = null
    }
}
;
Object.assign(hx.prototype, {
    constructor: hx,
    onLoad() {},
    DG(d, e, k) {
        this.loaded = !1;
        var l = d.fileName;
        this.fileName = l;
        var m = Ka.K[l];
        this.onLoad = e || this.onLoad;
        if (!k) {
            if (!m) {
                return this.ada(l, () => {
                    this.DG(d, e)
                }
                ),
                void 0
            }
            if (m.loading) {
                return setTimeout( () => this.DG(d, e), 500),
                void 0
            }
            if (!m || m.loading) {
                return console.warn("Trying to use cached animation before it is loaded"),
                void 0
            }
        }
        this.config.target && (k = this.config.target.config ? this.config.target.config.modelClass : this.config.target.name,
        k = d.ki ? k + "_m" : k,
        m.animation[k] || (m.animation[k] = {}),
        this.Xg = m.animation[k]);
        k = this.Fe;
        this.gb = d.gb;
        this.Fe = d.Fe;
        this.nh = d.nh;
        k && this.Fe || (this.frame = this.mw);
        this.mw = d.start || 0;
        d.ki ? (m.oQ || (m.oQ = vY(m.data, m.channels, m.Yb)),
        this.data = m.oQ) : this.data = m.data;
        this.channels = m.channels;
        this.nodes = m.nodes;
        this.root = m.root;
        this.Ll = m.Ll;
        this.startTime = null;
        this.loaded = this.play = !0;
        this.Yb = m.Yb;
        this.Tp = m.Tp;
        this.dh = m.dh;
        this.xA = Math.ceil(this.Yb * this.dh);
        this.config.target && this.FS();
        this.onLoad()
    },
    ada(d, e) {
        if (d.endsWith(".bin"))
            this.bda(d, e);
        else {
            var k = "assets/bvh/" + d;
            if (Ka.K[d])
                throw Error(k + " BVH already loaded but loading again");
            Ka.K[d] = {
                loading: !0
            };
            var l = new XMLHttpRequest;
            l.open("GET", k, !0);
            l.onreadystatechange = () => {
                var m = this;
                return my(function*() {
                    if (4 === l.readyState) {
                        var n = l.responseText.split(/\s+/g);
                        if (n[0].includes("HIERARCHY_EXTERNAL")) {
                            var q = n[1];
                            if (!Ka.N[q]) {
                                let E = yield(yield fetch("assets/bvh/" + q)).text();
                                Ka.N[q] = E
                            }
                            q = Ka.N[q].slice().split(/\s+/g);
                            q[q.length - 1] || q.pop();
                            n = q.concat(n.slice(2))
                        }
                        Ka.T[d] = n.slice();
                        m.oH(n);
                        Ra.C(Za.Qy);
                        e(d)
                    }
                })
            }
            ;
            l.send(null)
        }
    },
    bda(d, e) {
        var k = this;
        return my(function*() {
            if (Ka.K[d])
                throw Error(d + " BVH already loaded but loading again");
            Ka.K[d] = {
                loading: !0
            };
            var l = yield fetch("assets/bvbin/" + d).then(Q => Q.arrayBuffer())
              , {flat: m, fva: n, Soa: q, frameCount: E, Lqa: F, cta: H} = k.Vba(l);
            Ka.N[n] || (Ka.N[n] = yield fetch("assets/bvbin/" + n).then(Q => Q.text()));
            l = Ka.N[n].slice().split(/\s+/g);
            l[l.length - 1] || l.pop();
            var n = q / 1e3
              , q = Array(F + H).fill("0");
            q = l.concat(["MOTION-DELTA", "Frames:", "1", "Frame", "Time:", String(n), ...q]);
            k.oH(q);
            k.Yb = E;
            k.Tp = n;
            k.dh = Math.round(n / k.z8 - 1e-9);
            k.data = m;
            k.o7();
            Ka.T[d] = l.concat(["MOTION", "Frames:", String(E), "Frame", "Time:", String(n), ...m]);
            Ra.C(Za.Qy);
            e(d)
        })
    },
    Vba(d) {
        var e = new DataView(d)
          , k = 0
          , l = e.getUint8(k);
        k += 1;
        d = String.fromCharCode(...new Uint8Array(d,k,l));
        k += l;
        l = e.getUint16(k, !0);
        k += 2;
        var m = e.getUint16(k, !0);
        k += 2;
        var n = e.getUint8(k);
        k += 1;
        var q = e.getUint16(k, !0);
        k += 2;
        var E = n + q
          , F = m - 1
          , H = e.getInt16(k, !0);
        k += 2;
        var M = e.getUint8(k);
        k += 1;
        var O = uJ(e, k)
          , Q = new Int16Array(E);
        for (var R = 0; R < E; R++)
            Q[R] = O.read(M) + H;
        k += Math.ceil(E * M / 8);
        H = [];
        for (M = 0; M < E; M++) {
            O = e.getInt16(k, !0);
            k += 2;
            R = e.getUint8(k);
            k += 1;
            let S = uJ(e, k)
              , W = new Int16Array(F);
            for (let ba = 0; ba < F; ba++)
                W[ba] = S.read(R) + O;
            k += Math.ceil(F * R / 8);
            H.push(W)
        }
        e = [];
        k = Q.slice();
        for (Q = 0; Q < E; Q++)
            e.push(String(k[Q]));
        for (Q = 0; Q < F; Q++)
            for (M = 0; M < E; M++)
                k[M] += H[M][Q],
                e.push(String(k[M]));
        return {
            flat: e,
            fva: d,
            Soa: l,
            frameCount: m,
            Lqa: n,
            cta: q
        }
    },
    oH(d) {
        this.data = d;
        this.channels = [];
        this.nodes = [];
        if (this.data.length < 2)
            console.warn("No data for BVH: ", d);
        else {
            for (var e = !1; !e; ) {
                var k = this.data.shift();
                if (!k) {
                    return console.error("Error loading BVH: ", d),
                    void 0
                }
                switch (k) {
                case "ROOT":
                    null !== this.root && this.Cga();
                    this.root = this.q5(this.data);
                    this.root.position.copy(this.position);
                    this.root.scale.set(this.scale, this.scale, this.scale);
                    this.debug && this.Uea(this.nodes.length);
                    break;
                case "MOTION-DELTA":
                    this.Ywa = !0;
                case "MOTION":
                    this.data.shift(),
                    this.Yb = parseInt(this.data.shift(), 10),
                    this.data.shift(),
                    this.data.shift(),
                    this.Tp = parseFloat(this.data.shift()),
                    this.dh = Math.round(this.Tp / this.z8 - 1e-9),
                    e = !0
                }
            }
            this.Ll = this.root.clone();
            this.Ll.matrix = this.Ll.H;
            if (this.Ywa) {
                d = this.data;
                e = this.Yb;
                k = this.data.length / this.Yb;
                for (var l = 1; l < e; l++) {
                    let n = l * k;
                    for (var m = 0; m < k; m++)
                        d[n + m] = parseInt(d[n + m], 10) + parseInt(d[n + m - k], 10)
                }
            }
            this.startTime = null;
            this.o7();
            this.play = !0
        }
    },
    o7() {
        Ka.K[this.fileName] = {
            animation: {},
            data: this.data,
            channels: this.channels,
            nodes: this.nodes,
            root: this.root,
            Ll: this.Ll,
            Yb: this.Yb,
            Tp: this.Tp,
            dh: this.dh,
            loading: !1
        }
    },
    MCa() {
        var d = this.nodes.length
          , e = "";
        for (let k = 0; k < d; k++)
            e += this.nodes[k].name + " _ " + k + "\n",
            console.log(e)
    },
    Uea(d) {
        this.skeleton = new Ec;
        this.skeleton.scale.multiplyScalar(.08);
        this.bones = [];
        var e = new Zr(this.Eo,this.Eo,1);
        e.applyMatrix4((new fc).rn(0, 0, .5));
        for (let k = 0; k < d; k++) {
            let l = this.nodes[k];
            if ("Site" === l.name)
                continue;
            let m = new vc(e,this.material);
            m.castShadow = !1;
            m.rotation.order = "XYZ";
            m.name = l.name;
            this.skeleton.add(m);
            this.bones[k] = m
        }
        this.config.target.get().add(this.skeleton)
    },
    o9() {
        var d = this.nodes.length;
        for (let k = 0; k < d; k++) {
            let l = this.nodes[k]
              , m = this.bones[k];
            if ("Site" !== l.name && (m.OIa = !1,
            m.position.setFromMatrixPosition(l.H),
            l.children.length)) {
                var e = (new pa).setFromMatrixPosition(l.children[0].H);
                m.lookAt(e);
                "Head" === l.name ? m.scale.set(2 * this.Eo, 2 * this.Eo, vJ(m.position, e) * (1.5 * this.Eo)) : m.scale.set(this.Eo, this.Eo, vJ(m.position, e))
            }
        }
    },
    a9() {
        this.Xg[this.frame] = [];
        var d = this.Oy && this.Vg > 0 && this.ar
          , e = d ? this.frame % this.xA / this.xA : 0;
        for (let n = 0, q = this.nodes.length; n < q; n++) {
            var k = this.nodes[n]
              , l = k.name;
            let E = this.config.target.bones[l];
            if (!E)
                continue;
            if ("Site" === l)
                continue;
            if ("Hips" === l && !this.nh) {
                var m = this.A8.bones.indexOf(E);
                if (-1 === m)
                    throw Error("BVHReader: Cannot find hips in skeleton");
                m = -this.A8.boneInverses[m].elements[13];
                E.position.copy(k.position);
                E.position.y = (k.position.y - this.Xg.S2) / this.Xg.zla * m;
                E.matrix.setPosition(E.position)
            }
            m = k.rotation;
            let F = (new Xc).wi(m);
            this.Xg[this.frame].push({
                name: l,
                rotation: {
                    x: m.x,
                    y: m.y,
                    z: m.z
                },
                quaternion: F.clone(),
                position: {
                    x: E.position.x,
                    y: E.position.y,
                    z: E.position.z
                }
            });
            this.oh[l] ? this.ZZ(E, l, F) : d && (k = this.LO(l, e)) ? (nh.copy(F).slerp(k.quaternion, this.Vg),
            this.Zt(E, null, nh),
            E.JM = !0,
            E.MM = !0,
            "Hips" === l && !this.nh && k.position && (l = 1 - this.Vg,
            E.position.x = E.position.x * l + k.position.x * this.Vg,
            E.position.y = E.position.y * l + k.position.y * this.Vg,
            E.position.z = E.position.z * l + k.position.z * this.Vg,
            E.matrix.setPosition(E.position))) : this.Zt(E, m, F)
        }
    },
    hS(d, e) {
        var k = Ka.K[d.fileName];
        if (k && !k.loading)
            for (this.Oy = d.ki ? k.oQ : k.data,
            this.Ny = k.channels,
            this.GM = k.Yb,
            this.Vg = e,
            this.ar = {},
            this.hE = {},
            d = 0; d < this.Ny.length; d++)
                e = this.Ny[d].node.name,
                void 0 === this.ar[e] && (this.ar[e] = d,
                this.hE[e] = 0),
                this.hE[e]++
    },
    hN() {
        this.Ny = this.Oy = null;
        this.Vg = 0;
        this.hE = this.ar = null
    },
    JY(d, e) {
        var k = this.ar[d];
        if (void 0 === k)
            return null;
        var l = this.Ny;
        e = Math.max(1, e) % this.GM * l.length + k;
        var m = ""
          , n = 0
          , q = 0
          , E = 0
          , F = 0
          , H = 0
          , M = 0
          , O = !1;
        d = this.hE[d];
        for (let Q = 0; Q < d; Q++) {
            let R = l[k + Q]
              , S = parseFloat(this.Oy[e]);
            switch (R.TA) {
            case "Xr":
            case "Xrotation":
                m += "X";
                n = S * ij;
                break;
            case "Yr":
            case "Yrotation":
                m += "Y";
                q = S * ij;
                break;
            case "Zr":
            case "Zrotation":
                m += "Z";
                E = S * ij;
                break;
            case "Xp":
            case "Xposition":
                O = !0;
                F = (R.node.offset.x + S) / 100;
                break;
            case "Yp":
            case "Yposition":
                O = !0;
                H = (R.node.offset.y + S) / 100;
                break;
            case "Zp":
            case "Zposition":
                O = !0,
                M = (R.node.offset.z + S) / 100
            }
            e++
        }
        return {
            SH: m || "XYZ",
            RD: n,
            SD: q,
            TD: E,
            Lz: O,
            ag: F,
            kk: H,
            bg: M
        }
    },
    LO(d, e) {
        e *= this.GM;
        var k = Math.floor(e)
          , l = k + 1;
        e -= k;
        k = this.JY(d, k);
        if (!k)
            return null;
        if (e < .001)
            return ul.wi(ln.set(k.RD, k.SD, k.TD, k.SH, !1), !1),
            {
                quaternion: ul,
                position: k.Lz ? {
                    x: k.ag,
                    y: k.kk,
                    z: k.bg
                } : null
            };
        d = this.JY(d, l);
        if (!d)
            return ul.wi(ln.set(k.RD, k.SD, k.TD, k.SH, !1), !1),
            {
                quaternion: ul,
                position: k.Lz ? {
                    x: k.ag,
                    y: k.kk,
                    z: k.bg
                } : null
            };
        ul.wi(ln.set(k.RD, k.SD, k.TD, k.SH, !1), !1);
        cE.wi(ln.set(d.RD, d.SD, d.TD, d.SH, !1), !1);
        ul.slerp(cE, e);
        l = null;
        k.Lz && d.Lz ? l = {
            x: k.ag + (d.ag - k.ag) * e,
            y: k.kk + (d.kk - k.kk) * e,
            z: k.bg + (d.bg - k.bg) * e
        } : k.Lz && (l = {
            x: k.ag,
            y: k.kk,
            z: k.bg
        });
        return {
            quaternion: ul,
            position: l
        }
    },
    zh(d, e, k, l) {
        this.oh[d] || (this.oh[d] = new Xc);
        this.Fp[d] || (this.Fp[d] = new Ig);
        var m = this.Fp[d];
        m._x === e && m._y === k && m._z === l || (m.set(e, k, l),
        this.oh[d].Fl({
            _x: e,
            _y: k,
            _z: l
        }),
        this.lH[d] = 1)
    },
    aI(d, e, k) {
        k = void 0 === k ? 1 : k;
        this.oh[d] || (this.oh[d] = new Xc);
        this.oh[d].copy(e);
        this.lH[d] = k
    },
    os(d) {
        d.forEach(e => {
            this.oh[e] = void 0;
            this.Fp[e] = void 0;
            this.lH[e] = 0
        }
        )
    },
    Zt(d, e, k) {
        d.matrix.Kr(k, !1);
        d.JM = !0;
        d.MM = !0
    },
    ZZ(d, e, k) {
        var l = this.oh[e];
        l && (e = this.lH[e],
        1 === e ? d.matrix.Kr(l, !1) : (bE.copy(k).nF(l, e),
        d.matrix.Kr(bE, !1)),
        d.JM = !0,
        d.MM = !0)
    },
    Xna(d) {
        var e = Gu[d];
        e && e !== d && console.warn(`Animation bone "${d}" translated to "${e}"`);
        return e || d
    },
    q5(d) {
        var e = d.shift()
          , k = this.Xna(e);
        -1 !== k.indexOf(":") && (k = k.split(":")[1]);
        e = new Ec;
        e.name = k;
        "Hips" === e.name && (e.matrix = e.H);
        for (k = !1; !k; ) {
            var l = d.shift();
            if (!l) {
                return console.error("Error loading BVH: ", d),
                void 0
            }
            switch (l) {
            case "OFFSET":
            case "OFS":
                e.position.set(parseFloat(d.shift()), parseFloat(d.shift()), parseFloat(d.shift()));
                e.offset = new pa(0,0,1);
                break;
            case "CHANNELS":
            case "CH":
                l = parseInt(d.shift(), 10);
                for (let m = 0; l >= 0 ? m < l : m > l; l >= 0 ? m++ : m--)
                    this.channels.push({
                        node: e,
                        TA: d.shift()
                    });
                break;
            case "JOINT":
            case "JT":
            case "End":
                e.add(this.q5(d));
                break;
            case "}":
                k = !0
            }
        }
        this.nodes.push(e);
        return e
    },
    Cga() {
        if (this.nodes) {
            for (var d = 0; d < this.nodes.length; d++)
                this.nodes[d] = null;
            this.nodes.length = 0;
            if (this.bones.length > 0) {
                for (d = 0; d < this.bones.length; d++)
                    this.bones[d] && this.bones[d].geometry.dispose();
                this.bones.length = 0;
                this.target.scene.remove(this.skeleton)
            }
        }
    },
    M1(d, e) {
        this.Xg.SM || (this.Xg.SM = {});
        var k = e + "-" + d
          , l = this.Xg.SM[k];
        if (l)
            return l;
        var m = this.channels;
        l = !1;
        var n = ""
          , q = 1e-4
          , E = 1e-4
          , F = 1e-4
          , H = 1e-4
          , M = 1e-4
          , O = 1e-4
          , Q = !1;
        e = (0 === e ? this.Yb : e) % this.Yb * this.channels.length + m.findIndex(R => R.node.name === m[d].node.name);
        for (let R = d; R < d + 6; R++) {
            let S = m[R];
            l = "Hips" === S.node.name;
            switch (S.TA) {
            case "Xrotation":
            case "Xr":
                n += "X";
                q = parseFloat(this.data[e]) * ij;
                break;
            case "Yrotation":
            case "Yr":
                n += "Y";
                E = parseFloat(this.data[e]) * ij;
                break;
            case "Zrotation":
            case "Zr":
                n += "Z";
                F = parseFloat(this.data[e]) * ij;
                break;
            case "Xposition":
            case "Xp":
                Q = !0;
                l && (H = (S.node.offset.x + parseFloat(this.data[e])) / 100);
                break;
            case "Yposition":
            case "Yp":
                Q = !0;
                l && (M = (S.node.offset.y + parseFloat(this.data[e])) / 100);
                break;
            case "Zposition":
            case "Zp":
                Q = !0,
                l && (O = (S.node.offset.z + parseFloat(this.data[e])) / 100)
            }
            if (!0 === Q && (e + 1) % 6 === 0 || !1 === Q && (e + 1) % 3 === 0)
                return "XYZ" === n ? nh.Wta(q, E, F) : nh.wi(ln.set(q, E, F, n, !1), !1),
                l = {
                    position: Q ? {
                        x: H,
                        y: M,
                        z: O
                    } : null,
                    quaternion: {
                        _x: nh._x,
                        _y: nh._y,
                        _z: nh._z,
                        _w: nh._w
                    }
                },
                this.Xg.SM[k] = l;
            e++
        }
        return !1
    },
    sta() {
        var d = this.frame;
        this.frame = 0;
        this.UD(!0);
        this.frame = d;
        var e = 1 / 0;
        this.Ll.$();
        this.Ll.traverse(k => e = Math.min(e, k.H.elements[13] / 100));
        this.Xg.zla = this.Ll.position.y / 100 - e;
        this.Xg.S2 = this.Ll.position.y / 100
    },
    UD(d) {
        var e = Math.ceil(this.frame / this.dh)
          , k = !d && this.frame % this.dh;
        d || 1 !== Math.max(this.frame, 1) || (e = 1,
        k = !0);
        !this.Fe && e >= this.Yb && (e = this.Yb - 1,
        k = !1);
        var l = this.channels
          , m = e % this.Yb * this.channels.length
          , n = this.frame % this.dh / this.dh;
        for (let q = 0, E = l.length; q < E; q++) {
            let F = l[q].node;
            if (4 !== q) {
                if ((m + 1) % 3 === 0) {
                    let H = this.M1(q - q % 3, e);
                    H.position && F.position.copy(H.position);
                    if (k) {
                        let M = this.M1(q - q % 3, e - 1);
                        nh.copy(H.quaternion);
                        nh.nF(M.quaternion, 1 - n);
                        F.quaternion.copy(nh);
                        H.position && F.position.set(M.position.x + (H.position.x - M.position.x) * n, M.position.y + (H.position.y - M.position.y) * n, M.position.z + (H.position.z - M.position.z) * n)
                    } else
                        F.quaternion.copy(H.quaternion)
                }
                m++
            }
        }
        this.debug && this.bones.length > 0 && this.o9();
        !d && this.s4.length > 0 && this.a9()
    },
    vAa() {
        var d = this.channels
          , e = ""
          , k = 1e-4
          , l = 1e-4
          , m = 1e-4
          , n = Math.max(this.frame, 1) % this.Yb * this.channels.length;
        for (let E = 0, F = d.length; E < F; E++) {
            let H = d[E]
              , M = H.node;
            var q = "Hips" === M.name;
            switch (H.TA) {
            case "Xrotation":
            case "Xr":
                e += "X";
                k = parseFloat(this.data[n]) * ij;
                break;
            case "Yrotation":
            case "Yr":
                e += "Y";
                l = parseFloat(this.data[n]) * ij;
                break;
            case "Zrotation":
            case "Zr":
                e += "Z";
                m = parseFloat(this.data[n]) * ij;
                break;
            case "Xposition":
            case "Xp":
                q && (H.node.position.x = (H.node.offset.x + parseFloat(this.data[n])) / 100);
                break;
            case "Yposition":
            case "Yp":
                q && (H.node.position.y = (H.node.offset.y + parseFloat(this.data[n])) / 100);
                break;
            case "Zposition":
            case "Zp":
                q && (H.node.position.z = (H.node.offset.z + parseFloat(this.data[n])) / 100)
            }
            (n + 1) % 3 === 0 && (M.qua(ln.set(k, l, m, e)),
            M.Nl(),
            e = "");
            n++
        }
        this.debug && this.bones.length > 0 && this.o9();
        this.s4.length > 0 && this.a9()
    },
    hfa: function() {
        var d, e, k, l, m, n;
        return function() {
            d = this.Xg[this.frame];
            var q = this.Oy && this.Vg > 0 && this.ar
              , E = q ? this.frame % this.xA / this.xA : 0;
            m = 0;
            for (n = d.length; m < n; ++m) {
                e = d[m];
                k = e.name;
                l = this.config.target.bones[k];
                if (!l) {
                    console.warn("Bone missing:", k);
                    break
                }
                if (this.oh[k])
                    this.ZZ(l, k, e.quaternion);
                else if (q) {
                    var F = this.LO(k, E);
                    F ? (nh.copy(e.quaternion).slerp(F.quaternion, this.Vg),
                    this.Zt(l, null, nh)) : this.Zt(l, e.rotation, e.quaternion)
                } else
                    this.Zt(l, e.rotation, e.quaternion);
                if ("Hips" === k && !this.nh) {
                    if (q)
                        if ((F = this.LO(k, E)) && F.position) {
                            let H = 1 - this.Vg;
                            l.position.x = e.position.x * H + F.position.x * this.Vg;
                            l.position.y = e.position.y * H + F.position.y * this.Vg;
                            l.position.z = e.position.z * H + F.position.z * this.Vg
                        } else
                            l.position.copy(e.position);
                    else
                        l.position.copy(e.position);
                    l.matrix.setPosition(l.position)
                }
            }
        }
    }(),
    update() {
        if (this.play && this.loaded) {
            var d = this.Tp / this.dh;
            null === this.startTime && (this.startTime = Ka.time - this.mw * d * 1e3);
            var e = this.frame;
            this.frame = Math.round((Ka.time - this.startTime) / d / 1e3 * this.speed * this.o8) || 0;
            if (e !== this.frame) {
                if (this.frame >= this.xA) {
                    if (this.mb) {
                        this.mb.call();
                        this.mb = void 0;
                        return
                    }
                    if (!this.Fe)
                        return this.play = !1,
                        void 0;
                    this.frame = this.mw || 0,
                    this.startTime = Ka.time
                }
                (d = this.gb) && (d.e1 ? (this.frame + d.E1) % (d.e1 * this.dh) === 0 && Ra.K(Za.qe, {
                    target: null,
                    point: this.config.target.position,
                    gb: d.file,
                    volume: 1
                }) : d.b_ && this.frame + d.E1 === d.b_ * this.dh && Ra.K(Za.qe, {
                    target: null,
                    point: this.config.target.position,
                    gb: d.file,
                    volume: 1
                }));
                this.FS()
            }
        }
    },
    next() {
        this.play = !1;
        this.frame++;
        this.frame > this.Yb && (this.frame = this.mw || 0);
        this.UD()
    },
    ia() {
        this.play = !1;
        this.frame--;
        this.frame < (this.mw || 0) && (this.frame = this.Yb);
        this.UD()
    },
    FS() {
        void 0 === this.Xg.S2 && this.sta();
        this.Xg && this.Xg[this.frame] ? this.hfa() : this.UD()
    }
})