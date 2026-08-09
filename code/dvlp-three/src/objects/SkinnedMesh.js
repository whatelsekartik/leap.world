Eg();
Oc();
Gh();
dD();
Ow();
Qf();
Se();
yi();
ql = new Ye;
Object.assign(ki.prototype, vc.prototype, {
    constructor: ki,
    Uf: !0,
    oDa: function() {
        var d = [], e;
        if (this.geometry && void 0 !== this.geometry.bones) {
            var k = 0;
            for (e = this.geometry.bones.length; k < e; k++) {
                var l = this.geometry.bones[k];
                var m = new mm;
                d.push(m);
                m.name = l.name;
                m.position.fromArray(l.pos);
                m.quaternion.fromArray(l.rotq);
                void 0 !== l.scl && m.scale.fromArray(l.scl)
            }
            k = 0;
            for (e = this.geometry.bones.length; k < e; k++)
                l = this.geometry.bones[k],
                (-1 !== l.parent && null !== l.parent && void 0 !== d[l.parent] ? d[l.parent] : this).add(d[k])
        }
        this.$(!0);
        return d
    },
    bind: function(d, e) {
        this.skeleton = d;
        void 0 === e && (this.$(!0),
        this.skeleton.calculateInverses(),
        e = this.H);
        this.bindMatrix.version++;
        this.bindMatrix.copy(e);
        this.bindMatrix.typed.set(this.bindMatrix.elements);
        this.bindMatrixInverse.getInverse(e);
        this.bindMatrixInverse.typed.set(this.bindMatrixInverse.elements);
        this.skeleton.boneMatrices.set(this.bindMatrixInverse.typed)
    },
    pose: function() {
        this.skeleton.pose();
        var d = this.parent;
        this.parent = null;
        this.$();
        this.parent = d
    },
    normalizeSkinWeights: function() {
        var d = new Le
          , e = this.geometry.attributes.skinWeight;
        for (let l = 0, m = e.count; l < m; l++) {
            var k = 4 * l;
            d.x = e.array[k];
            d.y = e.array[k + 1];
            d.z = e.array[k + 2];
            d.w = e.array[k + 3];
            let n = 1 / d.manhattanLength();
            n !== 1 / 0 ? d.multiplyScalar(n) : d.set(1, 0, 0, 0);
            e.array[k] = d.x;
            e.array[k + 1] = d.y;
            e.array[k + 2] = d.z;
            e.array[k + 3] = d.w
        }
    },
    y_: function() {
        var d = !0 === this.s9
          , e = vc.prototype.$.bind(this);
        return "attached" === this.bindMode ? k => {
            e(k);
            this.bindMatrixInverse.version !== this.H.version && (this.bindMatrixInverse.version = this.H.version,
            d ? this.bindMatrixInverse.V1(this.H) : this.bindMatrixInverse.Gka(this.H),
            this.skeleton.boneMatrices.set(this.bindMatrixInverse.typed))
        }
        : k => {
            e(k);
            this.bindMatrixInverse.version !== this.bindMatrix.version && (this.bindMatrixInverse.version = this.H.version,
            this.bindMatrixInverse.V1(this.bindMatrix),
            this.skeleton.boneMatrices.set(this.bindMatrixInverse.typed))
        }
    },
    clone: function() {
        return new this.constructor(this.geometry,this.material).copy(this)
    },
    raycast: function(d, e) {
        null === this.geometry.Z && this.geometry.La();
        ql.copy(this.geometry.Z).ZD(this.H, 1.5 * Math.max(this.scale.x, this.scale.y, this.scale.z));
        ql.radius *= 1.5;
        if (!(d.ray.origin.distanceToSquared(ql.center) - ql.radius * ql.radius > d.far * d.far) && !1 !== d.ray.cf(ql)) {
            this.geometry.mF(this);
            var k = this.geometry.attributes.position.array;
            this.geometry.attributes.position.array = this.geometry.jj.array;
            vc.prototype.raycast.call(this, d, e);
            this.geometry.attributes.position.array = k
        }
    },
    pN() {
        this.geometry.Ra(!0);
        this.geometry.La(this.geometry.boundingBox);
        this.s9 = 1 !== this.scale.x || 1 !== this.scale.y || 1 !== this.scale.z;
        this.$ = this.y_()
    }
})