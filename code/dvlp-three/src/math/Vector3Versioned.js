Oc();
Object.assign(Hn.prototype, pa.prototype);
Object.defineProperties(Hn.prototype, {
    x: {
        get: function() {
            return this._x
        },
        set: function(d) {
            d = Math.round(1e3 * d) / 1e3;
            1 !== d && Math.abs(1 - d) < .001 && (d = 1);
            d !== this._x && (this._x = d,
            this.incrementVersion())
        }
    },
    y: {
        get: function() {
            return this._y
        },
        set: function(d) {
            d = Math.round(1e3 * d) / 1e3;
            1 !== d && Math.abs(1 - d) < .001 && (d = 1);
            d !== this._y && (this._y = d,
            this.incrementVersion())
        }
    },
    z: {
        get: function() {
            return this._z
        },
        set: function(d) {
            d = Math.round(1e3 * d) / 1e3;
            1 !== d && Math.abs(1 - d) < .001 && (d = 1);
            d !== this._z && (this._z = d,
            this.incrementVersion())
        }
    }
});
Object.assign(Hn.prototype, {
    isVector3: !0,
    Ima: !0,
    set: function(d, e, k) {
        if (d === this._x && e === this._y && k === this._z)
            return this;
        this.rua(d, e, k);
        this.incrementVersion();
        return this
    },
    rua(d, e, k) {
        1 !== d && Math.abs(1 - d) < .001 ? this._x = 1 : this._x = d;
        1 !== e && Math.abs(1 - e) < .001 ? this._y = 1 : this._y = e;
        1 !== k && Math.abs(1 - k) < .001 ? this._z = 1 : this._z = k;
        return this
    },
    incrementVersion: function() {
        this.rA = Math.max(Math.abs(this.x), Math.abs(this.y), Math.abs(this.z));
        this.version = (this.version + 1) % 100;
        this.LB = 1 !== this._x || 1 !== this._y || 1 !== this._z
    },
    clone: function() {
        return new this.constructor(this.x,this.y,this.z)
    }
})