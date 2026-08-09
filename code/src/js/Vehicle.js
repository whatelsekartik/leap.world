Bs();
oc();
qp();
Md();
Mc();
ie();
Jh = class extends He {
    constructor(d) {
        super(d);
        var e = {
            seats: d.seats || [],
            flying: d.flying || !1,
            showOccupants: void 0 === d.showOccupants || d.showOccupants,
            vehicleType: d.vehicleType || "CAR",
            eb: d.eb ? Array.from(d.eb) : Array(60),
            physicsData: {},
            oF: this.A(),
            Jva: [],
            Xqa: []
        };
        Object.keys(e).forEach(k => {
            this[k] = (void 0 !== this[k] ? this : e)[k]
        }
        );
        Object.getPrototypeOf(this) === Jh.prototype && Object.seal(this)
    }
}
;
Jh.prototype.init = function() {
    return !1 !== He.prototype.init.call(this)
}
;
nE = ["hp", "seats"];
Jh.prototype.Sr = function(d, e) {
    var k = !0 === d.force;
    for (let n = 0, q = nE.length; n < q; n++) {
        var l = nE[n];
        this.pF(l, d[l], k, this.oF[l])
    }
    k || e || !d.physicsData || this.i9(d.physicsData);
    if (k && void 0 !== d.position && void 0 !== d.rotation) {
        e = Ra;
        var m = d.rotation;
        k = Math.cos(m.x / 2);
        l = Math.cos(m.y / 2);
        let n = Math.cos(m.z / 2)
          , q = Math.sin(m.x / 2)
          , E = Math.sin(m.y / 2);
        m = Math.sin(m.z / 2);
        e.A.call(e, Za.physics, {
            tell: "positionCar",
            id: this.carId,
            pos: [d.position.x, d.position.y, d.position.z],
            rot: [q * l * n + k * E * m, k * E * n - q * l * m, k * l * m + q * E * n, k * l * n - q * E * m]
        });
        Ra.A(Za.physics, {
            tell: "updateDriving",
            carId: this.carId,
            keys: {
                forward: !1,
                backwards: !1,
                steerLeft: !1,
                steerRight: !1,
                increase: !1,
                decrease: !1,
                turnLeft: !1,
                turnRight: !0,
                handbrake: !0
            }
        })
    }
}
;
Jh.prototype.pF = function(d, e, k, l) {
    void 0 === e || !k && e === this[d] || (l ? l.call(this, e, k) : this[d] = e)
}
;
Jh.prototype.A = function() {
    return {
        hp: this.Ewa,
        seats: this.Nwa,
        physicsData: d => this.i9(d)
    }
}
;
Jh.prototype.ci = function() {
    if (!this.alive)
        return this;
    Ra.A(Za.FQ, this);
    return this
}
;
Jh.prototype.Ewa = function(d) {
    !1 === this.alive && d >= 10 ? this.Lsa() : this.alive && d < 10 && this.destroy();
    this.sc.hp.value = d;
    return this
}
;
Jh.prototype.Nwa = function(d) {
    for (let e = 0, k = Math.max(d.length, this.seats.length); e < k; e++)
        (d[e] || this.seats[e]) && (this.seats[e] = !d[e] && this.seats[e] ? null : d[e]);
    return this
}
;
Jh.prototype.Oja = function() {
    Object.keys(this.physicsData).length && Ra.A(Za.physics, {
        tell: "updateCarStateForce",
        id: this.carId,
        physicsData: this.config.physicsData
    })
}
;
Jh.prototype.i9 = function(d) {
    Ra.A(Za.physics, {
        tell: "updateCarState",
        id: this.carId,
        physicsData: d
    })
}
;
nS = new pa;
oE = new pa;
Jh.prototype.xka = function(d, e, k) {
    if (!(d > 0 < this.cc.length))
        throw Error("Invalid door index provided");
    var l = this.cc[d];
    d = l.Zj(new pa(0,0,l.geometry.boundingBox.min.z));
    oE.set(2.5, 0, l.geometry.boundingBox.min.z + 1);
    l = nS.subVectors(l.Zj(oE), d).normalize();
    JY({
        items: e,
        bbox: !0
    }, {
        items: "collidersAndChildren",
        bbox: !1
    }, d, l, 1.5, k, !0)
}