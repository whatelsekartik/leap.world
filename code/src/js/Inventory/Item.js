hE();
qh = class extends As {
    constructor(d) {
        super();
        this.config = _.defaults({}, this.config, d, {
            id: 0,
            label: "generic",
            type: "generic",
            parent: null,
            disabled: !1
        });
        this.id = this.config.id;
        this.disabled = this.config.disabled;
        this.parent = null;
        this.type = this.config.type
    }
}
;
qh.prototype.activate = function() {
    glog("game", "Activated item " + this.config.label);
    return this
}
;
qh.prototype.Zy = function(d) {
    glog("game", "Dectivated item " + this.config.label);
    d instanceof qh && d.activate()
}
;
qh.prototype.qI = function() {}
;
qh.prototype.sI = function() {}