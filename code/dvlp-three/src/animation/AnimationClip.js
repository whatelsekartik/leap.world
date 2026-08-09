rD();
rl();
fR();
gR();
tD();
uD();
iR();
vD();
we();
Zc();
Object.assign(jh, {
    parse: function(d) {
        for (var e = [], k = d.tracks, l = 1 / (d.D1 || 1), m = 0, n = k.length; m !== n; ++m) {
            var q = e
              , E = q.push;
            var F = k[m];
            if (void 0 === F.type)
                throw Error("THREE.KeyframeTrack: track type undefined, can not parse");
            var H = ZX(F.type);
            if (void 0 === F.times) {
                var M = []
                  , O = [];
                Re.z1(F.keys, M, O, "value");
                F.times = M;
                F.values = O
            }
            F = void 0 !== H.parse ? H.parse(F) : new H(F.name,F.times,F.values,F.Qz);
            E.call(q, F.scale(l))
        }
        return new jh(d.name,d.duration,e,d.Vc)
    },
    toJSON: function(d) {
        var e = []
          , k = d.tracks;
        d = {
            name: d.name,
            duration: d.duration,
            tracks: e,
            uuid: d.uuid,
            blendMode: d.Vc
        };
        for (var l = 0, m = k.length; l !== m; ++l)
            e.push(tg.toJSON(k[l]));
        return d
    },
    o$: function(d, e, k, l) {
        for (var m = e.length, n = [], q = 0; q < m; q++) {
            var E = []
              , F = [];
            E.push((q + m - 1) % m, q, (q + 1) % m);
            F.push(0, 1, 0);
            var H = Re.getKeyframeOrder(E);
            E = Re.n8(E, 1, H);
            F = Re.n8(F, 1, H);
            l || 0 !== E[0] || (E.push(m),
            F.push(F[0]));
            n.push(new so(".morphTargetInfluences[" + e[q].name + "]",E,F).scale(1 / k))
        }
        return new jh(d,-1,n)
    },
    v1: function(d, e) {
        var k = d;
        Array.isArray(d) || (k = d.geometry && d.geometry.animations || d.animations);
        for (d = 0; d < k.length; d++)
            if (k[d].name === e)
                return k[d];
        return null
    },
    n$: function(d, e, k) {
        for (var l = {}, m = /^([\w-]*?)([\d]+)$/, n = 0, q = d.length; n < q; n++) {
            var E = d[n]
              , F = E.name.match(m);
            if (F && F.length > 1) {
                var H = F[1];
                (F = l[H]) || (l[H] = F = []);
                F.push(E)
            }
        }
        d = [];
        for (H in l)
            d.push(jh.o$(H, l[H], e, k));
        return d
    },
    $pa: function(d, e) {
        function k(ba, ca, fa, la, Z) {
            if (0 !== fa.length) {
                var ka = []
                  , qa = [];
                Re.z1(fa, ka, qa, la);
                0 !== ka.length && Z.push(new ba(ca,ka,qa))
            }
        }
        if (!d)
            return console.error("THREE.AnimationClip: No animation in JSONLoader data."),
            null;
        var l = []
          , m = d.name || "default"
          , n = d.length || -1
          , q = d.D1 || 30
          , E = d.Vc;
        d = d.R2 || [];
        for (var F = 0; F < d.length; F++) {
            var H = d[F].keys;
            if (H && 0 !== H.length)
                if (H[0].morphTargets) {
                    n = {};
                    for (var M = 0; M < H.length; M++)
                        if (H[M].morphTargets)
                            for (var O = 0; O < H[M].morphTargets.length; O++)
                                n[H[M].morphTargets[O]] = -1;
                    for (var Q in n) {
                        var R = []
                          , S = [];
                        for (O = 0; O !== H[M].morphTargets.length; ++O) {
                            var W = H[M];
                            R.push(W.time);
                            S.push(W.morphTarget === Q ? 1 : 0)
                        }
                        l.push(new so(".morphTargetInfluence[" + Q + "]",R,S))
                    }
                    n = n.length * (q || 1)
                } else
                    M = ".bones[" + e[F].name + "]",
                    k(uo, M + ".position", H, "pos", l),
                    k(Jq, M + ".quaternion", H, "rot", l),
                    k(uo, M + ".scale", H, "scl", l)
        }
        return 0 === l.length ? null : new jh(m,n,l,E)
    }
});
Object.assign(jh.prototype, {
    b7: function() {
        for (var d = 0, e = 0, k = this.tracks.length; e !== k; ++e) {
            var l = this.tracks[e];
            d = Math.max(d, l.times[l.times.length - 1])
        }
        this.duration = d;
        return this
    },
    trim: function() {
        for (var d = 0; d < this.tracks.length; d++)
            this.tracks[d].trim(0, this.duration);
        return this
    },
    validate: function() {
        for (var d = !0, e = 0; e < this.tracks.length; e++)
            d = d && this.tracks[e].validate();
        return d
    },
    h5: function() {
        for (var d = 0; d < this.tracks.length; d++)
            this.tracks[d].h5();
        return this
    },
    clone: function() {
        for (var d = [], e = 0; e < this.tracks.length; e++)
            d.push(this.tracks[e].clone());
        return new jh(this.name,this.duration,d,this.Vc)
    }
})