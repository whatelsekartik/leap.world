Ur();
FC();
Object.assign(ri.prototype, {
    set: function(d, e) {
        this.ray.set(d, e)
    },
    YGa: function(d, e) {
        e && e.hn ? (this.ray.origin.setFromMatrixPosition(e.H),
        this.ray.direction.set(d.x, d.y, .5).unproject(e).sub(this.ray.origin).normalize(),
        this.fa = e) : e && e.ug ? (this.ray.origin.set(d.x, d.y, (e.near + e.far) / (e.near - e.far)).unproject(e),
        this.ray.direction.set(0, 0, -1).transformDirection(e.H),
        this.fa = e) : console.error("THREE.Raycaster: Unsupported camera type.")
    },
    wDa: function(d, e, k) {
        k = k || [];
        mA(d, this, k, e);
        k.sort(lA);
        return k
    },
    xDa: function(d, e, k) {
        k = k || [];
        if (!1 === Array.isArray(d))
            return console.warn("THREE.Raycaster.intersectObjects: objects is not an Array."),
            k;
        for (var l = 0, m = d.length; l < m; l++)
            mA(d[l], this, k, e);
        k.sort(lA);
        return k
    }
});
ri.prototype.mP = function(d) {
    for (var e = [], k = null, l = 0, m = d.length; l < m; l++) {
        var n = d[l];
        n && (k = n.t6(this)) && (k.object = n,
        e.push(k))
    }
    e.sort(lA);
    return e
}
;
ri.prototype.intersectRemote = function(d, e, k, l) {
    var m = [];
    this.ray.origin.fromArray(d.raycaster.origin);
    this.ray.direction.fromArray(d.raycaster.direction);
    this.near = d.raycaster.near || this.near;
    this.far = d.raycaster.far || this.far;
    for (var n = !1, q = d.items.filter(O => !O.isStaticCollider), E = 0, F = q.length; E < F; ++E) {
        var H = q[E];
        Array.isArray(H.position) && (H.position[0] || 0 === H.position[0]) || (n = !0)
    }
    if (n)
        throw Error("Invalid position");
    E = 0;
    for (F = d.items.length; E < F; ++E) {
        n = d.items[E];
        q = [];
        H = k;
        n.root && (H = k.Yi(n.root.name),
        H.SZ(n.root));
        var M = l[n.name];
        if (!M)
            if (n.isStaticCollider)
                M = l[n.name] = n;
            else if (M = l[n.name] = H.Yi(n.name),
            !M || H === M) {
                console.warn("No object with name: ", n.name, " found inside: ", H.name, ". Not loaded in worker yet");
                continue
            }
        n.isStaticCollider || M.SZ(n);
        if (!d.bboxOnly && "actor" === n.type) {
            let O = n.bones;
            if (O) {
                if (!M.skeleton) {
                    console.warn("Item was provided bones, but it does not have a skeleton");
                    continue
                }
                Object.keys(O).forEach(Q => {
                    var R = O[Q];
                    Q = M.bones[Q];
                    R.position && Q.position.fromArray(R.position);
                    Q.matrix.fromArray(R.matrix)
                }
                );
                M.$(!0);
                M.geometry.mF(M);
                M.geometry.Ra(!0);
                M.geometry.La(M.geometry.boundingBox)
            }
        }
        d.bboxOnly ? (H = M.t6(this)) && q.push(H) : M.raycast(this, q);
        q.length && this.Rqa(q, m, n.uuid)
    }
    m.sort(function(O, Q) {
        return O.distanceSq - Q.distanceSq
    });
    "undefined" !== typeof e && e(m);
    return m
}
;
ri.prototype.Rqa = function(d, e, k) {
    for (var l = 0, m = d.length; l < m; ++l) {
        var n = d[l];
        n.isVector3 ? e.push({
            bboxOnly: !0,
            uuid: k,
            point: n
        }) : e.push({
            bboxOnly: !1,
            uuid: k,
            name: n.object.name,
            distanceSq: void 0 !== n.distanceSq ? n.distanceSq : this.ray.origin.distanceToSquared(n.point),
            point: n.point,
            face: n.face,
            faceIndex: n.faceIndex,
            uv: n.uv && n.uv
        })
    }
}