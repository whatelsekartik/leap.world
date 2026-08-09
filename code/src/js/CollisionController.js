oc();
Mc();
ie();
Ac();
lS();
QA = !0;
mS = class {
    constructor() {
        this.C = [];
        this.D = [];
        this.J = [];
        this.uB = !1;
        Ra.B(Za.OD, d => {
            (Array.isArray(d) ? d : [d]).forEach(e => {
                this.J.push(e);
                this.uB && this.D.push(e)
            }
            );
            this.uB && (Array.isArray(d) ? this.N(d) : this.append(d, !0))
        }
        );
        Ra.B(Za.FM, d => {
            Ka.A.threeWorker.parseObject({
                url: d[0],
                assetConfig: d[1],
                type: d[2],
                buffer: d[3]
            }, () => {}
            , [d[3]])
        }
        );
        Ra.B(Za.M4, d => {
            Ka.A.threeWorker.parseObject({
                url: d[0],
                assetConfig: d[1],
                type: d[2],
                buffer: d[3]
            }, () => {}
            )
        }
        )
    }
    Yka() {
        return this.B ? this.B[7] : 0
    }
    Wla() {
        return !!this.B && 1 === this.B[8]
    }
    nka() {
        return {
            x: this.B[9],
            y: this.B[10],
            z: this.B[11]
        }
    }
    tua(d, e) {
        this.B && (this.B[1] = d.x,
        this.B[2] = d.y,
        this.B[3] = d.z,
        this.B[4] = e.x,
        this.B[5] = e.y,
        this.B[6] = e.z)
    }
    add(d) {
        this.C.push(d)
    }
    remove(d) {
        d = this.C.indexOf(d);
        -1 !== d && this.C.splice(d, 1)
    }
    setup() {
        if ("undefined" !== typeof SharedArrayBuffer) {
            let d = new SharedArrayBuffer(72);
            Ka.A.threeWorker.initSAB({
                buffer: d
            });
            this.B = new Float32Array(d);
            Ka.B = this.B
        }
        this.uB = !0;
        this.sync()
    }
    append(d, e) {
        d = e ? d : Tu([d], []);
        this.A(Array.isArray(d) ? d[0] : d, e);
        this.K(d)
    }
    N(d) {
        d.forEach(e => this.A(e, !0));
        this.K(d)
    }
    K(d) {
        Ka.A.threeWorker.storeItems({
            appendToCollection: !0,
            collectionName: "colliders",
            items: Array.isArray(d) ? d : [d]
        }, () => {}
        )
    }
    A(d, e) {
        d.collections = ["colliders"];
        d.heightMapData || d.collections.push("collidersAndChildren");
        e && !d.heightMapData && d.collections.push("surfaceColliders")
    }
    sync() {
        this.D = Tu(this.C, []);
        this.D.forEach(e => this.A(e, !0));
        var d = Tu(this.C.map(e => e.children).filter(e => e && e.length), []);
        d.forEach(e => this.A(e, !1));
        this.J.forEach(e => this.A(e, !0));
        d = this.D.concat(d).concat(this.J);
        Ka.A.threeWorker.storeItems({
            collectionName: "colliders",
            items: d
        }, () => {}
        )
    }
    tna() {
        function d() {
            if (e) {
                var k = Object.keys(Ka.T).length;
                Ka.A.threeWorker.loadBVHCache({
                    BVHData: Ka.T
                }, () => {
                    false
                }
                );
                Ka.T = {}
            }
        }
        var e = !1;
        Ra.once(Za.F8, () => {
            e = !0;
            d()
        }
        );
        Ra.on(Za.Qy, d)
    }
}
;
Bm = new ri