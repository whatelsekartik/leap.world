Zc();
Object.defineProperty(sq.prototype, "needsUpdate", {
    set: function(d) {
        !0 === d && this.version++
    }
});
Object.assign(sq.prototype, {
    RDa: !0,
    iH: function() {},
    sB: function(d) {
        this.usage = d;
        return this
    },
    copy: function(d) {
        this.array = new d.array.constructor(d.array);
        this.count = d.count;
        this.stride = d.stride;
        this.usage = d.usage;
        return this
    },
    bha: function(d, e, k) {
        d *= this.stride;
        k *= e.stride;
        for (var l = 0, m = this.stride; l < m; l++)
            this.array[d + l] = e.array[k + l];
        return this
    },
    set: function(d, e) {
        void 0 === e && (e = 0);
        this.array.set(d, e);
        return this
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    Fpa: function(d) {
        this.iH = d;
        return this
    }
})