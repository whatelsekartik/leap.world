Object.assign(fY.prototype, {
    start: function() {
        this.oldTime = this.startTime = performance.now();
        this.elapsedTime = 0;
        this.running = !0
    },
    stop: function() {
        this.zka();
        this.autoStart = this.running = !1
    },
    zka: function() {
        this.getDelta();
        return this.elapsedTime
    },
    getDelta: function() {
        var d = 0;
        if (this.autoStart && !this.running)
            return this.start(),
            0;
        if (this.running) {
            var e = performance.now();
            d = (e - this.oldTime) / 1e3;
            this.oldTime = e;
            this.elapsedTime += d
        }
        return d
    }
})