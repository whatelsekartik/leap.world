Qf();
Se();
je();
Oc();
Gd();
$i();
jg.prototype = Object.assign(Object.create(Ec.prototype), {
    constructor: jg,
    pP: !0,
    copy: function(d, e) {
        Ec.prototype.copy.call(this, d, e);
        this.matrixWorldInverse.copy(d.matrixWorldInverse);
        this.ks.Ef(this.matrixWorldInverse);
        this.projectionMatrix.copy(d.projectionMatrix);
        this.mk.copy(d.mk);
        return this
    },
    getWorldDirection: function(d) {
        var e = this.H.elements;
        return d.set(-e[8], -e[9], -e[10]).normalize()
    },
    $: function(d) {
        Ec.prototype.$.call(this, d);
        this.matrixWorldInverse.PO(this.H);
        this.ks.Ef(this.matrixWorldInverse)
    },
    Mn: function(d, e) {
        Ec.prototype.Mn.call(this, d, e);
        this.matrixWorldInverse.PO(this.H);
        this.ks.Ef(this.matrixWorldInverse)
    },
    clone: function() {
        return (new this.constructor).copy(this)
    }
});
jg.prototype.xE = function(d, e, k) {
    var l = this.Ia[1]
      , m = this.Ia[2];
    return (k * l.pi + d) * l.Gf - l.Ei - ((k * l.ri + e) * l.Ff - l.Fi) > 0 && !((k * m.pi + d) * m.Gf - m.Ei - ((k * m.ri + e) * m.Ff - m.Fi) > 0)
}
;
jg.prototype.cP = function(d, e) {
    if (!this.vO)
        return !0;
    d.hg || (d.hg = !0,
    d.H.Ql = -1,
    d.$());
    var k = d.uf
      , l = k.z;
    k = k.x;
    var m = d.Pf;
    d = d.Ho;
    var n = this.kf.x - k
      , q = this.kf.z - l;
    n = n * n + q * q;
    return !(!e && (m < 5 && n > 4e4 || n > this.s1 + d || n < this.G4 - d)) && this.xE(k, l, m)
}
;
jg.prototype.Y2 = function(d, e) {
    for (var k = 0, l = d.length; k < l; k++)
        e[k].inFrustum = d[k].inFrustum
}
;
jg.prototype.Fla = function(d, e) {
    var k = e.planes;
    e = k[0].constant;
    var {x: l, y: m, z: n} = k[0].normal
      , q = k[1].constant
      , {x: E, y: F, z: H} = k[1].normal
      , M = k[2].constant
      , {x: O, y: Q, z: R} = k[2].normal
      , S = k[3].constant
      , {x: W, y: ba, z: ca} = k[3].normal
      , fa = k[5].constant
      , {x: la, y: Z, z: ka} = k[5].normal;
    k = this.kf.x;
    for (var qa = this.kf.z, ya, ja, wa, xa, va, Ba, Ja, Ta, Ia, eb = !1, mb = !1, sb = 0, ub = d.length; sb < ub; sb++) {
        let Ab = d[sb];
        if (!Ab.frustumCulled || Ab.parent && Ab.parent.inFrustum) {
            Ab.inFrustum = !0;
            continue
        }
        ya = Ab.uf;
        Ba = Ab.Pf;
        ja = k - ya.x;
        wa = qa - ya.z;
        ja = ja * ja + wa * wa;
        false;
        if (Ba < 10 && ja > 4e4)
            Ab.inFrustum = !1;
        else if (Ab.kp)
            Ab.inFrustum = !0;
        else if (Ba = -Ba,
        va = ya.x,
        Ja = ya.y,
        Ta = ya.z,
        ya = la * va + Z * Ja + ka * Ta + fa,
        ja = O * va + Q * Ja + R * Ta + M,
        wa = W * va + ba * Ja + ca * Ta + S,
        xa = l * va + m * Ja + n * Ta + e,
        va = E * va + F * Ja + H * Ta + q,
        ya < Ba || ja < Ba || wa < Ba || xa < Ba || va < Ba)
            Ab.inFrustum = !1;
        else {
            if ((Ba = ya < 0 || ja < 0 || wa < 0 || xa < 0 || va < 0) && Ab.geometry.boundingBox && (Ba = Ab.geometry,
            Ba = Ba.boundingBox,
            wa = Ba.min,
            xa = Ba.max,
            Ba = Ab.H.elements,
            Ja = .5 * (wa.x + xa.x),
            Ta = .5 * (wa.y + xa.y),
            Ia = .5 * (wa.z + xa.z),
            ya = .5 * (xa.x - wa.x),
            ja = .5 * (xa.y - wa.y),
            va = .5 * (xa.z - wa.z),
            wa = Ba[0] * Ja + Ba[4] * Ta + Ba[8] * Ia + Ba[12],
            xa = Ba[1] * Ja + Ba[5] * Ta + Ba[9] * Ia + Ba[13],
            Ja = Ba[2] * Ja + Ba[6] * Ta + Ba[10] * Ia + Ba[14],
            Ta = Math.abs(Ba[0]) * ya + Math.abs(Ba[4]) * ja + Math.abs(Ba[8]) * va,
            Ia = Math.abs(Ba[1]) * ya + Math.abs(Ba[5]) * ja + Math.abs(Ba[9]) * va,
            Ba = Math.abs(Ba[2]) * ya + Math.abs(Ba[6]) * ja + Math.abs(Ba[10]) * va,
            la * wa + Z * xa + ka * Ja + fa + (Math.abs(la) * Ta + Math.abs(Z) * Ia + Math.abs(ka) * Ba) < 0 || O * wa + Q * xa + R * Ja + M + (Math.abs(O) * Ta + Math.abs(Q) * Ia + Math.abs(R) * Ba) < 0 || W * wa + ba * xa + ca * Ja + S + (Math.abs(W) * Ta + Math.abs(ba) * Ia + Math.abs(ca) * Ba) < 0 || l * wa + m * xa + n * Ja + e + (Math.abs(l) * Ta + Math.abs(m) * Ia + Math.abs(n) * Ba) < 0 || E * wa + F * xa + H * Ja + q + (Math.abs(E) * Ta + Math.abs(F) * Ia + Math.abs(H) * Ba) < 0)) {
                Ab.inFrustum = !1;
                continue
            }
            Ab.inFrustum = !0
        }
    }
    false
}
;
jg.prototype.Gla = function(d, e) {
    var k = this.ug
      , l = this.ima
      , m = e.planes;
    e = m[0].constant;
    for (var {x: n, y: q, z: E} = m[0].normal, F = m[1].constant, {x: H, y: M, z: O} = m[1].normal, Q = m[2].constant, {x: R, y: S, z: W} = m[2].normal, ba = m[3].constant, {x: ca, y: fa, z: la} = m[3].normal, Z = m[5].constant, {x: ka, y: qa, z: ya} = m[5].normal, ja = BigInt(0), wa, xa, va, Ba, Ja, Ta = 0, Ia = d.length; Ta < Ia; Ta++)
        if (m = d[Ta],
        m.visible)
            if (xa = -m.r,
            va = m.x,
            Ba = m.y,
            Ja = m.z,
            wa = ka * va + qa * Ba + ya * Ja,
            wa < xa - Z || R * va + S * Ba + W * Ja < xa - Q || ca * va + fa * Ba + la * Ja < xa - ba || n * va + q * Ba + E * Ja < xa - e || H * va + M * Ba + O * Ja < xa - F)
                m.inFrustum = !1;
            else {
                wa = wa + xa + Z;
                va = 1;
                if (m.ul) {
                    xa = 0;
                    k || (wa > 200 ? xa = 2 : wa > 50 && (xa = 1));
                    if (l && !m.Rd) {
                        m.inFrustum = !1;
                        continue
                    }
                    m.distance = wa;
                    m.TP = xa;
                    va += 1 + xa
                }
                ja += BigInt(va) << BigInt(3 * Ta);
                m.inFrustum = !0
            }
        else
            m.inFrustum = !1;
    return ja
}
;
jg.prototype.Hla = function(d, e, k) {
    if (0 === d.length)
        return !1;
    var {Ff: l, Ei: m, Gf: n, Fi: q, pi: E, ri: F} = this.Ia[1]
      , {Ff: H, Ei: M, Gf: O, Fi: Q, pi: R, ri: S} = this.Ia[2]
      , W = k.planes;
    k = W[2].constant;
    var ba = W[2].normal
      , ca = W[3].constant;
    W = W[3].normal;
    for (var fa = this.kf.x, la = this.kf.z, Z = !1, {Pf: ka} = d[0], qa = ka < 10, ya = E * ka, ja = F * ka, wa = R * ka, xa = S * ka, va = 0, Ba = d.length; va < Ba; va++) {
        let Ia = d[va]
          , eb = e[va];
        var Ja = eb.z;
        let mb = eb.x;
        var Ta = fa - mb;
        let sb = la - Ja;
        Ta = Ta * Ta + sb * sb;
        qa && Ta > 4e4 || !((ya + mb) * n - m - ((ja + Ja) * l - q) > 0) || (wa + mb) * O - M - ((xa + Ja) * H - Q) > 0 || (Ja = -ka,
        ba.dot(eb) < Ja - k) || W.dot(eb) < Ja - ca ? Ia.inFrustum && (Z = !0,
        Ia.inFrustum = !1) : Ia.inFrustum || (Z = !0,
        Ia.inFrustum = !0)
    }
    return Z
}
;
jg.prototype.JB = function(d, e, k) {
    var l = 1 + Math.pow(Math.abs(e - Math.PI / 2), 3);
    e = this.kf.setFromMatrixPosition(this.H);
    var m = Math.max(.1 - Math.PI, Math.min(Math.PI - .1, this.yka() * Math.max(1, this.aspect) * 1.1 * Math.PI / 180 * l))
      , n = -d - Math.PI / 2;
    d = n - m / 2;
    m = n + m / 2;
    k /= l;
    l = this.Ia[0];
    n = this.Ia[1];
    var q = this.Ia[2];
    l.ffa = d;
    l.gfa = m;
    l.x = e.x;
    l.y = e.z;
    n.x = e.x + Math.cos(m) * k;
    n.y = e.z + Math.sin(m) * k;
    q.x = e.x + Math.cos(d) * k;
    q.y = e.z + Math.sin(d) * k;
    n.Ff = n.x - l.x;
    n.Gf = n.y - l.y;
    n.Ei = l.x * n.Gf;
    n.Fi = l.y * n.Ff;
    n.pi = Math.cos(d + .5);
    n.ri = Math.sin(d + .5);
    q.Ff = q.x - l.x;
    q.Gf = q.y - l.y;
    q.Ei = l.x * q.Gf;
    q.Fi = l.y * q.Ff;
    q.pi = Math.cos(m - .5);
    q.ri = Math.sin(m - .5)
}