Zc();
cg();
Qz.prototype = Object.assign(Object.create(Td.prototype), {
    constructor: Qz,
    C3: !0,
    update: function() {
        var d = this.image;
        d.readyState >= d.HAVE_CURRENT_DATA && (this.needsUpdate = !0)
    }
})