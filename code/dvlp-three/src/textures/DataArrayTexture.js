cg();
Zc();
No = class extends Td {
    constructor(d, e, k, l) {
        d = void 0 === d ? null : d;
        e = void 0 === e ? 1 : e;
        k = void 0 === k ? 1 : k;
        l = void 0 === l ? 1 : l;
        super(null);
        this.bG = !0;
        this.image = {
            data: d,
            width: e,
            height: k,
            depth: l
        };
        this.minFilter = this.magFilter = Ee;
        this.QT = Jf;
        this.flipY = this.generateMipmaps = !1;
        this.unpackAlignment = 1
    }
}