Jw();
Oc();
Bi();
Rd();
dg();
Hd();
wd();
Sq = new pa;
ef = new jg;
Bu.prototype = Object.create(rf.prototype);
Bu.prototype.constructor = Bu;
Bu.prototype.update = function() {
    var d = this.geometry
      , e = this.Hqa;
    ef.mk.copy(this.fa.mk);
    sf("c", e, d, ef, 0, 0, -1);
    sf("t", e, d, ef, 0, 0, 1);
    sf("n1", e, d, ef, -1, -1, -1);
    sf("n2", e, d, ef, 1, -1, -1);
    sf("n3", e, d, ef, -1, 1, -1);
    sf("n4", e, d, ef, 1, 1, -1);
    sf("f1", e, d, ef, -1, -1, 1);
    sf("f2", e, d, ef, 1, -1, 1);
    sf("f3", e, d, ef, -1, 1, 1);
    sf("f4", e, d, ef, 1, 1, 1);
    sf("u1", e, d, ef, .7, 1.1, -1);
    sf("u2", e, d, ef, -.7, 1.1, -1);
    sf("u3", e, d, ef, 0, 2, -1);
    sf("cf1", e, d, ef, -1, 0, 1);
    sf("cf2", e, d, ef, 1, 0, 1);
    sf("cf3", e, d, ef, 0, -1, 1);
    sf("cf4", e, d, ef, 0, 1, 1);
    sf("cn1", e, d, ef, -1, 0, -1);
    sf("cn2", e, d, ef, 1, 0, -1);
    sf("cn3", e, d, ef, 0, -1, -1);
    sf("cn4", e, d, ef, 0, 1, -1);
    d.getAttribute("position").needsUpdate = !0
}