Eg();
fj();
YQ();
Pq.prototype = Object.create(vc.prototype);
Pq.prototype.constructor = Pq;
Pq.prototype.dispose = function() {
    this.geometry.dispose();
    this.material.dispose()
}
;
Pq.prototype.update = function() {
    void 0 !== this.color ? this.material.color.set(this.color) : this.material.color.copy(this.Ba.color)
}