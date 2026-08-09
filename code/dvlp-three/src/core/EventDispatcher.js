Object.assign(hg.prototype, {
    addEventListener: function(d, e) {
        void 0 === this._listeners && (this._listeners = {});
        var k = this._listeners;
        void 0 === k[d] && (k[d] = []);
        -1 === k[d].indexOf(e) && k[d].push(e)
    },
    Kz: function(d, e) {
        if (void 0 === this._listeners)
            return !1;
        var k = this._listeners;
        return void 0 !== k[d] && -1 !== k[d].indexOf(e)
    },
    removeEventListener: function(d, e) {
        void 0 !== this._listeners && (d = this._listeners[d],
        void 0 !== d) && (e = d.indexOf(e),
        -1 !== e) && d.splice(e, 1)
    },
    dispatchEvent: function(d) {
        if (void 0 !== this._listeners) {
            var e = this._listeners[d.type];
            if (void 0 !== e) {
                d.target = this;
                e = e.slice(0);
                for (var k = 0, l = e.length; k < l; k++)
                    e[k].call(this, d)
            }
        }
    }
})