nl();
Bi();
dg();
wd();
Hd();
ws = new Xe;
Kj.prototype = Object.create(rf.prototype);
Kj.prototype.constructor = Kj;
Kj.prototype.update = function(d) {
    void 0 !== d && console.warn("THREE.BoxHelper: .update() has no longer arguments.");
    void 0 !== this.object && ws.zs(this.object);
    if (!ws.isEmpty()) {
        d = ws.min;
        var e = ws.max
          , k = this.geometry.attributes.position
          , l = k.array;
        l[0] = e.x;
        l[1] = e.y;
        l[2] = e.z;
        l[3] = d.x;
        l[4] = e.y;
        l[5] = e.z;
        l[6] = d.x;
        l[7] = d.y;
        l[8] = e.z;
        l[9] = e.x;
        l[10] = d.y;
        l[11] = e.z;
        l[12] = e.x;
        l[13] = e.y;
        l[14] = d.z;
        l[15] = d.x;
        l[16] = e.y;
        l[17] = d.z;
        l[18] = d.x;
        l[19] = d.y;
        l[20] = d.z;
        l[21] = e.x;
        l[22] = d.y;
        l[23] = d.z;
        k.needsUpdate = !0;
        this.geometry.La()
    }
}
;
Kj.prototype.zs = function(d) {
    this.object = d;
    this.update();
    return this
}
;
Kj.prototype.copy = function(d) {
    rf.prototype.copy.call(this, d);
    this.object = d.object;
    return this
}
;
Kj.prototype.clone = function() {
    return (new this.constructor).copy(this)
}