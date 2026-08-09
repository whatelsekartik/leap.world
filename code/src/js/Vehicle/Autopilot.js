Mc();
ie();
BS = class {
    constructor(d) {
        this.vehicle = d;
        this.active = !1
    }
    Sia(d, e) {
        if (d && d.length) {
            this.vehicle.OS(!0);
            var k = this.vehicle.carId
              , l = d[0]
              , m = d.length > 1 ? d[1] : e;
            m = Math.atan2(m.x - l.x, m.z - l.z);
            var n = 37.5 / 3.6
              , q = Math.sin(m) * n;
            n *= Math.cos(m);
            Ra.A(Za.physics, {
                tell: "clearWaypoints",
                id: k
            });
            Ra.A(Za.physics, {
                tell: "positionCar",
                id: k,
                pos: [l.x, l.y + 1, l.z],
                rot: [0, Math.sin(m / 2), 0, Math.cos(m / 2)],
                velocity: [q, 0, n]
            });
            for (l = 1; l < d.length; l++)
                m = d[l],
                Ra.A(Za.physics, {
                    tell: "setWaypoint",
                    id: k,
                    pos: [m.x, m.y + 1, m.z]
                });
            Ra.A(Za.physics, {
                tell: "setWaypoint",
                id: k,
                pos: [e.x, e.y + 1, e.z]
            });
            this.active = !0
        }
    }
    stop() {
        this.active && (Ra.A(Za.physics, {
            tell: "clearWaypoints",
            id: this.vehicle.carId
        }),
        this.active = !1)
    }
}