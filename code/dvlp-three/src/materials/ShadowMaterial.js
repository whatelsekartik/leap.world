Bg();
Rd();
no.prototype = Object.create(od.prototype);
no.prototype.constructor = no;
no.prototype.z3 = !0;
no.prototype.copy = function(d) {
    od.prototype.copy.call(this, d);
    this.color.copy(d.color);
    return this
}