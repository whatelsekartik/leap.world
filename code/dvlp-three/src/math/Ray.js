Oc();
fk = new pa;
vw = new pa;
Sr = new pa;
Tr = new pa;
new pa;
new pa;
new pa;
Object.assign(tj.prototype, {
    set: function(d, e) {
        this.origin.copy(d);
        this.direction.copy(e);
        return this
    },
    clone: function() {
        return (new this.constructor).copy(this)
    },
    copy: function(d) {
        this.origin.copy(d.origin);
        this.direction.copy(d.direction);
        return this
    },
    at: function(d, e) {
        return e.copy(this.direction).multiplyScalar(d).add(this.origin)
    },
    lookAt: function(d) {
        this.direction.copy(d).sub(this.origin).normalize();
        return this
    },
    aGa: function(d) {
        this.origin.copy(this.at(d, fk));
        return this
    },
    closestPointToPoint: function(d, e) {
        e.subVectors(d, this.origin);
        d = e.dot(this.direction);
        return d < 0 ? e.copy(this.origin) : e.copy(this.direction).multiplyScalar(d).add(this.origin)
    },
    tc: function(d) {
        return Math.sqrt(this.ZE(d))
    },
    ZE: function(d) {
        var e = fk.subVectors(d, this.origin).dot(this.direction);
        if (e < 0)
            return this.origin.distanceToSquared(d);
        fk.copy(this.direction).multiplyScalar(e).add(this.origin);
        return fk.distanceToSquared(d)
    },
    distanceSqToSegment: function(d, e, k, l) {
        vw.copy(d).add(e).multiplyScalar(.5);
        Sr.copy(e).sub(d).normalize();
        Tr.copy(this.origin).sub(vw);
        var m = .5 * d.distanceTo(e)
          , n = -this.direction.dot(Sr)
          , q = Tr.dot(this.direction)
          , E = -Tr.dot(Sr)
          , F = Tr.lengthSq()
          , H = Math.abs(1 - n * n);
        if (H > 0) {
            d = n * E - q;
            e = n * q - E;
            var M = m * H;
            n = d >= 0 ? e >= -M ? e <= M ? (m = 1 / H,
            d *= m,
            e *= m,
            d * (d + n * e + 2 * q) + e * (n * d + e + 2 * E) + F) : (e = m,
            d = Math.max(0, -(n * e + q)),
            -d * d + e * (e + 2 * E) + F) : (e = -m,
            d = Math.max(0, -(n * e + q)),
            -d * d + e * (e + 2 * E) + F) : e <= -M ? (d = Math.max(0, -(-n * m + q)),
            e = d > 0 ? -m : Math.min(Math.max(-m, -E), m),
            -d * d + e * (e + 2 * E) + F) : e <= M ? (d = 0,
            e = Math.min(Math.max(-m, -E), m),
            e * (e + 2 * E) + F) : (d = Math.max(0, -(n * m + q)),
            e = d > 0 ? m : Math.min(Math.max(-m, -E), m),
            -d * d + e * (e + 2 * E) + F)
        } else
            e = n > 0 ? -m : m,
            d = Math.max(0, -(n * e + q)),
            n = -d * d + e * (e + 2 * E) + F;
        k && k.copy(this.direction).multiplyScalar(d).add(this.origin);
        l && l.copy(Sr).multiplyScalar(e).add(vw);
        return n
    },
    yDa: function(d, e) {
        fk.subVectors(d.center, this.origin);
        var k = fk.dot(this.direction)
          , l = fk.dot(fk) - k * k;
        d = d.radius * d.radius;
        if (l > d)
            return null;
        d = Math.sqrt(d - l);
        l = k - d;
        k += d;
        return l < 0 && k < 0 ? null : l < 0 ? this.at(k, e) : this.at(l, e)
    },
    cf: function(d) {
        return this.ZE(d.center) <= d.radius * d.radius
    },
    Oia: function(d) {
        var e = d.normal.dot(this.direction);
        if (0 === e)
            return 0 === d.tc(this.origin) ? 0 : null;
        d = -(this.origin.dot(d.normal) + d.constant) / e;
        return d >= 0 ? d : null
    },
    Rla: function(d, e) {
        d = this.Oia(d);
        return null === d ? null : this.at(d, e)
    },
    ZF: function(d) {
        var e = d.tc(this.origin);
        return 0 === e || d.normal.dot(this.direction) * e < 0
    },
    d3: function(d, e) {
        var k = 1 / this.direction.x;
        var l = 1 / this.direction.y;
        var m = 1 / this.direction.z
          , n = this.origin;
        if (k >= 0) {
            var q = (d.min.x - n.x) * k;
            k *= d.max.x - n.x
        } else
            q = (d.max.x - n.x) * k,
            k *= d.min.x - n.x;
        if (l >= 0) {
            var E = (d.min.y - n.y) * l;
            l *= d.max.y - n.y
        } else
            E = (d.max.y - n.y) * l,
            l *= d.min.y - n.y;
        if (q > l || E > k)
            return null;
        (E > q || q !== q) && (q = E);
        (l < k || k !== k) && (k = l);
        d = m >= 0 ? (E = (d.min.z - n.z) * m,
        (d.max.z - n.z) * m) : (E = (d.max.z - n.z) * m,
        (d.min.z - n.z) * m);
        if (q > d || E > k)
            return null;
        (E > q || q !== q) && (q = E);
        (d < k || k !== k) && (k = d);
        return k < 0 ? null : this.at(q >= 0 ? q : k, e)
    },
    zf: function(d) {
        var e = 1 / this.direction.x;
        var k = 1 / this.direction.y;
        var l = 1 / this.direction.z
          , m = this.origin;
        if (e >= 0) {
            var n = (d.min.x - m.x) * e;
            e *= d.max.x - m.x
        } else
            n = (d.max.x - m.x) * e,
            e *= d.min.x - m.x;
        if (k >= 0) {
            var q = (d.min.y - m.y) * k;
            k *= d.max.y - m.y
        } else
            q = (d.max.y - m.y) * k,
            k *= d.min.y - m.y;
        if (n > k || q > e)
            return !1;
        (q > n || n !== n) && (n = q);
        (k < e || e !== e) && (e = k);
        d = l >= 0 ? (q = (d.min.z - m.z) * l,
        (d.max.z - m.z) * l) : (q = (d.max.z - m.z) * l,
        (d.min.z - m.z) * l);
        if (n > d || q > e)
            return !1;
        (d < e || e !== e) && (e = d);
        return !(e < 0)
    },
    intersectTriangle: function(d, e, k, l, m) {
        false;
        var n = this.origin.x
          , q = this.origin.y
          , E = this.origin.z
          , F = this.direction.x
          , H = this.direction.y
          , M = this.direction.z
          , O = e.x - d.x
          , Q = e.y - d.y;
        e = e.z - d.z;
        var R = k.x - d.x
          , S = k.y - d.y
          , W = k.z - d.z
          , ba = Q * W - e * S
          , ca = e * R - O * W
          , fa = O * S - Q * R;
        k = F * ba + H * ca + M * fa;
        if (k > 0) {
            if (l)
                return null;
            l = 1
        } else {
            if (!(k < 0))
                return null;
            l = -1,
            k = -k
        }
        var la = n - d.x
          , Z = q - d.y;
        d = E - d.z;
        R = l * (F * (Z * W - d * S) + H * (d * R - la * W) + M * (la * S - Z * R));
        if (R < 0)
            return null;
        O = l * (F * (Q * d - e * Z) + H * (e * la - O * d) + M * (O * Z - Q * la));
        if (O < 0 || R + O > k)
            return null;
        O = -l * (la * ba + Z * ca + d * fa);
        if (O < 0)
            return null;
        O /= k;
        m.x = n + F * O;
        m.y = q + H * O;
        m.z = E + M * O;
        return m
    },
    applyMatrix4: function(d) {
        this.origin.applyMatrix4WithBottomRow(d);
        this.direction.transformDirection(d);
        return this
    },
    xAa: function() {
        throw Error("This is broken do not use!")
    },
    equals: function(d) {
        return d.origin.equals(this.origin) && d.direction.equals(this.direction)
    }
})