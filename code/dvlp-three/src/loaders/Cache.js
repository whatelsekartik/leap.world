gk = {
    enabled: !1,
    files: {},
    add: function(d, e) {
        !1 !== this.enabled && (this.files[d] = e)
    },
    get: function(d) {
        if (!1 !== this.enabled)
            return this.files[d]
    },
    remove: function(d) {
        delete this.files[d]
    },
    clear: function() {
        this.files = {}
    }
}