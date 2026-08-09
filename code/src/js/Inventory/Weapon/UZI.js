Ac();
Gs();
ux = class extends rd {
    constructor(d) {
        super(_.defaults({}, d, {
            label: "UZI",
            Wy: 90,
            hr: 50,
            totalAmmo: 0,
            range: 100
        }));
        this.label = this.config.label;
        this.WF.set(-.09, -.015, .03);
        this.XF.set(Math.PI / 2, -Math.PI / 2, 0);
        Object.seal(this)
    }
}
;
ux.prototype.Zg = function() {
    this.weapon || (this.weapon = Ka.meshes["e8d99796ac1755bf-gun.glb"].gun.clone(),
    this.DI());
    rd.prototype.Zg.call(this);
    return this
}