bk();
Zc();
we();
Gd();
Qf();
ON();
sG = 0;
Td.q$ = void 0;
Td.r$ = Wo;
Td.prototype = Object.assign({}, hg.prototype, {
    constructor: Td,
    isTexture: !0,
    m0: 0,
    Na: function() {
        var d = this.offset.x + this.offset.y + this.repeat.x + this.repeat.y + this.rotation + this.center.x + this.center.y;
        this.m0 !== d && (this.m0 = d,
        this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y))
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    copy: function(d) {
        this.name = d.name;
        this.image = d.image;
        this.mipmaps = d.mipmaps.slice(0);
        this.mapping = d.mapping;
        this.wrapS = d.wrapS;
        this.wrapT = d.wrapT;
        this.magFilter = d.magFilter;
        this.minFilter = d.minFilter;
        this.anisotropy = d.anisotropy;
        this.format = d.format;
        this.gi = d.gi;
        this.type = d.type;
        this.offset.copy(d.offset);
        this.repeat.copy(d.repeat);
        this.center.copy(d.center);
        this.rotation = d.rotation;
        this.matrixAutoUpdate = d.matrixAutoUpdate;
        this.matrix.copy(d.matrix);
        this.generateMipmaps = d.generateMipmaps;
        this.premultiplyAlpha = d.premultiplyAlpha;
        this.flipY = d.flipY;
        this.unpackAlignment = d.unpackAlignment;
        this.encoding = d.encoding;
        return this
    },
    toJSON: function(d) {
        var e = void 0 === d || "string" === typeof d;
        if (!e && void 0 !== d.textures[this.uuid])
            return d.textures[this.uuid];
        var k = {
            metadata: {
                version: 4.5,
                type: "Texture",
                generator: "Texture.toJSON"
            },
            uuid: this.uuid,
            name: this.name,
            mapping: this.mapping,
            repeat: [this.repeat.x, this.repeat.y],
            offset: [this.offset.x, this.offset.y],
            center: [this.center.x, this.center.y],
            rotation: this.rotation,
            wrap: [this.wrapS, this.wrapT],
            format: this.format,
            type: this.type,
            encoding: this.encoding,
            minFilter: this.minFilter,
            magFilter: this.magFilter,
            anisotropy: this.anisotropy,
            flipY: this.flipY,
            premultiplyAlpha: this.premultiplyAlpha,
            unpackAlignment: this.unpackAlignment
        };
        if (void 0 !== this.image) {
            var l = this.image;
            void 0 === l.uuid && (l.uuid = Tc.bi());
            if (!e && void 0 === d.images[l.uuid]) {
                if (Array.isArray(l)) {
                    var m = [];
                    for (var n = 0, q = l.length; n < q; n++)
                        m.push(AC.O1(l[n]))
                } else
                    m = AC.O1(l);
                d.images[l.uuid] = {
                    uuid: l.uuid,
                    url: m
                }
            }
            k.image = l.uuid
        }
        e || (d.textures[this.uuid] = k);
        return k
    },
    dispose: function() {
        this.dispatchEvent({
            type: "dispose"
        })
    },
    nIa: function(d) {
        if (this.mapping !== Wo)
            return d;
        d.applyMatrix3(this.matrix);
        if (d.x < 0 || d.x > 1)
            switch (this.wrapS) {
            case Me:
                d.x = d.x - Math.floor(d.x);
                break;
            case Jf:
                d.x = d.x < 0 ? 0 : 1;
                break;
            case Zn:
                d.x = 1 === Math.abs(Math.floor(d.x) % 2) ? Math.ceil(d.x) - d.x : d.x - Math.floor(d.x)
            }
        if (d.y < 0 || d.y > 1)
            switch (this.wrapT) {
            case Me:
                d.y = d.y - Math.floor(d.y);
                break;
            case Jf:
                d.y = d.y < 0 ? 0 : 1;
                break;
            case Zn:
                d.y = 1 === Math.abs(Math.floor(d.y) % 2) ? Math.ceil(d.y) - d.y : d.y - Math.floor(d.y)
            }
        this.flipY && (d.y = 1 - d.y);
        return d
    }
});
Object.defineProperty(Td.prototype, "needsUpdate", {
    set: function(d) {
        !0 === d && (this.version++,
        this.pg = null)
    }
})