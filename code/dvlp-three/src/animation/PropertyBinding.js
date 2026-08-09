HR = RegExp("[\\[\\]\\.:\\/]", "g");
IR = /((?:WC+[\/:])*)/.source.replace("WC", "[^\\[\\]\\.:\\/]");
JR = /(WCOD+)?/.source.replace("WCOD", "[^\\[\\]:\\/]");
KR = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", "[^\\[\\]\\.:\\/]");
LR = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", "[^\\[\\]\\.:\\/]");
MR = new RegExp("^" + IR + JR + KR + LR + "$");
NR = ["material", "materials", "bones"];
Object.assign(gJ.prototype, {
    bp: function(d, e) {
        this.bind();
        var k = this.Kf[this.AD.ak];
        void 0 !== k && k.bp(d, e)
    },
    setValue: function(d, e) {
        for (var k = this.Kf, l = this.AD.ak, m = k.length; l !== m; ++l)
            k[l].setValue(d, e)
    },
    bind: function() {
        for (var d = this.Kf, e = this.AD.ak, k = d.length; e !== k; ++e)
            d[e].bind()
    },
    U8: function() {
        for (var d = this.Kf, e = this.AD.ak, k = d.length; e !== k; ++e)
            d[e].U8()
    }
});
Object.assign(vg, {
    Vl: gJ,
    create: function(d, e, k) {
        return new (d && d.Yla ? vg.Vl : vg)(d,e,k)
    },
    rta: function(d) {
        return d.replace(/\s/g, "_").replace(HR, "")
    },
    s5: function(d) {
        var e = MR.exec(d);
        if (!e)
            throw Error("PropertyBinding: Cannot parse trackName: " + d);
        e = {
            nodeName: e[2],
            N4: e[3],
            qpa: e[4],
            propertyName: e[5],
            Nv: e[6]
        };
        var k = e.nodeName && e.nodeName.lastIndexOf(".");
        if (void 0 !== k && -1 !== k) {
            var l = e.nodeName.substring(k + 1);
            -1 !== NR.indexOf(l) && (e.nodeName = e.nodeName.substring(0, k),
            e.N4 = l)
        }
        if (null === e.propertyName || 0 === e.propertyName.length)
            throw Error("PropertyBinding: can not parse propertyName from trackName: " + d);
        return e
    },
    w1: function(d, e) {
        if (!e || "" === e || "." === e || -1 === e || e === d.name || e === d.uuid)
            return d;
        if (d.skeleton) {
            var k = d.skeleton.pka(e);
            if (void 0 !== k)
                return k
        }
        if (d.children) {
            var l = function(m) {
                for (var n = 0; n < m.length; n++) {
                    var q = m[n];
                    if (q.name === e || q.uuid === e || (q = l(q.children)))
                        return q
                }
                return null
            };
            if (d = l(d.children))
                return d
        }
        return null
    }
});
Object.assign(vg.prototype, {
    nca: function() {},
    Uda: function() {},
    YB: {
        x$: 0,
        H$: 1,
        N9: 2,
        Q$: 3
    },
    UJ: {
        xJ: 0,
        jaa: 1,
        eaa: 2
    },
    P$: [function(d, e) {
        d[e] = this.node[this.propertyName]
    }
    , function(d, e) {
        for (var k = this.wh, l = 0, m = k.length; l !== m; ++l)
            d[e++] = k[l]
    }
    , function(d, e) {
        d[e] = this.wh[this.Nv]
    }
    , function(d, e) {
        this.wh.toArray(d, e)
    }
    ],
    Oaa: [[function(d, e) {
        this.xk[this.propertyName] = d[e]
    }
    , function(d, e) {
        this.xk[this.propertyName] = d[e];
        this.xk.needsUpdate = !0
    }
    , function(d, e) {
        this.xk[this.propertyName] = d[e];
        this.xk.qA = !0
    }
    ], [function(d, e) {
        for (var k = this.wh, l = 0, m = k.length; l !== m; ++l)
            k[l] = d[e++]
    }
    , function(d, e) {
        for (var k = this.wh, l = 0, m = k.length; l !== m; ++l)
            k[l] = d[e++];
        this.xk.needsUpdate = !0
    }
    , function(d, e) {
        for (var k = this.wh, l = 0, m = k.length; l !== m; ++l)
            k[l] = d[e++];
        this.xk.qA = !0
    }
    ], [function(d, e) {
        this.wh[this.Nv] = d[e]
    }
    , function(d, e) {
        this.wh[this.Nv] = d[e];
        this.xk.needsUpdate = !0
    }
    , function(d, e) {
        this.wh[this.Nv] = d[e];
        this.xk.qA = !0
    }
    ], [function(d, e) {
        this.wh.fromArray(d, e)
    }
    , function(d, e) {
        this.wh.fromArray(d, e);
        this.xk.needsUpdate = !0
    }
    , function(d, e) {
        this.wh.fromArray(d, e);
        this.xk.qA = !0
    }
    ]],
    bp: function(d, e) {
        this.bind();
        this.bp(d, e)
    },
    setValue: function(d, e) {
        this.bind();
        this.setValue(d, e)
    },
    bind: function() {
        var d = this.node
          , e = this.aR
          , k = e.N4
          , l = e.propertyName
          , m = e.Nv;
        d || (this.node = d = vg.w1(this.ZR, e.nodeName) || this.ZR);
        this.bp = this.nca;
        this.setValue = this.Uda;
        if (d) {
            if (k) {
                var n = e.qpa;
                switch (k) {
                case "materials":
                    if (!d.material) {
                        return console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this),
                        void 0
                    }
                    if (!d.material.materials) {
                        return console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this),
                        void 0
                    }
                    d = d.material.materials;
                    break;
                case "bones":
                    if (!d.skeleton) {
                        return console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this),
                        void 0
                    }
                    d = d.skeleton.bones;
                    for (k = 0; k < d.length; k++)
                        if (d[k].name === n) {
                            n = k;
                            break
                        }
                    break;
                default:
                    if (void 0 === d[k]) {
                        return console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this),
                        void 0
                    }
                    d = d[k]
                }
                if (void 0 !== n) {
                    if (void 0 === d[n]) {
                        return console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, d),
                        void 0
                    }
                    d = d[n]
                }
            }
            n = d[l];
            if (void 0 === n)
                console.error("THREE.PropertyBinding: Trying to update property for track: " + e.nodeName + "." + l + " but it wasn't found.", d);
            else {
                e = this.UJ.xJ;
                this.xk = d;
                void 0 !== d.needsUpdate ? e = this.UJ.jaa : void 0 !== d.qA && (e = this.UJ.eaa);
                k = this.YB.x$;
                if (void 0 !== m) {
                    if ("morphTargetInfluences" === l) {
                        if (!d.geometry) {
                            return console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this),
                            void 0
                        }
                        if (!d.geometry.isBufferGeometry)
                            return console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.", this),
                            void 0;
                        if (!d.geometry.morphAttributes) {
                            return console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this),
                            void 0
                        }
                        void 0 !== d.morphTargetDictionary[m] && (m = d.morphTargetDictionary[m])
                    }
                    k = this.YB.N9;
                    this.wh = n;
                    this.Nv = m
                } else
                    void 0 !== n.fromArray && void 0 !== n.toArray ? (k = this.YB.Q$,
                    this.wh = n) : Array.isArray(n) ? (k = this.YB.H$,
                    this.wh = n) : this.propertyName = l;
                this.bp = this.P$[k];
                this.setValue = this.Oaa[k][e]
            }
        } else
            console.error("THREE.PropertyBinding: Trying to update node for track: " + this.path + " but it wasn't found.")
    },
    U8: function() {
        this.node = null;
        this.bp = this.oca;
        this.setValue = this.Vda
    }
});
Object.assign(vg.prototype, {
    oca: vg.prototype.bp,
    Vda: vg.prototype.setValue
})