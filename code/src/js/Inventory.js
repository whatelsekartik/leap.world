Mc();
ie();
VS();
nk = class {
    constructor(d) {
        this.items = [];
        this.Jb = null;
        this.parent = d.parent;
        Object.seal(this)
    }
}
;
nk.prototype.destroy = function() {
    this.CB(null)
}
;
nk.prototype.CB = function(d, e) {
    false;
    d !== this.Jb && (null !== this.Jb && this.Jb.Zy(),
    this.Jb = d,
    null !== this.Jb && this.Jb.activate(),
    e || (e = this.Jb && this.Jb.Hr,
    Ra.emit(Za.h3, this.items.indexOf(d), e, this.parent.player.Ga)))
}
;
nk.prototype.sync = function(d) {
    d.forEach(e => {
        var k = this;
        return my(function*() {
            var l = k.items.find(m => m.id === e.id);
            if (l)
                Object.keys(e).forEach(m => l[m] = e[m]);
            else {
                let m = new (yield NY(e.id))(e);
                k.Xt(m).CB(m)
            }
        })
    }
    );
    this.items.filter(e => !d.find(k => k.id === e.id)).forEach(e => {
        this.removeItem(e)
    }
    );
    this.Jb && this.Jb.refresh()
}
;
nk.prototype.oj = function(d, e) {
    (d = this.items[d]) && this.CB(d, e)
}
;
nk.prototype.bwa = function() {
    var d = this.items.indexOf(this.Jb);
    d < 0 || d >= 10 || !this.items[d + 1] ? this.oj(0) : this.oj(d + 1)
}
;
nk.prototype.Xt = function(d) {
    d.parent = this;
    this.items.push(d);
    return this
}
;
nk.prototype.removeItem = function(d) {
    var e = this.items.findIndex(k => k.id === d.id);
    -1 !== e && (this.items[e] === this.Jb && this.CB(null),
    this.items.splice(e, 1));
    return this
}