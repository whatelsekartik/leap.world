Se();
Ow();
new fc;
new fc;
Object.assign(Yt.prototype, {
    calculateInverses: function() {
        this.boneInverses = [];
        for (var d = 0, e = this.bones.length; d < e; d++) {
            var k = new fc;
            this.bones[d] && k.getInverse(this.bones[d].H);
            this.boneInverses.push(k)
        }
        this.JN()
    },
    D_: function() {
        this.KM = Array(16 * this.boneInverses.length);
        this.LM = [];
        for (var d = 0, e = this.bones.length; d < e; d++)
            this.LM[d] = this.bones[d].H.elements;
        this.boneInverses.forEach( (k, l) => {
            for (var m = 0; m < 16; m++)
                this.KM[16 * l + m] = k.elements[m]
        }
        )
    },
    JN: function() {
        this.oM = !0;
        this.boneInverses.forEach(d => {
            1 === d.elements[0] && 0 === d.elements[1] && 0 === d.elements[2] && 0 === d.elements[3] && 0 === d.elements[4] && 1 === d.elements[5] && 0 === d.elements[6] && 0 === d.elements[7] && 0 === d.elements[8] && 0 === d.elements[9] && 1 === d.elements[10] && 0 === d.elements[11] && 1 === d.elements[15] || (this.oM = !1)
        }
        );
        this.update = this.oM ? this.Awa : this.update;
        this.D_()
    },
    pose: function() {
        var d, e;
        var k = 0;
        for (e = this.bones.length; k < e; k++)
            (d = this.bones[k]) && d.H.getInverse(this.boneInverses[k]);
        k = 0;
        for (e = this.bones.length; k < e; k++)
            (d = this.bones[k]) && (d.parent && d.parent.isBone ? (d.matrix.getInverse(d.parent.H),
            d.matrix.multiply(d.H)) : d.matrix.copy(d.H))
    },
    update: function() {
        for (var d = this.boneMatrices, e = this.boneTexture, k = this.LM, l = this.KM, m = 0, n = this.bones.length; m < n; m++) {
            var q = 16 * m
              , E = d
              , F = k[m]
              , H = l
              , M = q;
            q += 16;
            var O = F[0]
              , Q = F[4]
              , R = F[8]
              , S = F[12]
              , W = F[1]
              , ba = F[5]
              , ca = F[9]
              , fa = F[13]
              , la = F[2]
              , Z = F[6]
              , ka = F[10];
            F = F[14];
            var qa = H[M + 0]
              , ya = H[M + 4]
              , ja = H[M + 8]
              , wa = H[M + 12]
              , xa = H[M + 1]
              , va = H[M + 5]
              , Ba = H[M + 9]
              , Ja = H[M + 13]
              , Ta = H[M + 2]
              , Ia = H[M + 6]
              , eb = H[M + 10];
            H = H[M + 14];
            E[q + 0] = O * qa + Q * xa + R * Ta;
            E[q + 4] = O * ya + Q * va + R * Ia;
            E[q + 8] = O * ja + Q * Ba + R * eb;
            E[q + 12] = O * wa + Q * Ja + R * H + S;
            E[q + 1] = W * qa + ba * xa + ca * Ta;
            E[q + 5] = W * ya + ba * va + ca * Ia;
            E[q + 9] = W * ja + ba * Ba + ca * eb;
            E[q + 13] = W * wa + ba * Ja + ca * H + fa;
            E[q + 2] = la * qa + Z * xa + ka * Ta;
            E[q + 6] = la * ya + Z * va + ka * Ia;
            E[q + 10] = la * ja + Z * Ba + ka * eb;
            E[q + 14] = la * wa + Z * Ja + ka * H + F
        }
        void 0 !== e && (e.needsUpdate = !0)
    },
    Awa: function() {
        for (var d = this.boneMatrices, e = this.boneTexture, k = this.LM, l = this.KM, m = 0, n = this.bones.length; m < n; m++) {
            var q = 16 * m
              , E = d
              , F = k[m]
              , H = l
              , M = q;
            q += 16;
            var O = F[0]
              , Q = F[4]
              , R = F[8]
              , S = F[12]
              , W = F[1]
              , ba = F[5]
              , ca = F[9]
              , fa = F[13]
              , la = F[2]
              , Z = F[6]
              , ka = F[10];
            F = F[14];
            var qa = H[M + 12]
              , ya = H[M + 13];
            H = H[M + 14];
            E[q + 0] = O;
            E[q + 1] = W;
            E[q + 2] = la;
            E[q + 4] = Q;
            E[q + 5] = ba;
            E[q + 6] = Z;
            E[q + 8] = R;
            E[q + 9] = ca;
            E[q + 10] = ka;
            E[q + 12] = O * qa + Q * ya + R * H + S;
            E[q + 13] = W * qa + ba * ya + ca * H + fa;
            E[q + 14] = la * qa + Z * ya + ka * H + F
        }
        void 0 !== e && (e.needsUpdate = !0)
    },
    clone: function() {
        return new Yt(this.bones,this.boneInverses)
    },
    pka: function(d) {
        for (var e = 0, k = this.bones.length; e < k; e++) {
            var l = this.bones[e];
            if (l.name === d)
                return l
        }
    },
    dispose: function() {
        this.boneTexture && (this.boneTexture.dispose(),
        this.boneTexture = void 0)
    },
    qb(d, e) {
        this.uuid = d.uuid;
        for (let k = 0, l = d.bones.length; k < l; k++) {
            let m = d.bones[k]
              , n = e[m];
            void 0 === n && (console.warn("THREE.Skeleton: No bone found with UUID:", m),
            n = new mm);
            this.bones.push(n);
            this.boneInverses.push((new fc).fromArray(d.boneInverses[k]))
        }
        this.init();
        return this
    },
    toJSON() {
        var d = {
            metadata: {
                version: 4.5,
                type: "Skeleton",
                generator: "Skeleton.toJSON"
            },
            bones: [],
            boneInverses: []
        };
        d.uuid = this.uuid;
        var e = this.bones
          , k = this.boneInverses;
        for (let l = 0, m = e.length; l < m; l++)
            d.bones.push(e[l].uuid),
            d.boneInverses.push(k[l].toArray());
        return d
    }
})