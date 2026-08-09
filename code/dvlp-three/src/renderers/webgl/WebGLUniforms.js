Mw();
cg();
BC();
HQ();
WC();
Zc();
Ty = new Td;
NG = new No;
OG = new gq;
Uy = new wj;
Sy = new Sn(1,1);
cm = [];
yj = [];
Ry = new Float32Array(16);
Qy = new Float32Array(9);
Py = new Float32Array(4);
Vy = new Float32Array(9);
Wy = new Float32Array(16);
PG.prototype.setValue = function(d, e, k) {
    var l = e.cacheKey;
    if (void 0 !== l) {
        if (this.Fa === l)
            return;
        this.Fa = l
    }
    l = this.kj;
    for (var m = 0, n = l.length; m !== n; ++m) {
        var q = l[m];
        q.setValue(d, e[q.id], k)
    }
}
;
Bt = /([\w\d_]+)(\])?(\[|\.)?/g;
kg.prototype.setValue = function(d, e, k, l) {
    e = this.map[e];
    void 0 !== e && e.setValue(d, k, l)
}
;
XC = ["diffuse", "specular", "emissive", "glowColor"];
YC = "shininess opacity flipEnvMap reflectivity roughness metalness envMapIntensity".split(" ");
kg.upload = function(d, e, k, l) {
    for (var m = 0, n = e.length; m !== n; ++m) {
        let q = e[m];
        if (!1 !== k[q.id].needsUpdate) {
            let E = q.Fa
              , F = k[q.id]
              , H = F.value
              , M = F.value.cacheKey
              , O = F.cacheKey;
            if (void 0 !== O)
                q.Fa = O,
                F.needsUpdate = !1;
            else if (void 0 !== M) {
                if (E === M)
                    continue;
                if (XC.includes(q.id)) {
                    d.uniform3f(q.na, H.r, H.g, H.b);
                    q.Fa = H.cacheKey;
                    continue
                }
            } else {
                if (H === E)
                    continue;
                if (YC.includes(q.id)) {
                    d.uniform1f(q.na, H);
                    q.Fa = H;
                    continue
                }
            }
            q.setValue(d, H, l)
        }
    }
}
;
kg.q9 = function(d, e, k) {
    var l = e.f1
      , m = e.f3;
    e = e.all;
    for (var n = 0, q = l.length; n < q; n++) {
        var E = l[n]
          , F = E.value
          , H = E.u;
        H.Fa !== E.value && (d.uniform1f(H.na, F),
        H.Fa = F)
    }
    n = 0;
    for (q = m.length; n < q; n++)
        E = m[n],
        l = E.value,
        E = E.u,
        E.Fa !== l.cacheKey && (d.uniform3f(E.na, l.r, l.g, l.b),
        E.Fa = l.cacheKey);
    n = 0;
    for (m = e.length; n !== m; ++n) {
        q = e[n];
        l = q.u;
        E = l.Fa;
        F = q.value;
        H = F.cacheKey;
        let M = q.cacheKey;
        if (void 0 !== M) {
            if (!1 === q.needsUpdate)
                continue;
            l.Fa = M;
            q.needsUpdate = !1
        } else if (void 0 !== H) {
            if (E === H)
                continue
        } else if (F === E)
            continue;
        l.setValue(d, F, k)
    }
}
;
kg.kB = function(d, e) {
    for (var k = [], l = [], m = [], n = [], q = 0, E = d.length; q !== E; ++q) {
        var F = d[q]
          , H = e[F.id];
        F.id in e && !1 !== H.needsUpdate && (H.u = F,
        (YC.includes(F.id) ? m : XC.includes(F.id) ? n : "t" === F.type || "t" === H.type ? l : k).push(H))
    }
    return {
        all: k,
        wI: l,
        f1: m,
        f3: n
    }
}
;
kg.w7 = function(d, e) {
    for (var k = [], l = 0, m = d.length; l !== m; ++l) {
        var n = d[l];
        n.id in e && k.push(n)
    }
    return k
}