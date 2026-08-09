Oc();
wd();
pl = new pa;
Object.defineProperties(ao.prototype, {
    count: {
        get: function() {
            return this.data.count
        }
    },
    array: {
        get: function() {
            return this.data.array
        }
    }
});
Object.assign(ao.prototype, {
    fG: !0,
    applyMatrix4: function(d) {
        for (var e = 0, k = this.data.count; e < k; e++)
            pl.x = this.Gb(e),
            pl.y = this.Ym(e),
            pl.z = this.cp(e),
            pl.applyMatrix4(d),
            this.Yp(e, pl.x, pl.y, pl.z);
        return this
    },
    setX: function(d, e) {
        this.data.array[d * this.data.stride + this.offset] = e;
        return this
    },
    setY: function(d, e) {
        this.data.array[d * this.data.stride + this.offset + 1] = e;
        return this
    },
    setZ: function(d, e) {
        this.data.array[d * this.data.stride + this.offset + 2] = e;
        return this
    },
    sS: function(d, e) {
        this.data.array[d * this.data.stride + this.offset + 3] = e;
        return this
    },
    Gb: function(d) {
        return this.data.array[d * this.data.stride + this.offset]
    },
    Ym: function(d) {
        return this.data.array[d * this.data.stride + this.offset + 1]
    },
    cp: function(d) {
        return this.data.array[d * this.data.stride + this.offset + 2]
    },
    i2: function(d) {
        return this.data.array[d * this.data.stride + this.offset + 3]
    },
    oHa: function(d, e, k) {
        d = d * this.data.stride + this.offset;
        this.data.array[d + 0] = e;
        this.data.array[d + 1] = k;
        return this
    },
    Yp: function(d, e, k, l) {
        d = d * this.data.stride + this.offset;
        this.data.array[d + 0] = e;
        this.data.array[d + 1] = k;
        this.data.array[d + 2] = l;
        return this
    },
    pHa: function(d, e, k, l, m) {
        d = d * this.data.stride + this.offset;
        this.data.array[d + 0] = e;
        this.data.array[d + 1] = k;
        this.data.array[d + 2] = l;
        this.data.array[d + 3] = m;
        return this
    },
    clone: function() {
        console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");
        for (var d = [], e = 0; e < this.count; e++)
            for (var k = e * this.data.stride + this.offset, l = 0; l < this.itemSize; l++)
                d.push(this.data.array[k + l]);
        return new mc(new this.array.constructor(d),this.itemSize,this.normalized)
    },
    toJSON: function() {
        console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");
        for (var d = [], e = 0; e < this.count; e++)
            for (var k = e * this.data.stride + this.offset, l = 0; l < this.itemSize; l++)
                d.push(this.data.array[k + l]);
        return {
            itemSize: this.itemSize,
            type: this.array.constructor.name,
            array: d,
            normalized: this.normalized
        }
    }
})