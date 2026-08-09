Object.assign(tG.prototype, {
    set: function(d) {
        this.mask = 1 << d | 0
    },
    enable: function(d) {
        this.mask |= 1 << d | 0
    },
    NBa: function() {
        this.mask = -1
    },
    toggle: function(d) {
        this.mask ^= 1 << d | 0
    },
    disable: function(d) {
        this.mask &= ~(1 << d | 0)
    },
    BBa: function() {
        this.mask = 0
    },
    test: function(d) {
        return 0 !== (this.mask & d.mask)
    }
})