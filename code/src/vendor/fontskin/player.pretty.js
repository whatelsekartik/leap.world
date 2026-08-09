(function() {
    function d(V, da, ia, na) {
        V.push({
            start: da,
            count: ia,
            materialIndex: na
        })
    }
    function e(V) {
        var da, ia, na, Fa;
        var Ca = da = ia = Fa = 1 / 0;
        var Na = na = Fa = -Fa;
        var Wa = V.array
            , Xa = 0;
        for (V = V.count; Xa < V; Xa++) {
            var ib = Wa[3 * Xa]
                , gb = Wa[3 * Xa + 1]
                , ob = Wa[3 * Xa + 2];
            ib < Ca && (Ca = ib);
            gb < da && (da = gb);
            ob < ia && (ia = ob);
            ib > Na && (Na = ib);
            gb > na && (na = gb);
            ob > Fa && (Fa = ob)
        }
        return {
            min: {
                x: Ca,
                y: da,
                z: ia
            },
            max: {
                x: Na,
                y: na,
                z: Fa
            }
        }
    }
    function k(V, da, ia, na) {
        for (; ia < na; ) {
            var Fa = ia + (na - ia >> 1);
            V[Fa] < da ? ia = Fa + 1 : na = Fa
        }
        return ia
    }
    function l(V, da, ia, na, Fa, Ca, Na, Wa) {
        V = V.replaceAll(" ", "").replaceAll("\n", "").split("");
        var Xa = V.reduce( (pb, xb) => pb + da.find(Qb => Qb.char === xb).Ri, 0)
            , ib = V.map(pb => {
            var xb = da.find(Qb => Qb.char === pb);
            return Math.floor(xb.Ri / Xa * Fa)
        }
        )
            , gb = 0
            , ob = [];
        Wa = Wa || [];
        for (var tb = 0; tb < V.length; tb++) {
            var rb = da[tb];
            if (rb.char !== V[tb])
                throw "Mismatch!";
            let pb = ib[tb];
            Wa[tb] = gb;
            gb += pb;
            let xb = na[tb];
            rb = n(ia.subarray(3 * xb.start, 3 * (xb.start + xb.count)), pb, Ca, rb.Ri, rb.Fu);
            ob.push(rb)
        }
        return {
            offsets: Wa,
            data: Bx(ob, Na)
        }
    }
    function m(V) {
        var da = 0
            , ia = 0
            , na = V.length / 9
            , Fa = Array(na);
        for (let tb = 0; tb < na; tb++) {
            var Ca = [V[ia++], V[ia++], V[ia++]]
                , Na = [V[ia++], V[ia++], V[ia++]]
                , Wa = [V[ia++], V[ia++], V[ia++]]
                , Xa = Na[0] - Ca[0]
                , ib = Na[1] - Ca[1]
                , gb = Na[2] - Ca[2];
            Na = Wa[0] - Ca[0];
            var ob = Wa[1] - Ca[1];
            Wa = Wa[2] - Ca[2];
            Ca = ib * Wa - gb * ob;
            gb = gb * Na - Xa * Wa;
            Xa = Xa * ob - ib * Na;
            da += .5 * Math.sqrt(Ca * Ca + gb * gb + Xa * Xa);
            Fa[tb] = da
        }
        return {
            Ri: da,
            Fu: Fa
        }
    }
    function n(V, da, ia, na, Fa) {
        ia = void 0 === ia ? 3 : ia;
        na = void 0 === na ? null : na;
        Fa = void 0 === Fa ? null : Fa;
        if (null === na && null === Fa) {
            var Ca = m(V);
            na = Ca.Ri;
            Fa = Ca.Fu
        }
        var Na = [];
        Ca = [];
        var Wa = new Float32Array(da * ia)
            , Xa = new Float32Array(da * ia)
            , ib = Fa.length - 1;
        for (let rb = 0; rb < da; rb++) {
            var gb = Math.random() * na;
            gb = k(Fa, gb, 0, ib);
            let pb = 9 * gb;
            gb = Math.random();
            var ob = Math.random();
            gb + ob > 1 && (gb = 1 - gb,
            ob = 1 - ob);
            var tb = 1 - gb - ob;
            Wa[rb * ia] = V[pb] * gb + V[pb + 3] * ob + V[pb + 6] * tb;
            Wa[rb * ia + 1] = V[pb + 1] * gb + V[pb + 4] * ob + V[pb + 7] * tb;
            Wa[rb * ia + 2] = V[pb + 2] * gb + V[pb + 5] * ob + V[pb + 8] * tb;
            Na[rb] = Wa[rb * ia + 2];
            Ca[rb] = rb
        }
        Ca.sort( (rb, pb) => Na[rb] - Na[pb]);
        for (V = 0; V < da; V++)
            Xa[V * ia] = Wa[Ca[V] * ia],
            Xa[V * ia + 1] = Wa[Ca[V] * ia + 1],
            Xa[V * ia + 2] = Wa[Ca[V] * ia + 2];
        return Xa
    }
    function q(V, da) {
        da = void 0 !== da && da;
        var ia = null !== V[0].index;
        Object.keys(V[0].attributes);
        var na = {}
            , Fa = {
            attributes: {},
            groups: [],
            index: null,
            morphAttributes: {}
        }
            , Ca = 0;
        for (var Na = 0; Na < V.length; ++Na) {
            var Wa = V[Na];
            for (var Xa in Wa.attributes)
                void 0 === na[Xa] && (na[Xa] = []),
                na[Xa].push(Wa.attributes[Xa]);
            if (da) {
                var ib = void 0;
                ia ? ib = Wa.index.count : void 0 !== Wa.attributes.position && (ib = Wa.attributes.position.count);
                d(Fa.groups, Ca, ib, Na);
                Ca += ib
            }
        }
        if (ia) {
            da = 0;
            ia = [];
            for (Ca = 0; Ca < V.length; ++Ca) {
                Na = V[Ca].index;
                for (Wa = 0; Wa < Na.count; ++Wa)
                    ia.push(Na.Gb(Wa) + da);
                da += V[Ca].attributes.position.count
            }
            Fa.index = ia
        }
        for (var gb in na) {
            Na = Ca = ia = void 0;
            da = na[gb];
            V = -1;
            Wa = 0;
            for (Xa = 0; Xa < da.length; ++Xa)
                ib = da[Xa],
                void 0 === Na && (Na = ib.array.constructor),
                void 0 === Ca && (Ca = ib.itemSize),
                void 0 === ia && (ia = ib.normalized),
                -1 === V && (V = ib.cla),
                Wa += ib.array.length;
            Na = new Na(Wa);
            Wa = 0;
            for (Xa = 0; Xa < da.length; ++Xa)
                Na.set(da[Xa].array, Wa),
                Wa += da[Xa].array.length;
            da = new Wc(Na,Ca,ia);
            void 0 !== V && (da.cla = V);
            Fa.attributes[gb] = da
        }
        Fa.boundingBox = e(Fa.attributes.position);
        return Fa
    }
    function E(V) {
        for (var da = [V[0]], ia = V[0], na, Fa = V.length - 1, Ca = 1, Na = V.length; Ca < Na; Ca++)
            na = ia,
            ia = V[Ca],
            Ca === Fa && (na = V[0]),
            na.x === ia.x && na.y === ia.y || da.push(ia);
        return da
    }
    function F(V, da, ia) {
        return {
            x: da.x * ia + V.x,
            y: da.y * ia + V.y
        }
    }
    function H(V, da, ia) {
        var na = V.x - da.x;
        var Fa = V.y - da.y;
        var Ca = ia.x - V.x;
        var Na = ia.y - V.y
            , Wa = na * na + Fa * Fa;
        if (Math.abs(na * Na - Fa * Ca) > Number.EPSILON) {
            var Xa = Math.sqrt(Wa)
                , ib = Math.sqrt(Ca * Ca + Na * Na);
            Wa = da.x - Fa / Xa;
            da = da.y + na / Xa;
            Na = ((ia.x - Na / ib - Wa) * Na - (ia.y + Ca / ib - da) * Ca) / (na * Na - Fa * Ca);
            Ca = Wa + na * Na - V.x;
            na = da + Fa * Na - V.y;
            Fa = Ca * Ca + na * na;
            if (Fa <= 2)
                return new Tf(Ca,na);
            Fa = Math.sqrt(Fa / 2)
        } else
            V = !1,
            na > Number.EPSILON ? Ca > Number.EPSILON && (V = !0) : na < -Number.EPSILON ? Ca < -Number.EPSILON && (V = !0) : Math.sign(Fa) === Math.sign(Na) && (V = !0),
            Fa = V ? (Ca = -Fa,
            Math.sqrt(Wa)) : (Ca = na,
            na = Fa,
            Math.sqrt(Wa / 2));
        return new Tf(Ca / Fa,na / Fa)
    }
    function M(V, da, ia, na, Fa) {
        var Ca = 0;
        for (let Wa = da, Xa = ia - na; Wa < ia; Wa += na)
            Ca += (V[Xa] - V[Wa]) * (V[Wa + 1] + V[Xa + 1]),
            Xa = Wa;
        if (Fa === Ca > 0)
            for (Fa = da; Fa < ia; Fa += na)
                var Na = ja(Fa, V[Fa], V[Fa + 1], Na);
        else
            for (Fa = ia - na; Fa >= da; Fa -= na)
                Na = ja(Fa, V[Fa], V[Fa + 1], Na);
        Na && fa(Na, Na.next) && (wa(Na),
        Na = Na.next);
        return Na
    }
    function O(V, da) {
        if (!V)
            return V;
        da = da || V;
        do {
            var ia = !1;
            if (V.xB || !fa(V, V.next) && 0 !== ca(V.ia, V, V.next))
                V = V.next;
            else {
                wa(V);
                V = da = V.ia;
                if (V === V.next)
                    break;
                ia = !0
            }
        } while (ia || V !== da);
        return da
    }
    function Q(V, da, ia, na, Fa, Ca, Na) {
        if (V) {
            if (!Na && Ca) {
                var Wa = V
                    , Xa = Wa;
                do {
                    0 === Xa.z && (Xa.z = W(Xa.x, Xa.y, na, Fa, Ca)),
                    Xa.qd = Xa.ia,
                    Xa = Xa.ec = Xa.next
                } while (Xa !== Wa);
                Xa.qd.ec = null;
                Xa.qd = null;
                Wa = Xa;
                var ib, gb, ob, tb, rb = 1;
                do {
                    Xa = Wa;
                    var pb = Wa = null;
                    for (gb = 0; Xa; ) {
                        gb++;
                        var xb = Xa;
                        for (ib = ob = 0; ib < rb && (ob++,
                        xb = xb.ec,
                        xb); ib++)
                            ;
                        for (tb = rb; ob > 0 || tb > 0 && xb; )
                            0 !== ob && (0 === tb || !xb || Xa.z <= xb.z) ? (ib = Xa,
                            Xa = Xa.ec,
                            ob--) : (ib = xb,
                            xb = xb.ec,
                            tb--),
                            pb ? pb.ec = ib : Wa = ib,
                            ib.qd = pb,
                            pb = ib;
                        Xa = xb
                    }
                    pb.ec = null;
                    rb *= 2
                } while (gb > 1)
            }
            for (Wa = V; V.ia !== V.next; ) {
                Xa = V.ia;
                xb = V.next;
                if (Ca)
                    pb = R(V, na, Fa, Ca);
                else
                    a: {
                        var Qb = V;
                        pb = Qb.ia;
                        tb = Qb.next;
                        if (ca(pb, Qb, tb) >= 0) {
                            pb = !1;
                            break a
                        }
                        gb = pb.x;
                        ob = Qb.x;
                        rb = tb.x;
                        ib = pb.y;
                        Qb = Qb.y;
                        let rc = tb.y
                            , nc = gb < ob ? gb < rb ? gb : rb : ob < rb ? ob : rb
                            , Yb = ib < Qb ? ib < rc ? ib : rc : Qb < rc ? Qb : rc
                            , cc = gb > ob ? gb > rb ? gb : rb : ob > rb ? ob : rb
                            , hc = ib > Qb ? ib > rc ? ib : rc : Qb > rc ? Qb : rc;
                        for (tb = tb.next; tb !== pb; ) {
                            if (tb.x >= nc && tb.x <= cc && tb.y >= Yb && tb.y <= hc && ba(gb, ib, ob, Qb, rb, rc, tb.x, tb.y) && ca(tb.ia, tb, tb.next) >= 0) {
                                pb = !1;
                                break a
                            }
                            tb = tb.next
                        }
                        pb = !0
                    }
                if (pb)
                    da.push(Xa.i / ia | 0),
                    da.push(V.i / ia | 0),
                    da.push(xb.i / ia | 0),
                    wa(V),
                    Wa = V = xb.next;
                else if (V = xb,
                V === Wa) {
                    if (Na) {
                        if (1 === Na) {
                            V = O(V);
                            Na = da;
                            Wa = ia;
                            Xa = V;
                            do {
                                xb = Xa.ia,
                                pb = Xa.next.next,
                                !fa(xb, pb) && la(xb, Xa, Xa.next, pb) && qa(xb, pb) && qa(pb, xb) && (Na.push(xb.i / Wa | 0),
                                Na.push(Xa.i / Wa | 0),
                                Na.push(pb.i / Wa | 0),
                                wa(Xa),
                                wa(Xa.next),
                                Xa = V = pb),
                                Xa = Xa.next
                            } while (Xa !== V);
                            V = O(Xa);
                            Q(V, da, ia, na, Fa, Ca, 2)
                        } else if (2 === Na)
                            a: {
                                Na = V;
                                do {
                                    for (Wa = Na.next.next; Wa !== Na.ia; ) {
                                        if (Xa = Na.i !== Wa.i) {
                                            Xa = Na;
                                            xb = Wa;
                                            if (pb = Xa.next.i !== xb.i && Xa.ia.i !== xb.i) {
                                                b: {
                                                    pb = Xa;
                                                    do {
                                                        if (pb.i !== Xa.i && pb.next.i !== Xa.i && pb.i !== xb.i && pb.next.i !== xb.i && la(pb, pb.next, Xa, xb)) {
                                                            pb = !0;
                                                            break b
                                                        }
                                                        pb = pb.next
                                                    } while (pb !== Xa);
                                                    pb = !1
                                                }
                                                pb = !pb
                                            }
                                            if (pb) {
                                                if (pb = qa(Xa, xb) && qa(xb, Xa)) {
                                                    pb = Xa;
                                                    gb = !1;
                                                    ob = (Xa.x + xb.x) / 2;
                                                    rb = (Xa.y + xb.y) / 2;
                                                    do {
                                                        pb.y > rb !== pb.next.y > rb && pb.next.y !== pb.y && ob < (pb.next.x - pb.x) * (rb - pb.y) / (pb.next.y - pb.y) + pb.x && (gb = !gb),
                                                        pb = pb.next
                                                    } while (pb !== Xa);
                                                    pb = gb
                                                }
                                                pb = pb && (ca(Xa.ia, Xa, xb.ia) || ca(Xa, xb.ia, xb)) || fa(Xa, xb) && ca(Xa.ia, Xa, Xa.next) > 0 && ca(xb.ia, xb, xb.next) > 0
                                            }
                                            Xa = pb
                                        }
                                        if (Xa) {
                                            V = ya(Na, Wa);
                                            Na = O(Na, Na.next);
                                            V = O(V, V.next);
                                            Q(Na, da, ia, na, Fa, Ca, 0);
                                            Q(V, da, ia, na, Fa, Ca, 0);
                                            break a
                                        }
                                        Wa = Wa.next
                                    }
                                    Na = Na.next
                                } while (Na !== V)
                            }
                    } else
                        Q(O(V), da, ia, na, Fa, Ca, 1);
                    break
                }
            }
        }
    }
    function R(V, da, ia, na) {
        var Fa = V.ia
            , Ca = V.next;
        if (ca(Fa, V, Ca) >= 0)
            return !1;
        var Na = Fa.x
            , Wa = V.x
            , Xa = Ca.x
            , ib = Fa.y
            , gb = V.y
            , ob = Ca.y
            , tb = Na < Wa ? Na < Xa ? Na : Xa : Wa < Xa ? Wa : Xa
            , rb = ib < gb ? ib < ob ? ib : ob : gb < ob ? gb : ob
            , pb = Na > Wa ? Na > Xa ? Na : Xa : Wa > Xa ? Wa : Xa
            , xb = ib > gb ? ib > ob ? ib : ob : gb > ob ? gb : ob
            , Qb = W(tb, rb, da, ia, na);
        da = W(pb, xb, da, ia, na);
        ia = V.qd;
        for (V = V.ec; ia && ia.z >= Qb && V && V.z <= da; ) {
            if (ia.x >= tb && ia.x <= pb && ia.y >= rb && ia.y <= xb && ia !== Fa && ia !== Ca && ba(Na, ib, Wa, gb, Xa, ob, ia.x, ia.y) && ca(ia.ia, ia, ia.next) >= 0)
                return !1;
            ia = ia.qd;
            if (V.x >= tb && V.x <= pb && V.y >= rb && V.y <= xb && V !== Fa && V !== Ca && ba(Na, ib, Wa, gb, Xa, ob, V.x, V.y) && ca(V.ia, V, V.next) >= 0)
                return !1;
            V = V.ec
        }
        for (; ia && ia.z >= Qb; ) {
            if (ia.x >= tb && ia.x <= pb && ia.y >= rb && ia.y <= xb && ia !== Fa && ia !== Ca && ba(Na, ib, Wa, gb, Xa, ob, ia.x, ia.y) && ca(ia.ia, ia, ia.next) >= 0)
                return !1;
            ia = ia.qd
        }
        for (; V && V.z <= da; ) {
            if (V.x >= tb && V.x <= pb && V.y >= rb && V.y <= xb && V !== Fa && V !== Ca && ba(Na, ib, Wa, gb, Xa, ob, V.x, V.y) && ca(V.ia, V, V.next) >= 0)
                return !1;
            V = V.ec
        }
        return !0
    }
    function S(V, da) {
        return V.x - da.x
    }
    function W(V, da, ia, na, Fa) {
        V = (V - ia) * Fa | 0;
        da = (da - na) * Fa | 0;
        V = 16711935 & (V | V << 8);
        V = 252645135 & (V | V << 4);
        V = 858993459 & (V | V << 2);
        da = 16711935 & (da | da << 8);
        da = 252645135 & (da | da << 4);
        da = 858993459 & (da | da << 2);
        return 1431655765 & (V | V << 1) | (1431655765 & (da | da << 1)) << 1
    }
    function ba(V, da, ia, na, Fa, Ca, Na, Wa) {
        return (Fa - Na) * (da - Wa) >= (V - Na) * (Ca - Wa) && (V - Na) * (na - Wa) >= (ia - Na) * (da - Wa) && (ia - Na) * (Ca - Wa) >= (Fa - Na) * (na - Wa)
    }
    function ca(V, da, ia) {
        return (da.y - V.y) * (ia.x - da.x) - (da.x - V.x) * (ia.y - da.y)
    }
    function fa(V, da) {
        return V.x === da.x && V.y === da.y
    }
    function la(V, da, ia, na) {
        var Fa = ka(ca(V, da, ia))
            , Ca = ka(ca(V, da, na))
            , Na = ka(ca(ia, na, V))
            , Wa = ka(ca(ia, na, da));
        return !!(Fa !== Ca && Na !== Wa || 0 === Fa && Z(V, ia, da) || 0 === Ca && Z(V, na, da) || 0 === Na && Z(ia, V, na) || 0 === Wa && Z(ia, da, na))
    }
    function Z(V, da, ia) {
        return da.x <= Math.max(V.x, ia.x) && da.x >= Math.min(V.x, ia.x) && da.y <= Math.max(V.y, ia.y) && da.y >= Math.min(V.y, ia.y)
    }
    function ka(V) {
        return V > 0 ? 1 : V < 0 ? -1 : 0
    }
    function qa(V, da) {
        return ca(V.ia, V, V.next) < 0 ? ca(V, da, V.next) >= 0 && ca(V, V.ia, da) >= 0 : ca(V, da, V.ia) < 0 || ca(V, V.next, da) < 0
    }
    function ya(V, da) {
        var ia = new xa(V.i,V.x,V.y)
            , na = new xa(da.i,da.x,da.y)
            , Fa = V.next
            , Ca = da.ia;
        V.next = da;
        da.ia = V;
        ia.next = Fa;
        Fa.ia = ia;
        na.next = ia;
        ia.ia = na;
        Ca.next = na;
        na.ia = Ca;
        return na
    }
    function ja(V, da, ia, na) {
        V = new xa(V,da,ia);
        na ? (V.next = na.next,
        V.ia = na,
        na.next.ia = V,
        na.next = V) : (V.ia = V,
        V.next = V);
        return V
    }
    function wa(V) {
        V.next.ia = V.ia;
        V.ia.next = V.next;
        V.qd && (V.qd.ec = V.ec);
        V.ec && (V.ec.qd = V.qd)
    }
    function xa(V, da, ia) {
        this.i = V;
        this.x = da;
        this.y = ia;
        this.next = this.ia = null;
        this.z = 0;
        this.ec = this.qd = null;
        this.xB = !1
    }
    function va(V) {
        var da = V.length, ia;
        (ia = da > 2) && (da = V[da - 1],
        ia = V[0],
        ia = da.x === ia.x && da.y === ia.y);
        ia && V.pop()
    }
    function Ba(V, da) {
        for (let ia = 0; ia < da.length; ia++)
            V.push(da[ia].x),
            V.push(da[ia].y)
    }
    function Ja(V, da, ia) {
        for (var na = V.length >> 1, Fa, Ca, Na = V[2 * na - 2] - da, Wa = V[2 * na - 1] - ia, Xa, ib = 0; ib < na; ib++)
            Ca = Wa,
            Na = V[2 * ib] - da,
            Wa = V[2 * ib + 1] - ia,
            Ca != Wa && (Xa = Wa > Ca);
        var gb = 0;
        for (ib = 0; ib < na; ib++)
            if (Fa = Na,
            Ca = Wa,
            Na = V[2 * ib] - da,
            Wa = V[2 * ib + 1] - ia,
            !(Ca < 0 && Wa < 0 || Ca > 0 && Wa > 0 || Fa < 0 && Na < 0)) {
                if (Ca == Wa && Math.min(Fa, Na) <= 0)
                    return !0;
                if (Ca != Wa) {
                    Fa += (Na - Fa) * -Ca / (Wa - Ca);
                    if (0 == Fa)
                        return !0;
                    Fa > 0 && gb++;
                    0 == Ca && Xa && Wa > Ca && gb--;
                    0 == Ca && !Xa && Wa < Ca && gb--;
                    Xa = Wa > Ca
                }
            }
        return 1 == (1 & gb)
    }
    function Ta(V, da, ia) {
        var na = V.length
            , Fa = [];
        for (ia < da && (ia += na); da <= ia; da++)
            Fa.push(V[da % na]);
        return Fa
    }
    function Ia(V, da) {
        for (var ia = V.length; ; )
            if (da = (da + 1) % ia,
            V[da].Ye)
                return da
    }
    function eb(V, da, ia, na, Fa) {
        var Ca = V.x - da.x
            , Na = ia.x - na.x
            , Wa = V.y - da.y
            , Xa = ia.y - na.y
            , ib = Ca * Xa - Wa * Na;
        if (0 == ib)
            return null;
        var gb = V.x * da.y - V.y * da.x
            , ob = ia.x * na.y - ia.y * na.x;
        Fa.x = (gb * Na - Ca * ob) / ib;
        Fa.y = (gb * Xa - Wa * ob) / ib;
        return mb(Fa, V, da) && mb(Fa, ia, na) ? Fa : null
    }
    function mb(V, da, ia) {
        var na = Math.min(da.x, ia.x)
            , Fa = Math.max(da.x, ia.x)
            , Ca = Math.min(da.y, ia.y);
        da = Math.max(da.y, ia.y);
        return na == Fa ? Ca <= V.y && V.y <= da : Ca == da ? na <= V.x && V.x <= Fa : na <= V.x + 1e-10 && V.x - 1e-10 <= Fa && Ca <= V.y + 1e-10 && V.y - 1e-10 <= da
    }
    function sb(V, da) {
        return {
            x: V,
            y: da,
            Sa: 0,
            Ye: !1
        }
    }
    function ub(V, da) {
        var ia = da.x - V.x;
        V = da.y - V.y;
        return ia * ia + V * V
    }
    function Ab(V, da, ia) {
        var na = !1
            , Fa = !1;
        Ea(V, ia ? (Ca, Na) => {
            Na < da - .001 ? na = !0 : Na > da + .001 && (Fa = !0)
        }
        : Ca => {
            Ca < da - .001 ? na = !0 : Ca > da + .001 && (Fa = !0)
        }
        );
        return na && Fa ? 2 : na ? 0 : 1
    }
    function $a(V, da, ia) {
        var na = []
            , Fa = []
            , Ca = !1;
        V.forEach(Na => {
            Na.side = Ab(Na, da, ia);
            2 === Na.side ? Ca = !0 : 0 === Na.side ? na.push(Na) : 1 === Na.side && Fa.push(Na)
        }
        );
        Ca && console.log("found mixed ones!");
        return [na, Fa]
    }
    function kb(V, da) {
        var ia = []
            , na = [];
        V.forEach(Fa => {
            Fa = $a(qk.kt(Fa, da, -9999999, da, 9999999), da);
            ia = ia.concat(Fa[0]);
            na = na.concat(Fa[1])
        }
        );
        return [ia, na]
    }
    function Ma(V, da) {
        var ia = []
            , na = [];
        V.forEach(Fa => {
            Fa = $a(qk.kt(Fa, -9999999, da, 9999999, da), da, 1);
            ia = ia.concat(Fa[0]);
            na = na.concat(Fa[1])
        }
        );
        return [ia, na]
    }
    function La(V, da, ia, na) {
        for (var Fa = {}, Ca = ia.xMin + da; Ca < ia.xMax + da; Ca += da) {
            var Na = kb(V, Ca);
            if (null === Na)
                continue;
            V = Na[1];
            let Wa = Na[0];
            for (Na = ia.yMin + da; Na < ia.yMax + da; Na += da) {
                let Xa = Ma(Wa, Na);
                if (null !== Xa && (Wa = Xa[1],
                Xa[0].length)) {
                    let ib = Math.round(100 * Ca) + "-" + Math.round(100 * Na);
                    if (1 === Xa[0].length && 8 === Xa[0][0].length) {
                        let gb = Xa[0][0];
                        Math.abs(gb[0] - gb[2]) + Math.abs(gb[0] - Ca) + Math.abs(gb[1] - gb[7]) + Math.abs(gb[7] - Na) + Math.abs(gb[3] - gb[5]) + Math.abs(gb[5] - (Na - da)) + Math.abs(gb[4] - gb[6]) + Math.abs(gb[6] - (Ca - da)) < .01 && (Xa[0].fha = !0)
                    }
                    na || (Fa[ib] = Xa[0]);
                    !na || na[ib] && na[ib].fha || (Fa[ib] = Xa[0])
                }
            }
        }
        return Fa
    }
    function ta(V, da, ia) {
        var na = V.reduce( (gb, ob) => {
            gb.push(ob.x, ob.y);
            return gb
        }
        , [])
            , Fa = {
            xMin: 1 / 0,
            yMin: 1 / 0,
            xMax: -1 / 0,
            yMax: -1 / 0
        };
        V.forEach(gb => {
            gb.x < Fa.xMin && (Fa.xMin = gb.x);
            gb.x > Fa.xMax && (Fa.xMax = gb.x);
            gb.y < Fa.yMin && (Fa.yMin = gb.y);
            gb.y > Fa.yMax && (Fa.yMax = gb.y)
        }
        );
        V = da.map(gb => gb.reduce( (ob, tb) => {
            ob.push(tb.x, tb.y);
            return ob
        }
        , []));
        var Ca = La(V, ia, Fa)
            , Na = La([na], ia, Fa, Ca)
            , Wa = []
            , Xa = []
            , ib = 0;
        Object.keys(Na).forEach(gb => {
            var ob = Ca[gb];
            ob && ob.forEach(tb => {
                for (var rb = 0, pb = tb.length; rb < pb; rb += 2)
                    new Tf(tb[rb],tb[rb + 1])
            }
            );
            Na[gb].forEach(tb => {
                for (var rb = [], pb = 0, xb = tb.length; pb < xb; pb += 2) {
                    var Qb = new Tf(tb[pb],tb[pb + 1]);
                    Wa.push(Qb);
                    rb.push(Qb)
                }
                tb = Bp.B(rb);
                pb = 0;
                for (xb = tb.length; pb < xb; pb++)
                    Qb = tb[pb],
                    Qb[0] += ib,
                    Qb[1] += ib,
                    Qb[2] += ib,
                    Xa.push(Qb);
                ib += rb.length
            }
            )
        }
        );
        return {
            vertices: Wa,
            faces: Xa
        }
    }
    function Ea(V, da) {
        for (var ia = 0, na = V.length; ia < na; ia += 2)
            da(V[ia], V[ia + 1])
    }
    function Ya(V, da, ia, na, Fa) {
        function Ca(Sc, Bc, Kc) {
            rk[Gi++] = Sc;
            rk[Gi++] = Bc;
            rk[Gi++] = Kc
        }
        var Na = Fa.steps
            , Wa = Fa.depth
            , Xa = Fa.bevelEnabled
            , ib = Fa.bevelSide
            , gb = Fa.bevelSize
            , ob = Fa.bevelThickness
            , tb = Fa.bevelOffset
            , rb = Fa.bevelSegments
            , pb = Fa.gridSize;
        Fa = Fa.IT;
        for (var xb = 0; xb < Gi; xb++)
            rk[xb] = 0;
        Gi = 0;
        var Qb = da.Qd;
        da = da.m8;
        Bp.A(da) || (da = da.reverse());
        da = E(da);
        var rc = [];
        xb = 0;
        for (var nc = da.length, Yb = nc - 1, cc = xb + 1; xb < nc; xb++,
        Yb++,
        cc++)
            Yb === nc && (Yb = 0),
            cc === nc && (cc = 0),
            rc[xb] = H(da[xb], da[Yb], da[cc]);
        for (xb = 0; xb < da.length; xb++)
            da[xb] = F(da[xb], rc[xb], tb);
        for (tb = 0; tb < rb; tb++)
            for (xb = tb / rb,
            Yb = ob * Math.cos(xb * Math.PI / 2),
            cc = gb * Math.sin(xb * Math.PI / 2),
            xb = 0,
            nc = da.length; xb < nc; xb++) {
                let Sc = F(da[xb], rc[xb], cc);
                Ca(Sc.x, Sc.y, -Yb)
            }
        for (xb = 1; xb <= Na; xb++)
            for (tb = 0; tb < da.length; tb++)
                nc = Xa ? F(da[tb], rc[tb], gb) : da[tb],
                Ca(nc.x, nc.y, Wa / Na * xb);
        Ga(V, ia, da.length, rk, na, Fa, Na, rb, ib, da);
        for (var hc = 0; hc < 2; hc++) {
            Na = ta(da, Qb, pb);
            Xa = Na.vertices;
            let Sc = Gi / 3;
            for (ib = 0; ib < Xa.length; ib++)
                Ca(Xa[ib].x, Xa[ib].y, 0 === hc ? Wa + ob : -ob);
            (function(Bc, Kc, be, Yd, Od, yf) {
                var ld = Kc.length / 3
                    , Ue = yf.length;
                for (let rh = 0; rh < Ue; rh++) {
                    let kj = yf[rh];
                    var pe = Kc
                        , se = be
                        , sk = Yd
                        , Cf = Od
                        , Ve = kj[1] + Sc
                        , fg = kj[hc ? 0 : 2] + Sc;
                    bb(pe, se, kj[hc ? 2 : 0] + Sc);
                    bb(pe, se, Ve);
                    bb(pe, se, fg);
                    se = pe.length / 3;
                    pe = Cf.Ju(pe, se - 3, se - 2, se - 1);
                    sk.push(pe[0].x, pe[0].y);
                    sk.push(pe[1].x, pe[1].y);
                    sk.push(pe[2].x, pe[2].y)
                }
                be = Bc.groups;
                be.length && be[be.length - 1];
                d(Bc.groups, ld, Kc.length / 3 - ld, 0)
            }
            )(V, ia, rk, na, Fa, Na.faces)
        }
    }
    function Ga(V, da, ia, na, Fa, Ca, Na, Wa, Xa, ib) {
        for (var gb = da.length / 3, ob = ib.length; --ob >= 0; ) {
            let Sc = 0 === ob ? ib.length - 1 : ob - 1;
            var tb, rb = Na + Wa * (2 === Xa ? 2 : 1);
            for (tb = 0; tb < rb; tb++) {
                var pb = ia * tb
                    , xb = ia * (tb + 1)
                    , Qb = 0 + ob + pb
                    , rc = 0 + Sc + pb
                    , nc = 0 + Sc + xb
                    , Yb = 0 + ob + xb;
                if (Oa(na, Qb) && Oa(na, rc) && Oa(na, nc) && Oa(na, Yb)) {
                    pb = da;
                    var cc = na;
                    xb = Fa;
                    var hc = Ca;
                    bb(pb, cc, Qb);
                    bb(pb, cc, rc);
                    bb(pb, cc, Yb);
                    bb(pb, cc, rc);
                    bb(pb, cc, nc);
                    bb(pb, cc, Yb);
                    Qb = pb.length / 3;
                    Qb = hc.Iu(pb, Qb - 6, Qb - 3, Qb - 2, Qb - 1);
                    xb.push(Qb[0].x, Qb[0].y);
                    xb.push(Qb[1].x, Qb[1].y);
                    xb.push(Qb[3].x, Qb[3].y);
                    xb.push(Qb[1].x, Qb[1].y);
                    xb.push(Qb[2].x, Qb[2].y);
                    xb.push(Qb[3].x, Qb[3].y)
                }
            }
        }
        d(V.groups, gb, da.length / 3 - gb, 1)
    }
    function Oa(V, da) {
        return !(3 * da + 2 > Gi) && !isNaN(V[3 * da]) && !isNaN(V[3 * da + 1]) && !isNaN(V[3 * da + 2])
    }
    function bb(V, da, ia) {
        ia *= 3;
        V.push(da[ia++], da[ia++], da[ia])
    }
    function cb(V, da, ia, na) {
        V = ia - V;
        da = na - da;
        return V * V + da * da
    }
    function db(V, da, ia, na, Fa, Ca) {
        V = (ia - V) * (Ca - da) - (Fa - V) * (na - da);
        return V > 0 ? 1 : 0 == V ? 0 : -1
    }
    function lb(V, da) {
        var ia = V[0] - da[0];
        V = V[1] - da[1];
        return ia * ia + V * V
    }
    function Mb(V, da, ia, na, Fa) {
        var Ca = da || []
            , Na = [-9999, 9999]
            , Wa = [9999, 9999]
            , Xa = [-9999, -9999]
            , ib = [9999, -9999];
        V.forEach( (gb, ob) => {
            var tb = gb.length
                , rb = Fa ? ib : Na;
            Fa && 0 === ob && (rb = ib);
            var pb = 0
                , xb = 9999999999999.99;
            for (var Qb = 0; Qb < tb; Qb++) {
                var rc = gb[Qb][0];
                rc = Fa ? rc < na : rc > na;
                rc = lb(gb[Qb], rb) * (rc ? .999 : 1);
                rc < xb && (xb = rc,
                pb = Qb)
            }
            0 !== ob || Fa || (ia = pb);
            rb = Fa ? Xa : Wa;
            Fa && ob === V.length - 1 && (rb = Na);
            Fa || ob !== V.length - 1 || (rb = ib);
            ob = 0;
            xb = 9999999999999.99;
            for (Qb = 0; Qb < tb; Qb++)
                rc = lb(gb[Qb], rb),
                rc < xb && (xb = rc,
                ob = Qb);
            xb = [];
            do {
                rb = Ca[Ca.length - 1];
                Qb = gb[pb];
                Ca.length && rb[0] === Qb[0] && rb[1] === Qb[1] || Ca.push(gb[pb]);
                rb = Fa ? pb - 1 < 0 ? tb - 1 : pb - 1 : (pb + 1) % tb;
                for (Qb = 0; Qb < tb; Qb++)
                    rc = Fa ? tb - Qb - 1 : Qb,
                    Hb(gb[pb], gb[rc], gb[rb]) && (rb = rc);
                xb.includes(rb) ? rb = ob : xb.push(rb);
                void 0 !== rb && (pb = rb)
            } while (pb !== ob);
            na = gb[pb][0]
        }
        );
        Fa || (da = V.slice(),
        da.reverse(),
        Mb(da, Ca, na, ia, !0));
        Ca[0][0] === Ca[Ca.length - 1][0] && Ca[0][1] === Ca[Ca.length - 1][1] || Ca.push(Ca[0].slice());
        return Ca
    }
    function Pb(V) {
        V = V.slice().reverse();
        var da = []
            , ia = [-9999, 9999]
            , na = [9999, 9999]
            , Fa = [-9999, -9999]
            , Ca = [9999, -9999]
            , Na = null
            , Wa = V.length
            , Xa = V.slice()
            , ib = 1 === Wa ? 1 : Wa - 1;
        Xa.reverse();
        Xa = Xa.concat(V.slice(1 === Wa ? 0 : 1));
        V = Xa[ib].slice();
        V.reverse();
        Xa[ib] = V;
        Xa[Xa.length - 1] = [Xa[Xa.length - 1][0]];
        Xa.forEach( (gb, ob) => {
            var tb = 0 === ob && ob !== ib
                , rb = ob === ib && 0 !== ob
                , pb = Wa > 2 && ob < ib && 0 !== ob && ob !== Xa.length - 1
                , xb = Wa > 2 && ob > ib && 0 !== ob && ob !== Xa.length - 1;
            tb || rb || pb || (xb = xb || !0);
            var Qb = gb;
            pb ? Qb = [gb[gb.length - 1]] : xb && (Qb = [gb[0]]);
            Qb.forEach( (rc, nc) => {
                var Yb = rc.length
                    , cc = ia;
                pb || rb && 0 === nc ? cc = na : rb ? cc = Ca : xb && (cc = Fa);
                var hc = 0
                    , Sc = 9999999999999.99;
                for (var Bc = 0; Bc < Yb; Bc++) {
                    var Kc = rc[Bc][0];
                    let be = 0;
                    (tb || rb) && (be = null === Na ? 0 : rb ? Kc < Na : Kc > Na);
                    Kc = lb(rc[Bc], cc) * (be ? .999 : 1);
                    Kc < Sc && (Sc = Kc,
                    hc = Bc)
                }
                cc = na;
                pb || tb && nc === Qb.length - 1 ? cc = Ca : rb ? cc = Fa : xb && (cc = ia);
                rb && nc === Qb.length - 1 && (cc = ia);
                pb || tb && nc === Qb.length - 1 ? cc = Ca : xb && (cc = ia);
                nc = 0;
                Sc = 9999999999999.99;
                for (Bc = 0; Bc < Yb; Bc++)
                    Kc = lb(rc[Bc], cc),
                    Kc < Sc && (Sc = Kc,
                    nc = Bc);
                Sc = [];
                do {
                    cc = da[da.length - 1];
                    Bc = rc[hc];
                    da.length && cc[0] === Bc[0] && cc[1] === Bc[1] || da.push(rc[hc]);
                    cc = (hc + 1) % Yb;
                    for (Bc = 0; Bc < Yb; Bc++)
                        Kc = Bc,
                        Hb(rc[hc], rc[Kc], rc[cc]) && (cc = Kc);
                    Sc.includes(cc) ? cc = nc : Sc.push(cc);
                    void 0 !== cc && (hc = cc)
                } while (hc !== nc);
                Na = rc[hc][0]
            }
            )
        }
        );
        da[0][0] === da[da.length - 1][0] && da[0][1] === da[da.length - 1][1] || da.push(da[0].slice());
        return da
    }
    function Zb(V) {
        var da = V.length;
        if (da < 3)
            return V;
        var ia = 0;
        for (var na = 1; na < da; na++)
            V[na][0] < V[ia][0] && (ia = na);
        na = ia;
        var Fa = []
            , Ca = [];
        do {
            Fa.push(V[na].slice());
            var Na = (na + 1) % da;
            for (let Wa = 0; Wa < da; Wa++)
                Hb(V[na], V[Wa], V[Na]) && (Na = Wa);
            Ca.includes(Na) ? Na = ia : Ca.push(Na);
            na = Na
        } while (na !== ia);
        Fa[0][0] === Fa[Fa.length - 1][0] && Fa[0][1] === Fa[Fa.length - 1][1] || Fa.push(Fa[0].slice());
        return Fa
    }
    function Hb(V, da, ia) {
        return (da[0] - V[0]) * (ia[1] - V[1]) - (da[1] - V[1]) * (ia[0] - V[0]) < 0
    }
    function Rb(V, da) {
        var ia = V[0] - da[0];
        V = V[1] - da[1];
        return ia * ia + V * V
    }
    function fb(V) {
        var da = V[0]
            , ia = V[V.length - 1];
        da[0] === ia[0] && da[1] === ia[1] || V.push([da[0], da[1]])
    }
    function qb(V) {
        var da = V.length
            , ia = V[0]
            , na = V[V.length - 2]
            , Fa = V[0];
        V.forEach( (Ca, Na) => {
            if (Na + 1 === da)
                V[Na] = [Ca[0], Ca[1], 0, V[0][3], V[0][4]];
            else {
                var Wa = V[Na + 1];
                ia = na;
                na = Fa;
                Fa = Wa;
                var Xa = [na[0] - ia[0], na[1] - ia[1]]
                    , ib = [Fa[0] - na[0], Fa[1] - na[1]];
                Xa = (Xa[0] * ib[0] + Xa[1] * ib[1]) / (Math.sqrt(Xa[0] * Xa[0] + Xa[1] * Xa[1]) * Math.sqrt(ib[0] * ib[0] + ib[1] * ib[1]));
                Xa = Math.max(-1, Math.min(1, Xa));
                Xa = Math.acos(Xa);
                (na[0] - ia[0]) * (Fa[1] - ia[1]) - (Fa[0] - ia[0]) * (na[1] - ia[1]) < 0 && (Xa = -Xa);
                ib = Xa / Math.PI;
                Xa = Math.cbrt(Math.max(0, ib));
                ib = Math.cbrt(Math.max(0, -ib));
                Math.sqrt(Rb(Ca, Wa)) < 1 && Math.sqrt(Rb(Ca, ia)) < 1 && (Xa *= Xa,
                ib *= ib);
                V[Na] = [Ca[0], Ca[1], Math.sqrt(Rb(Ca, Wa)), Xa, ib]
            }
        }
        )
    }
    function Nb(V, da) {
        var ia = []
            , na = []
            , Fa = new tk;
        Fa.D = 1;
        var Ca = new Xh;
        Ca.C = 1;
        for (var Na = 0; Na < V.length; Na++) {
            var Wa = V[Na];
            if ("M" == Wa.type)
                na.length && (na = $b(na, da),
                fb(na),
                ia.push(na)),
                na = [[Wa.x, Wa.y]];
            else if ("L" == Wa.type)
                na.push([Wa.x, Wa.y]);
            else if ("Q" == Wa.type) {
                var Xa = na.pop();
                Fa.init(Xa[0], Xa[1], Wa.x1, Wa.y1, Wa.x, Wa.y);
                na = na.concat(Fa.points)
            } else if ("C" == Wa.type)
                Xa = na.pop(),
                Ca.init(Xa[0], Xa[1], Wa.x1, Wa.y1, Wa.x2, Wa.y2, Wa.x, Wa.y),
                na = na.concat(Ca.points);
            else {
                if ("Z" != Wa.type)
                    throw Wa;
                1 === na.length ? na.length = 0 : na.length && fb(na)
            }
        }
        na.length && (na = $b(na, da),
        fb(na),
        ia.push(na));
        ia.forEach(ib => {
            for (var gb = 0, ob = ib[0], tb = ib.length, rb = 1; rb < tb; rb++) {
                let pb = ib[rb];
                gb += (pb[0] - ob[0]) * (pb[1] + ob[1]);
                ob = pb
            }
            return ib.Dr = gb > 0
        }
        );
        ia.forEach(ib => qb(ib));
        return ia
    }
    function $b(V, da) {
        var ia = [1e-6, 1e-5]
            , na = [];
        V.forEach( (Fa, Ca) => {
            0 != Ca && Math.abs(Fa[0] - ia[0]) < da && Math.abs(Fa[1] - ia[1]) < da ? (na[na.length - 1][0] = Fa[0],
            na[na.length - 1][1] = Fa[1]) : (na.push(Fa),
            ia[0] = Fa[0],
            ia[1] = Fa[1])
        }
        );
        return na
    }
    function ec(V) {
        var da = [];
        V.forEach(ia => ia.forEach(na => {
            da.push(na)
        }
        ));
        return da
    }
    function Ib(V, da, ia, na, Fa, Ca, Na, Wa, Xa, ib) {
        da = Ca / da;
        Na = Math.round(Na / da);
        na = {
            width: 0,
            height: 0,
            buffer: ia,
            cutoff: na,
            data: null,
            m2: 0,
            s2: 0,
            o2: 0,
            Pu: 0,
            q2: 0,
            bla: Math.round(Fa / da)
        };
        Wa = V.hga || Nb(V.commands, Wa);
        if (!Wa.length)
            return na;
        V.hga = Wa;
        Wa = Wa.map(pb => {
            var xb = pb.map(Qb => Qb.slice());
            xb.Dr = pb.Dr;
            return xb
        }
        );
        0 === Xa && 0 === ib || Wa.forEach(pb => {
            var xb = pb.Dr;
            Fb(pb, xb ? -Xa : Xa, xb ? -ib : ib)
        }
        );
        na.xh = Wa;
        Fa = V = 1 / 0;
        Ca = da = -1 / 0;
        for (var gb = 0; gb < Wa.length; gb++)
            for (var ob = Wa[gb], tb = 0; tb < ob.length; tb++) {
                var rb = ob[tb];
                rb[0] > da && (da = rb[0]);
                rb[0] < V && (V = rb[0]);
                rb[1] > Ca && (Ca = rb[1]);
                rb[1] < Fa && (Fa = rb[1])
            }
        V = Math.round(V);
        Fa = Math.round(Fa);
        da = Math.round(da);
        Ca = Math.round(Ca);
        for (gb = 0; gb < Wa.length; gb++)
            for (ob = Wa[gb],
            tb = 0; tb < ob.length; tb++)
                rb = ob[tb],
                rb[0] += -V,
                rb[1] += -Fa;
        Wa = na.xh.filter(pb => !pb.Dr);
        na.g0 = $b(Zb(ec(Wa)), .1);
        na.CE = na.g0.map(pb => pb.slice());
        if (da - V === 0)
            return na;
        na.m2 = V;
        na.s2 = da - V;
        na.o2 = -Fa;
        na.Pu = Ca - Fa;
        na.q2 = -Fa - Na;
        na.width = na.s2 + 2 * ia;
        na.height = na.Pu + 2 * ia;
        return na
    }
    function Fb(V, da, ia) {
        var na = V[0]
            , Fa = [];
        V.forEach( (Ca, Na) => {
            Na != V.length - 1 && (Ca = na,
            na = V[Na + 1],
            Fa.push(new Hl(Ca[0],Ca[1],na[0],na[1])))
        }
        );
        da = new Ms(Fa,-da,-ia).D();
        for (ia = 0; ia < da.bF.length; ia++) {
            let Ca = da.bF[ia];
            V[ia][0] = Ca.x1;
            V[ia][1] = Ca.y1;
            ia == da.bF.length - 1 && (V[V.length - 1][0] = Ca.x2,
            V[V.length - 1][1] = Ca.y2)
        }
    }
    function Lb(V, da) {
        var ia = da % 8;
        return (V[Math.floor(da / 8)] & 1 << 7 - ia) >> 7 - ia
    }
    function Sb(V, da, ia) {
        var na = Math.floor(da / 8);
        da %= 8;
        V = (V[na] << 8) + V[na + 1];
        return (V & 65535 >> da) >> 16 - (da + ia)
    }
    function Db(V, da, ia) {
        var na = Math.floor(da / 8);
        da %= 8;
        V = (V[na] << 16) + (V[na + 1] << 8) + V[na + 2];
        return (V & 16777215 >> da) >> 24 - (da + ia)
    }
    function Xb(V) {
        var da = this;
        da.stream = V;
        da.pos = 0;
        da.read = function(ia) {
            var na;
            1 == ia ? na = Lb : ia <= 9 ? na = Sb : ia <= 17 && (na = Db);
            na = na(da.stream, da.pos, ia);
            da.pos += ia;
            return na
        }
    }
    function Ob(V) {
        var [da,ia,na,,Fa] = V;
        V = atob(Fa);
        var Ca = new Uint8Array(V.length);
        for (var Na = 0; Na < V.length; Na++)
            Ca[Na] = V.charCodeAt(Na);
        V = new Xb(Ca);
        Ca = [];
        for (Na = 0; Na < na; Na++)
            Ca[Na] = V.read(da);
        if (ia)
            for (Na = 0; Na < na; Na++)
                Ca[Na] += ia;
        return Ca
    }
    function Ub(V, da, ia, na, Fa, Ca, Na) {
        ia = ia || 3553;
        V.bindTexture(ia, da);
        V.texParameteri(ia, 10241, na || 9729);
        V.texParameteri(ia, 10240, Fa || 9729);
        V.texParameteri(ia, 10242, Ca || 33071);
        V.texParameteri(ia, 10243, Na || 33071)
    }
    function ac(V, da, ia, na) {
        na = void 0 === na ? 1 : na;
        var Fa = V.createFramebuffer();
        V.bindFramebuffer(36160, Fa);
        for (var Ca = [], Na = [], Wa = null, Xa = 0; Xa < na; Xa++) {
            let ib = Fc(V, da, ia)
                , gb = 36064 + Xa;
            V.framebufferTexture2D(36160, gb, 3553, ib, 0);
            Ca.push(ib);
            Na.push(gb)
        }
        return Wa = {
            outTextures: Ca,
            drawBuffers: Na,
            Ce: Fa,
            width: da,
            height: ia,
            destroy: () => {
                V.bindFramebuffer(36160, null);
                for (let ib = 0; ib < Ca.length; ib++)
                    V.deleteTexture(Ca[ib]);
                V.deleteFramebuffer(Fa)
            }
            ,
            resize: (ib, gb) => {
                V.bindFramebuffer(36160, Fa);
                V.drawBuffers(Na);
                V.viewport(0, 0, ib, gb);
                V.clearColor(0, 0, 0, 0);
                V.clearDepth(1);
                V.clear(16640);
                Ca.forEach(ob => {
                    V.bindTexture(3553, ob);
                    V.defaultPixelStore();
                    V.texImage2D(3553, 0, 6408, ib, gb, 0, 6408, 5121, null)
                }
                );
                Wa.width = ib;
                Wa.height = gb
            }
        }
    }
    function Fc(V, da, ia) {
        var na = V.createTexture();
        Ub(V, na);
        V.defaultPixelStore();
        V.texImage2D(3553, 0, 6408, da, ia, 0, 6408, 5121, null);
        return na
    }
    function Ic(V, da, ia, na, Fa, Ca) {
        na = void 0 !== na && na;
        Fa = void 0 !== Fa && Fa;
        Ca = void 0 !== Ca && Ca;
        var Na = V.createBuffer();
        V.bindBuffer(34962, Na);
        Array.isArray(da) && (da = new Float32Array(da));
        V.bufferData(34962, da, na ? 35048 : 35044);
        Na.o3 = na;
        Na.Gma = Fa;
        Na.itemSize = ia;
        Na.count = da.length / ia;
        Na.array = da;
        Fa && !Ca && (Na.vI = Ic(V, da, ia, na, Fa, !0),
        Na.vI.vI = Na);
        return Na
    }
    function zd(V, da, ia) {
        ia = void 0 === ia ? null : ia;
        V.bindBuffer(34962, da);
        if (null === ia)
            V.bufferData(34962, da.array, 35044);
        else {
            if (ia.includes(NaN))
                throw Error("NaN in bufferArray");
            Array.isArray(ia) && (ia = new Float32Array(ia));
            V.bufferData(34962, ia, 35044);
            da.count = ia.length / da.itemSize;
            da.array = ia
        }
    }
    function Uc(V) {
        return [V.r / 255, V.g / 255, V.b / 255, V.a]
    }
    function Ad(V, da) {
        -1 !== V.indexOf("function(") && (V = V.replace("function(", `function ${da}(`));
        var ia = {};
        window.tmpExport = ia;
        eval('tmpExport["' + da + '"]=' + V);
        return ia[da]
    }
    function Jb(V, da) {
        Object.keys(da).forEach(ia => {
            if (0 === ia.indexOf("DEFINE_"))
                if (!0 === da[ia])
                    V = "#define " + ia.slice(7) + "\n" + V;
                else
                    for (var na; -1 !== (na = V.indexOf("#ifdef " + ia.slice(7))); ) {
                        let Fa = V.indexOf("#endif", na);
                        V = V.slice(0, na) + V.slice(Fa + 6)
                    }
        }
        );
        Object.keys(da).forEach(ia => {
            0 !== ia.indexOf("DEFINE_") && (V = V.replaceAll(ia, da[ia]))
        }
        );
        return "\n" + V
    }
    function ud(V) {
        var da = V.indexOf("#feedback ")
            , ia = []
            , na = !1;
        if (-1 !== da) {
            let Fa = V.indexOf("\n", da + 10);
            ia = V.slice(da + 10, Fa).split(" ").map(Ca => Ca.trim());
            na = "discard" === ia[0];
            ia = ia.slice(1).map(Ca => Ca.split("="));
            V = V.slice(0, da) + V.slice(Fa)
        }
        return [-1 !== da, V, ia, na]
    }
    function Kd(V, da, ia, na, Fa, Ca) {
        V = V.getShaderInfoLog(ia);
        na.push({
            type: da,
            script: Fa,
            info: V,
            Nz: Ca
        });
        na = V.indexOf(": ");
        Ca = V.indexOf(": ", na + 2);
        [,na] = V.slice(na + 2, Ca).split(":");
        na = parseInt(na, 10);
        Fa = Fa.split("\n");
        Ca = [];
        ia = Math.max(1, na - 10);
        for (var Na = Math.min(Fa.length, na + 10); ia < Na; ia++) {
            let Wa = na === ia ? "%c" : "";
            Ca.push("" + Wa + ia + "  " + Fa[ia - 1] + Wa);
            Wa && Ca.push(`%c${V}%c`)
        }
        console.log("Error in", da);
        console.log(Ca.join("\n"), "color: #ff3333;", "", "color: white");
        console.log(V);
        return !1
    }
    function Fd(V, da, ia, na, Fa) {
        da = 2 * ia + da;
        ia = 0;
        var Ca = V.length
            , Na = 0
            , Wa = [];
        for (let ib = 0; ib + da <= Fa && ia < Ca; ib += Na)
            for (let gb = 0; gb + da <= na && ia < Ca; gb += Xa) {
                var Xa = V[ia];
                let ob = Xa.width
                    , tb = Xa.height;
                Wa.push({
                    data: Xa.data,
                    w: ob,
                    h: tb,
                    x: gb,
                    y: ib,
                    top: Xa.q2,
                    advance: Xa.bla,
                    m_: Xa.m2,
                    n_: Xa.o2,
                    char: Xa.char,
                    Pu: Xa.Pu
                });
                Xa = ob;
                Na = Math.max(Na, tb);
                ia++
            }
        if (ia < Ca - 1)
            throw Error(`Not all characters drawn ${ia} / ` + Ca);
        return Wa
    }
    function ue(V) {
        var da = Ob(V[1]);
        V = Ob(V[0]).map(Na => Cp[Na]);
        for (var ia = [], na = 0, Fa = 0, Ca = V.length; Fa < Ca; Fa++) {
            let Na = V[Fa];
            if (Fa < Ca - 1 && "M" === Na && "Z" === V[Fa + 1]) {
                Fa++;
                continue
            }
            let Wa = {
                type: Na
            };
            if ("M" === Na || "L" === Na)
                Wa.x = da[na++],
                Wa.y = da[na++];
            else if ("Q" === Na)
                Wa.x = da[na++],
                Wa.y = da[na++],
                Wa.x1 = da[na++],
                Wa.y1 = da[na++];
            else if ("C" === Na)
                Wa.x = da[na++],
                Wa.y = da[na++],
                Wa.x1 = da[na++],
                Wa.y1 = da[na++],
                Wa.x2 = da[na++],
                Wa.y2 = da[na++];
            else if ("Z" !== Na)
                throw "Unsupported " + Na;
            ia.push(Wa)
        }
        return {
            commands: ia
        }
    }
    function Jd(V) {
        var da = [9999999999.9, 9999999999.9, -9999999999.9, -9999999999.9];
        V.forEach(ia => {
            da[0] = Math.min(da[0], ia[0]);
            da[1] = Math.min(da[1], ia[1]);
            da[2] = Math.max(da[2], ia[0]);
            da[3] = Math.max(da[3], ia[1])
        }
        );
        return da
    }
    function $d(V, da, ia, na, Fa) {
        V.bindFramebuffer(V.READ_FRAMEBUFFER, da.Ce);
        V.bindFramebuffer(V.DRAW_FRAMEBUFFER, ia.Ce);
        for (var Ca = Array(ia.outTextures.length).fill(V.NONE), Na = 0; Na < ia.outTextures.length; Na++)
            V.readBuffer(da.drawBuffers[Na]),
            Ca[Na] = ia.drawBuffers[Na],
            V.drawBuffers(Ca),
            V.blitFramebuffer(0, 0, na, Fa, 0, 0, na, Fa, V.COLOR_BUFFER_BIT, V.NEAREST),
            Ca[Na] = V.NONE
    }
    function ff(V, da, ia, na, Fa, Ca, Na) {
        var Wa = 0
            , Xa = 0
            , ib = 0
            , gb = 1
            , ob = 0;
        for (let pb = 0, xb = ia.length; pb < xb; pb++) {
            var tb = Array.isArray(na) ? na[pb] : na;
            let Qb = tb / Fa * 2;
            tb *= 1 / Na;
            if ("\n" === ia[pb]) {
                ob = ob || Wa;
                Wa = 0;
                gb++;
                continue
            }
            var rb = da[ia[pb]];
            let rc = rb.advance;
            Xa = Math.max(Xa, rb.Pu);
            ib = Math.max(ib, rb.Pu * Qb);
            Wa += rc * Qb;
            void 0 !== ia[pb + 1] && (rb = fe(V.kernings, ia[pb], ia[pb + 1]),
            Wa += rb * tb + Ca * Qb)
        }
        return [ob || Wa, ib, Xa, gb]
    }
    function qe(V, da, ia) {
        if (Array.isArray(V)) {
            let Fa = 0;
            for (var na = da; na < da + ia; na++)
                Fa += V[na];
            V = Fa / ia
        }
        return V
    }
    function fe(V, da, ia) {
        V = V[da + ia];
        void 0 === V && (V = 0);
        return V
    }
    function yd(V, da) {
        var ia = V.Sp
            , na = void 0 !== V.PP ? V.PP : V.lineHeightIn
            , Fa = V.fontConfig.sdfFontSize
            , Ca = V.unitsPerEm
            , Na = V.F3
            , Wa = V.nb
            , Xa = []
            , ib = []
            , gb = V.fontSize / V.fontConfig.sdfFontSize * V.pixelRatio * V.auraRangeBuffer
            , ob = V.fontConfig.text.split("\n")
            , tb = ob.length
            , rb = 0
            , pb = []
            , xb = 0
            , Qb = 0;
        ob.forEach( (hc, Sc) => {
            var [hc,Kc] = ff(V, ia, hc, da, Fa, Na, Ca);
            Qb = Math.max(Qb, hc);
            xb += Kc;
            Sc !== tb - 1 && (xb += Kc * (na - 1))
        }
        );
        ob.forEach( (hc, Sc) => {
            var Bc = qe(da, rb, hc.length) / Fa * 2
                , [Kc,,be] = ff(V, ia, hc, da, Fa, Na, Ca)
                , Yd = []
                , Od = Qb / 2 - Kc / 2
                , yf = (be * (Sc + 1) + be * (na - 1) * Sc) * Bc * -1;
            for (let ld = 0, Ue = hc.length; ld < Ue; ld++) {
                let pe = (Array.isArray(da) ? da[rb + ld] : da) / Fa * 2
                    , se = ia[hc[ld]];
                se.m_;
                Sc = se.advance;
                se.x;
                se.y;
                se.w;
                se.h;
                let sk = -se.n_ * pe;
                Bc = V.iB.find(Cf => Cf.char === se.char);
                if (Bc.xh) {
                    let Cf = Bc.g0;
                    Bc.CE = Bc.CE.map(Ve => Ve.slice());
                    Bc.CE.forEach( (Ve, fg) => {
                        fg = Cf[fg];
                        Ve[0] = fg[0] * pe;
                        Ve[1] = fg[1] * pe;
                        Ve[0] += Od;
                        Ve[1] += yf + sk
                    }
                    );
                    Yd.push(Bc.CE)
                }
                Od += Sc * pe;
                if (void 0 !== hc[ld + 1]) {
                    Sc = Na * pe;
                    Bc = 1 / Ca * pe;
                    let Cf = fe(V.kernings, hc[ld], hc[ld + 1]);
                    Od += Cf * Bc + Sc
                }
            }
            if (Yd.length)
                pb.push(Yd),
                rb += hc.length;
            else if ("" !== hc)
                throw "Rings not created"
        }
        );
        ob = pb.length > 1 ? Pb(pb) : Mb(pb[0]);
        qb(ob);
        var rc = Jd(ob);
        ob.forEach(hc => {
            hc[0] += gb;
            hc[1] += 0 - rc[1] + gb
        }
        );
        rc = Jd(ob);
        xb += 2 * gb;
        Qb += 2 * gb;
        var nc = rc[2] - rc[0] + 2 * gb
            , Yb = Wa.w / 2 - Qb / 2
            , cc = Wa.h / 2 - xb / 2;
        Wa = rc[3] - rc[1] + 2 * gb;
        Xa.push(Yb, cc, Yb + nc, cc, Yb, cc + Wa, Yb + nc, cc, Yb, cc + Wa, Yb + nc, cc + Wa);
        ib.push(0, 0, nc, 0, 0, Wa, nc, 0, 0, Wa, nc, Wa);
        Yb = Xa[10] - Xa[0];
        cc = Xa[11] - Xa[1];
        nc = new Float32Array([Xa[0], Xa[1], Xa[10], Xa[11], Yb, cc, 1 / Yb, 1 / cc, 0 / Kh[0], 0 / Kh[1], nc / Kh[0], Wa / Kh[1], 0, 0, 0, 0]);
        return {
            mesh: ob,
            bbox: rc,
            vertexElements: Xa,
            textureElements: ib,
            g_: nc
        }
    }
    function Ld(V, da, ia, na, Fa, Ca, Na, Wa, Xa) {
        Wa = void 0 === Wa ? 3 : Wa;
        Xa = void 0 === Xa ? 1.5 : Xa;
        var ib = V.rangeBuffer
            , gb = V.nb
            , ob = []
            , tb = []
            , rb = []
            , pb = [];
        na = na.split("\n");
        var xb = na.length
            , Qb = 0
            , rc = 0;
        na.forEach( (nc, Yb) => {
            var cc = qe(Ca, Qb, nc.length) / Fa * 2
                , [hc,Sc,Bc] = ff(V, ia, nc, Ca, Fa, Wa, Na)
                , Kc = Bc * (Xa - 1);
            Yb = (Bc * (Yb + 1) + Kc * Yb) * cc * -1;
            var be = gb.w / 2 - hc / 2;
            cc = gb.h / 2 + (Bc * xb + Kc * (xb - 1)) * cc / 2;
            Kc = 0;
            for (let se = 0, sk = nc.length; se < sk; se++) {
                var Yd = (Array.isArray(Ca) ? Ca[Qb + se] : Ca) / Fa * 2
                    , Od = ia[nc[se]]
                    , yf = Od.advance;
                if (" " !== Od.char) {
                    var ld = Od.m_;
                    let Cf = Od.x
                        , Ve = Od.y
                        , fg = Od.w
                        , rh = Od.h;
                    var Ue = Od.n_ + ib;
                    ob.push(be + (ld - ib) * Yd, cc - Ue * Yd + Yb, be + (ld - ib + fg) * Yd, cc - Ue * Yd + Yb, be + (ld - ib) * Yd, cc + (rh - Ue) * Yd + Yb, be + (ld - ib) * Yd, cc + (rh - Ue) * Yd + Yb, be + (ld - ib + fg) * Yd, cc - Ue * Yd + Yb, be + (ld - ib + fg) * Yd, cc + (rh - Ue) * Yd + Yb);
                    tb.push(Cf, Ve, Cf + fg, Ve, Cf, Ve + rh, Cf, Ve + rh, Cf + fg, Ve, Cf + fg, Ve + rh);
                    ld = 12 * Qb + 12 * Kc;
                    Ue = ob[ld + 10] - ob[ld];
                    let kj = ob[ld + 11] - ob[ld + 1];
                    var pe = [0, 0, 0, 0];
                    if (" " !== Od.char) {
                        if (V.tE) {
                            pe = V.tE[Qb + Kc - rc];
                            if (pe.char !== Od.char)
                                throw Error("glState.charMeshesDimensions char mismatch");
                            pe = [pe.mc, pe.dd, pe.width, pe.height]
                        }
                    } else
                        rc++;
                    Od = [ob[ld], ob[ld + 1], ob[ld + 10], ob[ld + 11], Ue, kj, 1 / Ue, 1 / kj, Cf / Gg[0], Ve / Gg[1], fg / Gg[0], rh / Gg[1], ...pe];
                    rb.push(...Od);
                    Od = da[Qb + Kc];
                    Od.pos[0] = ob[ld];
                    Od.pos[1] = ob[ld + 1];
                    Od.size[0] = Ue;
                    Od.size[1] = kj;
                    Kc++
                }
                be += yf * Yd;
                void 0 !== nc[se + 1] && (yf = Wa * Yd,
                Yd *= 1 / Na,
                Od = fe(V.kernings, nc[se], nc[se + 1]),
                be += Od * Yd + yf)
            }
            pb.push({
                pna: hc,
                ona: Sc,
                length: nc.length
            });
            Qb += nc.replaceAll(" ", "").length
        }
        );
        return [ob, tb, rb, pb]
    }
    function ge(V, da, ia, na, Fa, Ca, Na, Wa) {
        var Xa = 1 / 0
            , ib = 1 / 0
            , gb = -1 / 0
            , ob = -1 / 0;
        V.attributes.position.array.forEach( (Yb, cc) => {
            cc % 3 === 0 ? (gb = Math.max(gb, Yb),
            Xa = Math.min(Xa, Yb)) : cc % 3 === 1 && (ob = Math.max(ob, Yb),
            ib = Math.min(ib, Yb))
        }
        );
        var tb = Math.abs(gb - Xa)
            , rb = Math.abs(ob - ib)
            , pb = Xa
            , xb = ib
            , Qb = (na - 2 * Wa) / da
            , rc = (Fa - 2 * Wa) / ia
            , nc = V.attributes.uv.array;
        V.attributes.position.array.forEach( (Yb, cc) => {
            var hc = Math.round(cc / 3 * 2);
            cc % 3 === 0 ? nc[hc] = (Yb - pb) / tb * Qb + (Wa + Ca) / da : cc % 3 === 1 && (nc[hc] = (Yb - xb) / rb * rc + (Wa + Na) / ia)
        }
        );
        V.attributes.uv.needsUpdate = !0
    }
    function Ze(V, da, ia, na, Fa) {
        Fa = void 0 !== Fa && Fa;
        var Ca = {};
        da.forEach(Xa => {
            if (Xa.xh) {
                var ib = new Dp(Xa.xh,{
                    depth: 50,
                    bevelSize: 0,
                    bevelThickness: 0,
                    gridSize: 1e3
                });
                ge(ib, Gg[0], Gg[1], Xa.width, Xa.height, ia[Xa.char].x, ia[Xa.char].y, Xa.buffer);
                var {Ri: gb, Fu: ob} = m(ib.attributes.position.array);
                ib.Ri = gb;
                ib.Fu = ob;
                Ca[Xa.char] = ib
            }
        }
        );
        var Na = [];
        na.split("").forEach(Xa => {
            Ca[Xa] && (Ca[Xa].char = Xa,
            Na.push(Ca[Xa]))
        }
        );
        da = q(Na, !0);
        na = Na.map(Xa => {
            var ib = Xa.boundingBox;
            return {
                mc: ib.min.x,
                dd: ib.min.y,
                width: ib.max.x - ib.min.x,
                height: ib.max.y - ib.min.y,
                char: Xa.char,
                Ri: Xa.Ri,
                Fu: Xa.Fu
            }
        }
        );
        V.tE = na;
        na = da.boundingBox;
        V = na.max.x - na.min.x;
        na = na.max.y - na.min.y;
        if (Fa)
            return da;
        var Wa = new Int32Array(32);
        da.groups.forEach( (Xa, ib) => Wa[ib] = Xa.start);
        return {
            Kv: Vd(da.attributes.position),
            t9: Vd(da.attributes.uv),
            fj: Vd(da.attributes.normal),
            width: V,
            height: na,
            WO: Wa,
            VO: da.groups
        }
    }
    function Vd(V) {
        return {
            array: V.array.slice(),
            itemSize: V.itemSize,
            count: V.count
        }
    }
    function $e() {
        return Wf(new Float32Array(16))
    }
    function Wf(V) {
        V.fill(0);
        V[0] = V[5] = V[10] = V[15] = 1;
        return V
    }
    function ae(V, da) {
        var ia = da[0]
            , na = da[1]
            , Fa = da[2]
            , Ca = da[3]
            , Na = da[4]
            , Wa = da[5]
            , Xa = da[6]
            , ib = da[7]
            , gb = da[8]
            , ob = da[9]
            , tb = da[10]
            , rb = da[11]
            , pb = da[12]
            , xb = da[13]
            , Qb = da[14];
        da = da[15];
        var rc = ia * Wa - na * Na
            , nc = ia * Xa - Fa * Na
            , Yb = ia * ib - Ca * Na
            , cc = na * Xa - Fa * Wa
            , hc = na * ib - Ca * Wa
            , Sc = Fa * ib - Ca * Xa
            , Bc = gb * xb - ob * pb
            , Kc = gb * Qb - tb * pb
            , be = gb * da - rb * pb
            , Yd = ob * Qb - tb * xb
            , Od = ob * da - rb * xb
            , yf = tb * da - rb * Qb
            , ld = rc * yf - nc * Od + Yb * Yd + cc * be - hc * Kc + Sc * Bc;
        if (!ld)
            return null;
        ld = 1 / ld;
        V[0] = (Wa * yf - Xa * Od + ib * Yd) * ld;
        V[1] = (Fa * Od - na * yf - Ca * Yd) * ld;
        V[2] = (xb * Sc - Qb * hc + da * cc) * ld;
        V[3] = (tb * hc - ob * Sc - rb * cc) * ld;
        V[4] = (Xa * be - Na * yf - ib * Kc) * ld;
        V[5] = (ia * yf - Fa * be + Ca * Kc) * ld;
        V[6] = (Qb * Yb - pb * Sc - da * nc) * ld;
        V[7] = (gb * Sc - tb * Yb + rb * nc) * ld;
        V[8] = (Na * Od - Wa * be + ib * Bc) * ld;
        V[9] = (na * be - ia * Od - Ca * Bc) * ld;
        V[10] = (pb * hc - xb * Yb + da * rc) * ld;
        V[11] = (ob * Yb - gb * hc - rb * rc) * ld;
        V[12] = (Wa * Kc - Na * Yd - Xa * Bc) * ld;
        V[13] = (ia * Yd - na * Kc + Fa * Bc) * ld;
        V[14] = (xb * nc - pb * cc - Qb * rc) * ld;
        V[15] = (gb * cc - ob * nc + tb * rc) * ld;
        return V
    }
    function Hf(V, da, ia) {
        var na = da[0]
            , Fa = da[1]
            , Ca = da[2]
            , Na = da[3]
            , Wa = da[4]
            , Xa = da[5]
            , ib = da[6]
            , gb = da[7]
            , ob = da[8]
            , tb = da[9]
            , rb = da[10]
            , pb = da[11]
            , xb = da[12]
            , Qb = da[13]
            , rc = da[14];
        da = da[15];
        var nc = ia[0]
            , Yb = ia[1]
            , cc = ia[2]
            , hc = ia[3];
        V[0] = nc * na + Yb * Wa + cc * ob + hc * xb;
        V[1] = nc * Fa + Yb * Xa + cc * tb + hc * Qb;
        V[2] = nc * Ca + Yb * ib + cc * rb + hc * rc;
        V[3] = nc * Na + Yb * gb + cc * pb + hc * da;
        nc = ia[4];
        Yb = ia[5];
        cc = ia[6];
        hc = ia[7];
        V[4] = nc * na + Yb * Wa + cc * ob + hc * xb;
        V[5] = nc * Fa + Yb * Xa + cc * tb + hc * Qb;
        V[6] = nc * Ca + Yb * ib + cc * rb + hc * rc;
        V[7] = nc * Na + Yb * gb + cc * pb + hc * da;
        nc = ia[8];
        Yb = ia[9];
        cc = ia[10];
        hc = ia[11];
        V[8] = nc * na + Yb * Wa + cc * ob + hc * xb;
        V[9] = nc * Fa + Yb * Xa + cc * tb + hc * Qb;
        V[10] = nc * Ca + Yb * ib + cc * rb + hc * rc;
        V[11] = nc * Na + Yb * gb + cc * pb + hc * da;
        nc = ia[12];
        Yb = ia[13];
        cc = ia[14];
        hc = ia[15];
        V[12] = nc * na + Yb * Wa + cc * ob + hc * xb;
        V[13] = nc * Fa + Yb * Xa + cc * tb + hc * Qb;
        V[14] = nc * Ca + Yb * ib + cc * rb + hc * rc;
        V[15] = nc * Na + Yb * gb + cc * pb + hc * da;
        return V
    }
    function rg(V, da) {
        if (ArrayBuffer.isView(da))
            return da;
        if (!Array.isArray(da))
            throw "getTyped requires array";
        var ia = Pg(V);
        null !== ia && (V.GB = ia);
        if (Array.isArray(da[0])) {
            let Fa = V.Vh || 1
                , Ca = V.dO;
            for (ia = 0; ia < Fa; ia++)
                for (var na = 0; na < Ca; na++)
                    V.GB[ia * Ca + na] = da[ia][na]
        } else
            V.GB.set(da);
        return V.GB
    }
    function Pg(V) {
        var da = V.dO * (V.Vh || 1);
        return V.GB && V.GB.length === da ? null : new Yh[gh(V.type)](da)
    }
    function Ae(V, da) {
        da.forEach(ia => {
            if (ia.$D) {
                let na = V[ia.$D];
                if (!na || !Number.isInteger(na))
                    throw "Cannot replace dynamic array size" + ia.$D;
                ia.Vh = na
            }
        }
        )
    }
    function sg(V) {
        var da = "";
        V.forEach(ia => {
            da += `uniform ${ia.type} ` + ia.name;
            ia.Vh && (da += `[${ia.Vh}]`);
            da += ";\n"
        }
        );
        return da
    }
    function Kg(V, da) {
        var ia = da.gl
            , na = V.scriptSrc
            , Fa = V.inouts;
        V = {
            getVaryingDefs: () => Fa.varyings,
            oka: () => Fa.attribs || [],
            Bka: () => Fa.feedback,
            setCameraMode: Na => {
                da.cameraType = Na ? "p" : "o"
            }
            ,
            drawCurrent: (Na, Wa) => dh(Na, Wa),
            randomPointsInText: (Na, Wa, Xa, ib) => {
                l(da.fontConfig.text, da.tE, da.meshes[0].W5.array, da.meshes[0].VO, Xa, ib, Na, Wa)
            }
            ,
            uploadAttrib: Na => {
                da.$v.attribs.forEach(Wa => {
                    Wa = Wa.buffer;
                    Wa.array === Na && (ia.bindBuffer(34962, Wa),
                    ia.bufferData(34962, Na, Wa.o3 ? 35048 : 35044))
                }
                )
            }
            ,
            updateTextCoords: Na => {
                for (var Wa = da.fontConfig.text.length, Xa = 0, ib = da.textAttributes.textCoords.array, gb = da.textAttributes.vertexElements.array, ob = 0; ob < Wa; ob++) {
                    var tb = Na[ob];
                    if (" " === tb.char)
                        continue;
                    var rb = tb.pos[0];
                    let rc = tb.pos[1]
                        , nc = tb.size[0]
                        , Yb = tb.size[1];
                    var pb = rb + nc / 2
                        , xb = rc + Yb / 2
                        , Qb = Math.PI / 180 * tb.rot[0];
                    tb = Math.sin(Qb);
                    let cc = Math.cos(Qb);
                    Qb = cc * (rb - pb) - tb * (rc + Yb - xb) + pb;
                    let hc = tb * (rb - pb) + cc * (rc + Yb - xb) + xb
                        , Sc = cc * (rb + nc - pb) - tb * (rc + Yb - xb) + pb
                        , Bc = tb * (rb + nc - pb) + cc * (rc + Yb - xb) + xb
                        , Kc = cc * (rb - pb) - tb * (rc - xb) + pb
                        , be = tb * (rb - pb) + cc * (rc - xb) + xb
                        , Yd = cc * (rb + nc - pb) - tb * (rc - xb) + pb;
                    pb = tb * (rb + nc - pb) + cc * (rc - xb) + xb;
                    xb = 16 * Xa;
                    ib[xb] = rb;
                    ib[xb + 1] = rc;
                    ib[xb + 2] = rb + nc;
                    ib[xb + 3] = rc + Yb;
                    ib[xb + 4] = nc;
                    ib[xb + 5] = Yb;
                    ib[xb + 6] = 1 / nc;
                    ib[xb + 7] = 1 / Yb;
                    ib[xb + 12] = cc;
                    ib[xb + 13] = tb;
                    rb = 12 * Xa;
                    gb[rb] = Kc;
                    gb[rb + 1] = be;
                    gb[rb + 2] = gb[rb + 8] = Yd;
                    gb[rb + 3] = gb[rb + 9] = pb;
                    gb[rb + 4] = gb[rb + 6] = Qb;
                    gb[rb + 5] = gb[rb + 7] = hc;
                    gb[rb + 10] = Sc;
                    gb[rb + 11] = Bc;
                    Xa++
                }
            }
            ,
            renderAura: (Na, Wa, Xa) => {
                Na = Na.map(ib => ib.fontSize * da.pixelRatio);
                da.l0 = Xa ? Na : Wa * da.pixelRatio;
                da.meshes[0].channels[1].vA = !0
            }
        };
        da.textAttributes = {};
        var Ca = da.textAttributes;
        V.textToCoordinates = (Na, Wa, Xa) => {
            if (da.Sp) {
                var ib = Na.map(pb => pb.fontSize)
                    , [Na,ob,tb,rb] = Ld(da, Na, da.Sp, da.fontConfig.text, da.fontConfig.sdfFontSize, Xa ? ib : Wa, da.unitsPerEm, da.F3, da.PP);
                Ca.textCoords || (Ca.textCoords = Ic(da.gl, tb, 2));
                Ca.vertexElements || (Ca.vertexElements = Ic(da.gl, Na, 2));
                Ca.textureElements || (Ca.textureElements = Ic(da.gl, ob, 2));
                zd(da.gl, Ca.textCoords, tb);
                zd(da.gl, Ca.vertexElements, Na);
                zd(da.gl, Ca.textureElements, ob);
                da.aka = Xa ? ib[0] : Wa * da.pixelRatio;
                da.Nva = rb
            }
        }
        ;
        V.gl = da.gl;
        V.random = Math.random;
        V.refs = V;
        new Function(`{ return function(${Object.keys(V).join(",")}){
${na}
}}`)().call(null, ...Object.values(V));
        return V
    }
    function xh(V, da, ia) {
        if (V.Sp) {
            var na = V.textAttributes.textCoords.array
                , Fa = V.textAttributes.vertexElements.array
                , Ca = 0;
            ia.forEach(Na => {
                ({pna: ib, ona: gb, length: Na} = Na);
                var Wa = V.nb.w / 2 - ib / 2
                    , Xa = V.nb.h / 2 - gb / 2;
                var ib = V.nb.w / 2 - ib / 2 * da;
                var gb = V.nb.h / 2 - gb / 2 * da;
                for (var ob = Ca, tb = Ca + Na; ob < tb; ob++) {
                    var rb = 16 * ob;
                    let pb = (na[rb] - Wa) * da + ib
                        , xb = (na[rb + 1] - Xa) * da + gb
                        , Qb = (na[rb + 2] - Wa) * da + ib
                        , rc = (na[rb + 3] - Xa) * da + gb;
                    na[rb] = pb;
                    na[rb + 1] = xb;
                    na[rb + 2] = Qb;
                    na[rb + 3] = rc;
                    na[rb + 4] *= da;
                    na[rb + 5] *= da;
                    na[rb + 6] = 1 / na[rb + 4];
                    na[rb + 7] = 1 / na[rb + 5];
                    rb = 12 * ob;
                    Fa[rb] = pb;
                    Fa[rb + 1] = xb;
                    Fa[rb + 2] = Fa[rb + 8] = Qb;
                    Fa[rb + 3] = Fa[rb + 9] = xb;
                    Fa[rb + 4] = Fa[rb + 6] = pb;
                    Fa[rb + 5] = Fa[rb + 7] = rc;
                    Fa[rb + 10] = Qb;
                    Fa[rb + 11] = rc
                }
                Ca += Na
            }
            )
        }
    }
    function yh(V, da, ia, na) {
        na = void 0 === na ? null : na;
        V.activeTexture(33984 + V.Ks);
        V.bindTexture(da, ia);
        null !== na && (V.uniform1i(na.ptr, V.Ks),
        na.slot = V.Ks);
        V.Ks++
    }
    function Nh(V, da) {
        if (V.length !== da.length)
            return !1;
        for (let ia = 0; ia < V.length; ia++)
            if (V[ia] !== da[ia])
                return !1;
        return !0
    }
    function Xf(V, da, ia, na) {
        var Fa = "mat" === da.type.slice(0, 3), Ca;
        if (!(Ca = rn.get(da))) {
            Ca = rn;
            var Na = Ca.set;
            let Wa = "uniform"
                , Xa = "mat" === da.type.slice(0, 3);
            Xa && (Wa += "Matrix");
            Wa += da.$t + gh(da.type) + (da.Vh || Xa ? "v" : "");
            Ca = Na.call(Ca, da, Wa) && rn.get(da)
        }
        Na = Ca;
        Ca = V[Na];
        if ("t" === da.type)
            yh(V, 3553, na, da);
        else {
            if (!Ca)
                throw console.log(Na, da),
                "update uniform failed";
            if (Fa)
                Nh(da.cached || [], na) || (da.cached = na.slice(),
                da = rg(da, na),
                Ca.call(V, ia, !1, da));
            else if (da.Vh)
                Nh(da.cached || [], na) || (da.cached = na.slice(),
                da = rg(da, na),
                Ca.call(V, ia, da));
            else if (Array.isArray(na) || ArrayBuffer.isView(na)) {
                if (!Nh(da.cached || [], na)) {
                    da.cached = na.slice();
                    if (na.includes(NaN))
                        throw Error(`Uniform ${da.name} arr contains NaN`);
                    Ca.call(V, ia, ...na)
                }
            } else if (da.cached !== na) {
                da.cached = na;
                if (Number.isNaN(na))
                    throw Error(`Uniform ${da.name} is NaN`);
                Ca.call(V, ia, na)
            }
        }
    }
    function vh(V, da) {
        var ia = V.gl;
        if ("o" === V.cameraType) {
            var na = V.projMatrix
                , Fa = V.nb.w
                , Ca = V.nb.h;
            Wf(na);
            var Na = 1 / (0 - Fa)
                , Wa = 1 / (0 - Ca);
            let Xa = 1 / -99.9;
            na[0] = -2 * Na;
            na[5] = -2 * Wa;
            na[10] = 2 * Xa;
            na[12] = (0 + Fa) * Na;
            na[13] = (Ca + 0) * Wa;
            na[14] = 100.1 * Xa
        } else
            na = V.projMatrix,
            Fa = .1 * Math.tan(Math.PI / 180 * .5 * 45),
            Na = 2 * Fa,
            Wa = V.aspect * Na,
            Ca = -.5 * Wa,
            Wa = Ca + Wa,
            Na = Fa - Na,
            na[0] = .2 / (Wa - Ca),
            na[4] = 0,
            na[8] = (Wa + Ca) / (Wa - Ca),
            na[12] = 0,
            na[1] = 0,
            na[5] = .2 / (Fa - Na),
            na[9] = (Fa + Na) / (Fa - Na),
            na[13] = 0,
            na[2] = 0,
            na[6] = 0,
            na[10] = -10000.1 / 9999.9,
            na[14] = -2e3 / 9999.9,
            na[3] = 0,
            na[7] = 0,
            na[11] = -1,
            na[15] = 0;
        Hf(V.sQ, V.viewMatrix, V.modelMatrix);
        Hf(V.mvpMatrix, V.projMatrix, V.sQ);
        ae(V.tR, V.projMatrix);
        Gf(ia, da.uniforms, {
            mvpMatrix: V.mvpMatrix,
            modelMatrix: V.modelMatrix,
            viewMatrix: V.viewMatrix,
            projMatrix: V.projMatrix,
            tR: V.tR,
            cameraPosition: V.Qf,
            pixelRatio: V.pixelRatio
        })
    }
    function ze(V, da, ia) {
        -1 === Object.keys(da).findIndex(na => 0 === da[na].ptr) && V.disableVertexAttribArray(0);
        Object.keys(da).forEach(na => {
            var Fa = ia[na];
            Fa || console.error("Missing attribute value", na);
            var Ca = da[na];
            if (Ca.$t !== Fa.itemSize)
                throw Error(`Attribute attrSize ${Ca.$t} and buffer itemSize ${Fa.itemSize} mismatch for: ` + na);
            V.bindBuffer(34962, Fa);
            Fa.Gma || V.bufferData(34962, Fa.array, Fa.o3 ? 35048 : 35044);
            Ca.enabled || (Ca.enabled = !0,
            V.enableVertexAttribArray(Ca.ptr));
            ("i" === Ca.type || "ui" === Ca.type ? V.vertexAttribIPointer : V.vertexAttribPointer).call(V, Ca.ptr, Ca.$t, QE[Ca.type] || 5126, !1, 0, 0)
        }
        )
    }
    function Gf(V, da, ia) {
        Object.keys(ia).forEach(na => {
            var Fa = da[na];
            if (da[na]) {
                na = Fa.name;
                Fa.Vh && na.includes("[0]");
                na = ia[Fa.name];
                if (void 0 === na || Number.isNaN(na))
                    throw Error(`Value for uniform ${Fa.name} is undefined or NaN`);
                Xf(V, Fa, Fa.ptr, na)
            }
        }
        )
    }
    function pf(V, da, ia, na) {
        ia.forEach(Fa => {
            var Ca = Fa.name;
            Fa.Vh && !Ca.includes("[0]") && (Ca += "[0]");
            da.uniforms[Ca] && Xf(V, Fa, da.uniforms[Ca].ptr, na[Fa.name])
        }
        )
    }
    function fh(V, da) {
        var ia = V.$v;
        if (ia.getAttribsRef) {
            let Xa = ia.getAttribsRef();
            ia.attribs.forEach(ib => {
                Xa[ib.name] = ib.buffer.array
            }
            )
        }
        var na = ia.getUniformsRef();
        na.charLen = V.fontConfig.text.length;
        na.iTime = da.iTime;
        na.iFrame = da.iFrame;
        na.iMouse = da.iMouse;
        na.iMousePrev = da.iMousePrev;
        na.iResolution = da.iResolution;
        na.lineHeightIn = V.lineHeightIn;
        na.cameraPositionIn = da.cameraPositionIn;
        na.kerning = V.kernSize;
        na.fontSize = V.fontConfig.size;
        for (var Fa = na.chars.length = 0; Fa < na.charLen; Fa++)
            na.chars.push({
                enabled: !0,
                fontSize: na.fontSize,
                pos: [1, 2, 3],
                size: [1, 2, 3],
                rot: [1, 2, 3],
                scale: [1, 2, 3],
                path: [1, 2, 3, 4, 5, 6]
            });
        ia.reloadUniforms();
        ia.loadDefaults();
        ia.uB || (ia.uB = !0,
        ia.setup());
        ia.update();
        xh(V, V.pixelRatio, V.Nva);
        da = ia.getVaryingDefs();
        ia = ia.getVaryings();
        Fa = void 0 !== ia.kerningOut ? ia.kerningOut : V.kernSize;
        var Ca = ia.cameraPosition || V.Qf
            , Na = void 0 !== ia.fontSizeOut ? ia.fontSizeOut : V.fontConfig.size
            , Wa = ia.perCharSize;
        V.PP = void 0 !== ia.lineHeight ? ia.lineHeight : V.lineHeightIn;
        V.F3 = Fa;
        V.Qf[0] = Ca[0];
        V.Qf[1] = Ca[1];
        V.Qf[2] = Ca[2];
        V.Sv || (V.Sv = []);
        if (Wa)
            for (V.Sv.length !== na.chars.length && (V.Sv.length = na.chars.length),
            Fa = 0; Fa < V.Sv.length; Fa++)
                V.Sv[Fa] = na.chars[Fa].size;
        V.jGa = Wa ? V.Sv : Na;
        return {
            uta: da,
            vta: ia
        }
    }
    function gh(V) {
        return "ui" === V.slice(0, 2) ? "ui" : "i" === V[0] ? "i" : "f"
    }
    function Ik(V) {
        var da = V.name
            , ia = V.type
            , na = V.size;
        if (V = RE[ia])
            return ia = V[1],
            "mat" === V[0] && (ia *= ia),
            na = da.includes("[") ? parseInt(na, 10) : 0,
            {
                name: da,
                type: V[0],
                $t: V[1],
                dO: ia,
                Vh: na,
                $D: !1
            };
        console.error("unsupported uniform type", ia)
    }
    function Jg(V, da) {
        return my(function*() {
            "userShader" === da.kR && (V.errors.length = 0);
            V.defaults.s7 = V.defaults.s7 || window.K;
            V.defaults.vertexShader = V.defaults.vertexShader;
            V.defaults.fragmentShader = V.defaults.fragmentShader || da.image;
            var ia = da.vertexShader + da.image + da.type + da.xw + da.options.type + da.$u + V.sr;
            if (V.cache[ia])
                return V.cache[ia];
            if (V.cache["linkPromise" + ia])
                return yield V.cache["linkPromise" + ia],
                V.cache[ia];
            var na = Lg(da)
                , Fa = Mg(V, da)
                , Ca = V.gl
                , Na = Ca.createShader(35633);
            Ca.shaderSource(Na, na.text);
            Ca.compileShader(Na);
            var Wa = Ca.createShader(35632);
            Ca.shaderSource(Wa, Fa.text);
            Ca.compileShader(Wa);
            if (V.bma) {
                if (!Ca.getShaderParameter(Na, 35713))
                    return Kd(Ca, "vertexShader", Na, V.errors, na.text, na.Nz);
                if (!Ca.getShaderParameter(Wa, 35713))
                    return Kd(Ca, "fragmentShader", Wa, V.errors, Fa.text, Fa.Nz)
            }
            var Xa = Ca.createProgram();
            Ca.attachShader(Xa, Na);
            Ca.attachShader(Xa, Wa);
            na.ur && na.ur.length && (Ca.transformFeedbackVaryings(Xa, na.ur.map(ib => ib[0]), 35981),
            Xa.II = Ca.createTransformFeedback(),
            Xa.UE = na.UE,
            Xa.ur = na.ur);
            Ca.linkProgram(Xa);
            Na = Ki(V, Xa);
            V.cache["linkPromise" + ia] = Na;
            if (!(yield Na))
                throw Ca = Ca.getProgramInfoLog(Xa),
                console.log("V SHADER", na.text),
                console.log("F SHADER", Fa.text),
                `Comp err 
` + Ca;
            V.cache[ia] = Xa;
            Xa.Nn = Ca.createVertexArray();
            V.Dl || (V.Dl = Ca.createState());
            Ca.saveState(V.Dl);
            Ca.useProgram(Xa);
            Ca.bindVertexArray(Xa.Nn);
            Xa.attribs = {};
            na = Ca.getProgramParameter(Xa, 35721);
            for (Fa = 0; Fa < na; Fa++) {
                ia = Ca.getActiveAttrib(Xa, Fa);
                if ("gl_VertexID" === ia.name)
                    continue;
                Na = Ik(ia);
                Na.ptr = Ca.getAttribLocation(Xa, ia.name);
                Xa.attribs[ia.name] = Na
            }
            Xa.uniforms = {};
            na = Ca.getProgramParameter(Xa, 35718);
            for (Fa = 0; Fa < na; Fa++)
                ia = Ca.getActiveUniform(Xa, Fa),
                Na = Ik(ia),
                Na.ptr = Ca.getUniformLocation(Xa, ia.name),
                Xa.uniforms[ia.name] = Na;
            Ca.restoreState(V.Dl);
            return Xa
        })
    }
    function qf(V, da) {
        return my(function*() {
            da.$u = !0;
            V.sr = !0;
            da.vertexShader = da.vertexShader.replaceAll("u_matrix", "mvpMatrix");
            da.vertexShader = da.vertexShader.replace("uniform mat4 mvpMatrix;", "");
            da.xw = Kb(V, da.sceneScript, da.text);
            da.kR = "userShader";
            return Jg(V, da)
        })
    }
    function Ki(V, da) {
        var ia = V.gl;
        return new Promise(na => {
            function Fa() {
                performance.now();
                var Wa = ia.getProgramParameter(da, 35714);
                !0 === Wa && na(Wa)
            }
            var Ca = V.Upa;
            var Na;
            Ca ? Na = setInterval(function() {
                !0 === ia.getProgramParameter(da, Ca.COMPLETION_STATUS_KHR) && (clearInterval(Na),
                Fa())
            }, 20) : setTimeout( () => {
                Fa()
            }
            , 20)
        }
        )
    }
    function Li(V, da, ia, na, Fa, Ca, Na, Wa, Xa) {
        Na = void 0 === Na ? .1 : Na;
        Wa = void 0 === Wa ? 0 : Wa;
        Xa = void 0 === Xa ? 0 : Xa;
        return V.map(ib => {
            var gb = Ib(ib.path, da, ia, na, ib.advanceWidth, Fa, Ca, Na, Wa, Xa);
            gb.char = ib.char;
            return gb
        }
        )
    }
    function zh(V, da, ia, na, Fa, Ca, Na) {
        return my(function*() {
            var Wa = da.map(Yb => {
                if (Yb.xh) {
                    let cc = Yb.xh.map(hc => {
                        for (var Sc = Array(hc.length), Bc = 0; Bc < hc.length; Bc++) {
                            Sc[Bc] = hc[Bc].slice();
                            var Kc = Sc[Bc];
                            Kc[0] += na;
                            Kc[1] += na
                        }
                        return Sc
                    }
                    );
                    return Object.assign({}, Yb, {
                        xh: cc
                    })
                }
                return Object.assign({}, Yb)
            }
            )
                , Xa = new Float32Array(576)
                , ib = new Float32Array(262144)
                , gb = new Float32Array([na, Fa, 0, 0])
                , ob = 0
                , tb = 0
                , rb = 0;
            Wa.forEach(Yb => {
                Yb.xh && (Ah(Xa, ib, rb, ob, tb, Yb, ia[Yb.char]),
                rb++,
                ob += Yb.xh.reduce( (cc, hc) => cc + hc.length, 0),
                tb += Yb.xh.length)
            }
            );
            var pb = rb;
            Wa = Jb("#define BB\n#define BC 3.141593\nuniform int charsLen;uniform vec4 paramPack;\n#define BD paramPack.x\n#define BE paramPack.y\nuniform mat3 charParams[64];uniform mediump sampler2D lineDataTexU;layout(location=0)out vec4 BF;layout(location=1)out vec4 BG;layout(location=2)out vec4 BH;vec4 BI(in float a){float BJ=floor(a*2.*CONST_INV_DATA_WIDTH);float Ao=floor(a*2.-floor(BJ*CONST_DATA_TEX_WIDTH.));vec4 BK=texture(lineDataTexU,vec2(Ao*CONST_INV_DATA_WIDTH,BJ*CONST_INV_DATA_HEIGHT));return BK;}vec4 BL(in float a){float BJ=floor((a*2.+1.)*CONST_INV_DATA_WIDTH);float Ao=floor((a*2.+1.)-floor(BJ*CONST_DATA_TEX_WIDTH.));vec4 BK=texture(lineDataTexU,vec2(Ao*CONST_INV_DATA_WIDTH,BJ*CONST_INV_DATA_HEIGHT));return BK;}vec2 BM(in float a){return BI(a).xy;}float BN(vec2 D,vec2 BO,vec2 BP){vec2 BQ=BP-BO;vec2 BR=D-BO;float BS=clamp(dot(BR,BQ)/dot(BQ,BQ),0.,1.);vec2 Az=BR-BS*BQ;return dot(Az,Az);}float BT(vec2 BK,vec2 BR){vec2 BU=BK-BR;return dot(BU,BU);}void BV(out vec2 BO,vec2 BP,float Aq){float BW=.00001;if(BO.x-BP.x==0.)BO.x-=Aq;if(BO.y-BP.y==0.)BO.y-=Aq;float BX=BO.x-BP.x;if(abs(BX)<BW){BO.x+=Aq*sign(BX);}float BY=BO.y-BP.y;if(abs(BY)<BW){BO.y+=Aq*sign(BY);}}vec2 BZ(vec2 D,vec2 BO,vec2 BP){BV(D,BO,0.0001);BV(D,BP,0.001);BV(BO,BP,0.01);vec2 BQ=BP-BO;vec2 BR=D-BO;float BS=clamp(dot(BR,BQ)/dot(BQ,BQ),0.,1.);vec2 Az=BR-BQ*BS;return Az;}float Ba(float Bb,float Bc){float a=Bb+Bc;float Bd=floor(a*.25);float Be=floor(a-Bd*4.);float BJ=floor(Bd*CONST_INV_DATA_WIDTH);float Ao=floor(Bd-floor(BJ*CONST_DATA_TEX_WIDTH.));vec4 BK=texture(lineDataTexU,vec2(Ao*CONST_INV_DATA_WIDTH,(CONST_LENGTHS_ROWS_OFFSET.+BJ)*CONST_INV_DATA_HEIGHT));return BK[int(Be)];}float Bf(vec2 D,vec2 BK,vec2 BR){float Bg=BT(BK,BR);float AT=dot(D-BK,BR-BK)/Bg;if(AT<0.)return 0.;if(AT>1.)return 1.;vec2 Bh=BK+AT*(BR-BK);float Bi=sqrt(BT(BK,Bh));return Bi/sqrt(Bg);}vec4 Bj(out float internalRecess,out float Bk,float Bl,float Bm,float Bb,vec2 D,float Bn){float Bo=Bn*Bn;float Bp=999999999.;float Bq=-1.;vec2 Br=vec2(0.);vec2 Bs=vec2(0.);float Bt=0.;float Bu=0.;float Bv=0.;bool Bw=false;float Bx=Bl;for(float By=0.;By<Bm;By++){Bx+=Bv;Bv=Ba(Bb,By);vec4 Bz=BI(Bx);for(float a=0.;a<Bv-1.;a++){vec4 CA=Bz;vec2 CB=CA.xy;Bz=BI(Bx+a+1.);vec2 CC=Bz.xy;if(((CB.y>D.y)!=(CC.y>D.y))&&(D.x<(CC.x-CB.x)*(D.y-CB.y)/(CC.y-CB.y)+CB.x))Bw=!Bw;float CD=BN(D,CB,CC);if(CD<Bp){Bp=CD;Br=CB;Bs=CC;Bq=Bx+a;}vec4 CE=BL(Bx+a);vec4 CF=BL(Bx+a+1.);float CG=sqrt(BT(D,CB));float CH=sqrt(BT(D,CC));float CI=clamp(0.,1.,CG/CH);float CJ=mix(CE.x,CF.x,CI);float CK=mix(CE.y,CF.y,CI);float CL=max(0.,sqrt(inversesqrt(CD))-0.1)*2.;float CM=CL*CJ;Bt=max(Bt,CM);float CN=CL*CK;Bu=max(Bu,CN);}}vec2 CO=BZ(D,Br,Bs);float BA=sqrt(Bp);internalRecess=min(1.,Bt);Bk=min(1.,Bu);if(abs(BA)<0.001)BA=0.001*sign(BA);if(BA==0.)BA=0.001;if(Bw)BA=-BA;CO/=BA;return vec4(BA,CO,Bq);}vec2 packFloat16ToLohi8(float AL){int AK=int(AL*65000.);int AI=(AK>>8)&0xFF;int AJ=AK&0xFF;return vec2(AI,AJ)/255.;}void mainImage(out vec4 CP,in vec2 z){vec2 D=z;int CQ=9999999;for(int a=0;a<charsLen;a++){vec2 min=charParams[a][1].xy;vec2 max=min;max+=vec2(charParams[a][1].z,charParams[a][2].x);if(D.x>min.x&&D.y>min.y&&D.x<max.x&&D.y<max.y){CQ=a;break;}}if(CQ==9999999)discard;float Bn=BD;mat3 CR=charParams[int(CQ)];float CS=CR[2].y;float CT=CR[0].x;float Bm=CR[0].y;float Bb=CR[0].z;vec2 CU=CR[1].xy;vec2 CV=(D-CU);float CW=0.;float CX=0.;vec4 CY=Bj(CW,CX,CS,Bm,Bb,CV,Bn);float BA=CY.x;BA/=pow(Bn,1.08);float CZ=CY.w;vec2 CO=CY.yz;BA+=BE;BA=1.-BA;BH.r=CW;BH.g=CX;BF.r=BA;BF.b=atan(CO.y,CO.x)/BC*0.5+0.5;vec2 Ca=BI(CZ).zw;float Cb=Bf(CV,BM(CZ),BM(CZ+1.));float Cc=Ca.x+Cb*Ca.y;BG.ga=packFloat16ToLohi8(Cc);BG.b=BF.b;}", {
                CONST_INV_DATA_WIDTH: Cx,
                CONST_INV_DATA_HEIGHT: Ns,
                CONST_DATA_TEX_WIDTH: 256,
                CONST_LENGTHS_ROWS_OFFSET: Os
            });
            var xb = yield Jg(V, {
                kR: "sdfAtlas",
                vertexShader: "void main() {\n    gl_Position = fontVert; // full size\n  }\n",
                image: Wa,
                options: {
                    type: "sdf"
                }
            })
                , Qb = Dj(V.gl, 256, 256);
            Ej(V.gl, Qb, 256, 256, ib);
            var rc = ac(V.gl, Ca, Na, 3)
                , nc = {
                program: xb,
                target: rc,
                L0: function(Yb) {
                    Yb.useProgram(xb);
                    Yb.bindVertexArray(xb.Nn);
                    Yb.Ks = 2;
                    Gf(Yb, xb.uniforms, {
                        lineDataTexU: Qb,
                        "charParams[0]": Xa,
                        charsLen: pb,
                        paramPack: gb
                    });
                    Yb.disable(Yb.BLEND);
                    Yb.clearColor(0, 0, 0, 0);
                    Yb.clear(Yb.COLOR_BUFFER_BIT | Yb.DEPTH_BUFFER_BIT);
                    nc.Ss || (nc.Ss = Ic(Yb, [-1, -1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, 1, 0, 1, 1, -1, 0, 1, 1, 1, 0, 1], 4),
                    ze(Yb, nc.program.attribs, {
                        fontVert: nc.Ss
                    }));
                    Yb.drawArrays(Yb.TRIANGLES, 0, nc.Ss.count)
                },
                destroy: function() {
                    V.gl.deleteTexture(Qb);
                    rc.destroy()
                },
                resize: () => {}
                ,
                vA: !1,
                rG: !1
            };
            Wa = V.gl;
            Ub(Wa, nc.target.outTextures[1], Wa.TEXTURE_2D, Wa.NEAREST, Wa.NEAREST);
            return nc
        })
    }
    function ng(V) {
        var da = new Float32Array(4 * V.length)
            , ia = V.reduce( (Fa, Ca) => Fa + Ca[2], 0)
            , na = 0;
        V[0];
        V[V.length - 2];
        V[0];
        V.forEach( (Fa, Ca) => {
            da[4 * Ca] = Fa[0];
            da[4 * Ca + 1] = Fa[1];
            da[4 * Ca + 2] = na / ia;
            da[4 * Ca + 3] = Fa[2] / ia;
            na += Fa[2]
        }
        );
        return da
    }
    function bh(V) {
        var da = new Float32Array(8 * V.length)
            , ia = V.reduce( (Fa, Ca) => Fa + Ca[2], 0)
            , na = 0;
        V[0];
        V[V.length - 2];
        V[0];
        V.forEach( (Fa, Ca) => {
            da[8 * Ca] = Fa[0];
            da[8 * Ca + 1] = Fa[1];
            da[8 * Ca + 2] = na / ia;
            da[8 * Ca + 3] = Fa[2] / ia;
            na += Fa[2];
            da[8 * Ca + 4] = Fa[3];
            da[8 * Ca + 5] = Fa[4]
        }
        );
        return da
    }
    function Ah(V, da, ia, na, Fa, Ca, Na) {
        var Wa = Ca.xh;
        Ca = Wa.flatMap(Xa => Xa);
        ia *= 9;
        V[ia] = Wa.reduce( (Xa, ib) => Xa + ib.length, 0);
        V[ia + 1] = Wa.length;
        V[ia + 2] = Fa;
        V[ia + 3] = Na.x;
        V[ia + 4] = Na.y;
        V[ia + 5] = Na.w;
        V[ia + 6] = Na.h;
        V[ia + 7] = na;
        V = Wa.map(Xa => Xa.length);
        Fa = 4 * Il + Fa;
        na + Ca.length >= Fa && console.error("TOO COMPLEX");
        da.set(V, Fa);
        Fa = bh(Ca);
        da.set(Fa, 8 * na)
    }
    function Cj(V, da, ia, na, Fa) {
        return my(function*() {
            var Ca = new Float32Array(9)
                , Na = new Float32Array(262144)
                , Wa = new Float32Array([da, ia, 0, 0])
                , Xa = yield Jg(V, {
                kR: "sdfAura",
                vertexShader: "void main() {\n    gl_Position = fontVert; // full size\n  }\n",
                image: Lh,
                options: {
                    type: "sdf"
                }
            })
                , ib = Dj(V.gl, 256, 256)
                , gb = ac(V.gl, na, Fa, 2)
                , ob = {
                program: Xa,
                target: gb,
                L0: function(tb) {
                    tb.useProgram(Xa);
                    tb.bindVertexArray(Xa.Nn);
                    Gf(tb, Xa.uniforms, {
                        lineDataTexU: ib,
                        "charParams[0]": Ca,
                        paramPack: Wa
                    });
                    tb.disable(tb.BLEND);
                    tb.clearColor(0, 0, 0, 0);
                    tb.clear(tb.COLOR_BUFFER_BIT);
                    ob.Ss || (ob.Ss = Ic(tb, [-1, -1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, 1, 0, 1, 1, -1, 0, 1, 1, 1, 0, 1], 4),
                    ze(tb, ob.program.attribs, {
                        fontVert: ob.Ss
                    }));
                    tb.drawArrays(tb.TRIANGLES, 0, ob.Ss.count)
                },
                destroy: function() {
                    V.gl.deleteTexture(ib);
                    gb.destroy()
                },
                resize: function() {
                    V.BM = yd(V, void 0 !== V.l0 ? V.l0 : V.fontConfig.size * V.pixelRatio);
                    var tb = V.fontSize / V.fontConfig.sdfFontSize * V.pixelRatio * V.auraRangeBuffer;
                    Wa[0] = tb;
                    var rb = V.BM;
                    Ca[0] = rb.mesh.length;
                    Ca[1] = 1;
                    Ca[2] = 0;
                    Ca[3] = 0;
                    Ca[4] = 0;
                    Ca[5] = rb.bbox[2] - rb.bbox[0] + 2 * tb;
                    Ca[6] = rb.bbox[3] - rb.bbox[1] + 2 * tb;
                    tb = [rb.mesh.length];
                    var pb = 4 * Il;
                    0 + rb.mesh.length >= pb && console.error("TOO COMPLEX");
                    Na.set(tb, pb);
                    rb = ng(rb.mesh);
                    Na.set(rb, 0);
                    Ej(V.gl, ib, 256, 256, Na)
                },
                vA: !0,
                rG: !1
            };
            return ob
        })
    }
    function Jk(V) {
        return {
            commands: V.commands.map(da => {
                var ia = da.type
                    , na = da.x
                    , Fa = da.y
                    , Ca = da.x1
                    , Na = da.y1
                    , Wa = da.x2
                    , Xa = da.y2;
                if ("M" === da.type || "L" === da.type)
                    return {
                        type: ia,
                        x: na,
                        y: Fa
                    };
                if ("Q" === da.type)
                    return {
                        type: ia,
                        x: na,
                        y: Fa,
                        x1: Ca,
                        y1: Na
                    };
                if ("C" === da.type)
                    return {
                        type: ia,
                        x: na,
                        y: Fa,
                        x1: Ca,
                        y1: Na,
                        x2: Wa,
                        y2: Xa
                    };
                if ("Z" === da.type)
                    return {
                        type: ia
                    }
            }
            )
        }
    }
    function km(V, da, ia) {
        V = Object.assign({}, V, {
            fontSize: ia
        });
        V.gPaths = V.gPaths.map(na => {
            var Fa = Jk(na.path)
                , Ca = 0
                , Na = 0
                , Wa = void 0
                , Xa = void 0;
            Ca = void 0 !== Ca ? Ca : 0;
            Na = void 0 !== Na ? Na : 0;
            var ib = Fa.commands
                , gb = 1 / (void 0 !== da ? da : 1e3) * ia;
            void 0 === Wa && (Wa = gb);
            void 0 === Xa && (Xa = gb);
            Xa = -Xa;
            for (gb = 0; gb < ib.length; gb += 1) {
                let ob = ib[gb];
                switch (ob.type) {
                case "M":
                case "L":
                    ob.x = Ca + ob.x * Wa;
                    ob.y = Na + -ob.y * Xa;
                    break;
                case "Q":
                    ob.x1 = Ca + ob.x1 * Wa;
                    ob.y1 = Na + -ob.y1 * Xa;
                    ob.x = Ca + ob.x * Wa;
                    ob.y = Na + -ob.y * Xa;
                    break;
                case "C":
                    ob.x1 = Ca + ob.x1 * Wa,
                    ob.y1 = Na + -ob.y1 * Xa,
                    ob.x2 = Ca + ob.x2 * Wa,
                    ob.y2 = Na + -ob.y2 * Xa,
                    ob.x = Ca + ob.x * Wa,
                    ob.y = Na + -ob.y * Xa
                }
            }
            return {
                char: na.char,
                advanceWidth: na.advanceWidth,
                path: Fa
            }
        }
        );
        return V
    }
    function Hk(V, da) {
        var ia = document.createElement("canvas");
        ia.width = Math.round(V * window.devicePixelRatio * .75);
        ia.height = Math.round(da * window.devicePixelRatio * .75);
        ia.style.width = "100%";
        ia.style.height = da + "px";
        ia.style.imageRendering = "optimizeSpeed";
        return ia
    }
    function Sa(V) {
        V.iFrame = 0;
        V.startTime = null;
        V.iTime = 0;
        V.programs.length = 0;
        V.yF = null;
        V.isFlat = !1;
        V.vW = null;
        V.Vf && V.Vf.cv && Og(V, V.Vf.cv)
    }
    function jb(V, da) {
        return my(function*() {
            if (!da.sceneScript)
                try {
                    da.sceneScript = window.kc(da.s7 || window.K)
                } catch (Xa) {
                    throw console.log(Xa),
                    "sceneShader conversion error"
                }
            var ia = da.sceneScript;
            var na = V.fontConfig.text
                , Fa = V.fontConfig.size
                , Ca = V.fontConfig.font;
            if (V.yF) {
                Ca = V.yF;
                var Na = V.yF.unitsPerEm;
                V.kernings = V.yF.kernings;
                V.unitsPerEm = Na;
                var Wa = !1
            } else {
                let {xF: Xa, kernings: ib, unitsPerEm: gb, cached: ob} = Tb(V.cache, Ca.opentype, Ca.EGa, na);
                Ca = Xa;
                V.kernings = ib;
                V.unitsPerEm = gb;
                Wa = ob
            }
            da.$u = !0;
            da.sceneScript = ia;
            da.text = na;
            V.X0 = window.innerWidth > 800 && V.bma;
            V.Vqa = V.X0 ? 100 : 1 / 0;
            V.EP = 0;
            V.sr = !0;
            V.hCa = Ca;
            Ca.cutoff = .25;
            Ca.buffer = 20;
            Na = qf(V, da);
            ia = yield ab(V, Ca, da, na, Fa, da.onFrameUpdate, ia, Wa);
            na = yield Na;
            if (!na)
                return null;
            V.programs.push(na);
            ia.program = na;
            qg(V, ia, na);
            V.meshes && (V.meshes.length = 0);
            V.meshes = [ia]
        })
    }
    function ab(V, da, ia, na, Fa, Ca) {
        return my(function*() {
            var {xF: Na, iB: Wa, Sp: Xa} = ic(V, na, da, V.fontConfig.sdfFontSize, V.unitsPerEm);
            V.xF = Na;
            V.iB = Wa;
            V.Sp = Xa;
            V.F_ && V.F_.channels.forEach(ob => ob.destroy());
            var Wa = Fa / V.fontConfig.sdfFontSize * V.pixelRatio;
            Wa = yield Promise.all([zh(V, V.iB, V.Sp, V.rangeBuffer, Na.cutoff, Gg[0], Gg[1]), Cj(V, V.auraRangeBuffer * Wa, Na.cutoff, Kh[0], Kh[1])]);
            V.tE = null;
            var Xa = {};
            "sdf" !== ia.options.type && (Xa = Gb(V, na, Fa, V.convexify));
            Xa.channels = Wa;
            V.F_ = Xa;
            V.fontSize = Fa * V.DO;
            Ca.includes("initBuffers") && (Ca = "(glState, time, mesh, done, draw) => {\n  drawScene(glState, mesh.program, glState.textAttributes.textCoords, glState.textAttributes.vertexElements, glState.textAttributes.textureElements)\n}");
            Xa.onFrameUpdate = Ad(Ca, "onFrameUpdateMesh");
            return Xa
        })
    }
    function nb(V) {
        if (!V.Bea) {
            V.antialias = void 0 === V.antialias || V.antialias;
            if (V.antialias) {
                var da = V.gl;
                let gb = da.createFramebuffer();
                var ia = gb
                    , na = V.sr ? 5 : 1
                    , Fa = V.nb.w
                    , Ca = V.nb.h;
                let ob = []
                    , tb = [];
                da.bindFramebuffer(36160, ia);
                for (var Na = 0; Na < 0 + na; Na++) {
                    let rb = 36064 + Na
                        , pb = da.createRenderbuffer();
                    var Wa = da
                        , Xa = Fa
                        , ib = Ca;
                    Wa.bindRenderbuffer(36161, pb);
                    Wa.renderbufferStorageMultisample(36161, Math.min(Wa.getParameter(36183), 4), 32856, Xa, ib);
                    da.framebufferRenderbuffer(36160, rb, 36161, pb);
                    ob[Na] = pb;
                    tb[Na] = rb
                }
                na = ac(da, Fa, Ca, na);
                da.bindFramebuffer(36160, ia);
                V.Vf = {
                    outTextures: [],
                    Lpa: ob,
                    drawBuffers: tb,
                    Ce: ia,
                    width: Fa,
                    height: Ca,
                    cv: na
                };
                V.X0 && window.P(V, V.Vf);
                V.wF = gb
            }
            V.Bea = !0
        }
    }
    function Gb(V, da, ia, na) {
        na = void 0 === na || na;
        var Fa = structuredClone(V.iB);
        na && Fa.forEach(Ca => {
            if (Ca.xh) {
                var Na = Ca.xh.filter(Wa => !Wa.Dr);
                Na = Zb(ec(Na));
                Fb(Na, V.rangeBuffer, V.rangeBuffer);
                Ca.xh = [Na]
            }
        }
        );
        da = Ze(V, Fa, V.Sp, da);
        da = vd(V, da);
        da.size = ia;
        return da
    }
    function Tb(V, da, ia, na) {
        return ch(ia + na, V, () => {
            var Fa = window.Wb(da, na);
            return {
                xF: Fa,
                kernings: Fa.kernings,
                ascender: Fa.ascender,
                unitsPerEm: Fa.unitsPerEm
            }
        }
        )
    }
    function ic(V, da, ia, na, Fa) {
        var Ca = V.rangeBuffer
            , Na = V.simplif
            , Wa = V.thicX
            , Xa = V.thicY
            , ib = ia.cutoff
            , gb = ia.ascender;
        return ch("" + da + Ca + Na + Wa + Xa + ib + gb + na + Fa, V.cache, () => {
            var ob = km(ia, Fa, na)
                , tb = Li(ob.gPaths, na, Ca, ib, Fa, gb, Na, Wa, Xa)
                , rb = Fd(tb, na, Ca, Gg[0], Gg[1]).reduce( (pb, xb) => {
                pb[xb.char] = xb;
                return pb
            }
            , {});
            return {
                xF: ob,
                iB: tb,
                Sp: rb
            }
        }
        )
    }
    function Kb(V, da, ia) {
        da = Kg(da, V);
        V.$v = da;
        var na = da.getUniformsRef();
        na.charLen = ia.length;
        Ae(na, da.getVaryingDefs());
        ia = da.oka();
        vb(V, da.Bka(), ia);
        da.attribs = ia;
        da.rfa = ia.reduce( (Fa, Ca) => {
            Fa[Ca.name] = Ca.buffer;
            return Fa
        }
        , {});
        da.feedback = ia;
        return sg(da.getVaryingDefs())
    }
    function vb(V, da, ia) {
        ia = void 0 === ia ? [] : ia;
        var na = [];
        da && (na = da.items.map(Fa => Fa[1]),
        na.forEach(Fa => {
            if (!ia.find(Ca => Ca.name === Fa))
                throw `Feedback attribute ${Fa} not found`
        }
        ));
        ia.forEach(Fa => {
            var Ca = na.includes(Fa.name)
                , Na = Pg(Fa);
            Fa.buffer = Ic(V.gl, Na, Fa.$t, Ca, Ca)
        }
        )
    }
    function Gc(V, da) {
        return my(function*() {
            V.bgColor = da.bgColor;
            V.baseColor = da.baseColor;
            V.primaryColor = da.primaryColor;
            V.secondColor = da.secondColor;
            V.DO = da.effectScale / 10;
            V.rangeBuffer = da.rangeBuffer;
            V.auraRangeBuffer = da.auraRangeBuffer;
            V.lineHeightIn = da.lineHeightIn;
            V.convexify = da.convexify;
            V.kernSize = da.kernSize;
            V.simplif = da.simplif;
            V.thicX = da.thicX;
            V.thicY = da.thicY;
            V.unitsPerEm = da.unitsPerEm;
            lj.backgroundColor = "rgba(" + [V.bgColor.r, V.bgColor.g, V.bgColor.b, V.bgColor.a].join() + ")";
            V.fontConfig = da.fontConfig;
            var ia = Vc(da.glyphPathSet);
            V.kernings = ia.kernings;
            V.programs = [];
            var na = da.preset.sceneScript.inouts;
            Object.keys(na).forEach(Xa => {
                "feedback" !== Xa && (na[Xa] = na[Xa].map(ib => ({
                    name: ib[0],
                    type: ib[1],
                    $t: ib[2],
                    dO: ib[3],
                    Vh: ib[4],
                    $D: ib[5]
                })))
            }
            );
            for (var Fa = [], Ca = 0; Ca < da.meshes.length; Ca++) {
                var Na = da.meshes[Ca];
                da.preset.image = da.preset.image.replaceAll(";", ";\n");
                da.preset.text = da.fontConfig.text;
                var Wa = qf(V, da.preset);
                Na = yield ab(V, ia, da.preset, da.fontConfig.text, da.fontConfig.size, Na.onFrameUpdate, da.preset.sceneScript);
                Wa = yield Wa;
                if (!Wa)
                    return null;
                V.programs.push(Wa);
                Na.program = Wa;
                qg(V, Na, Wa);
                Fa.push(Na)
            }
            return {
                preset: da.preset,
                meshes: Fa
            }
        })
    }
    function Hc(V) {
        return my(function*() {
            var da = V.fontConfig.size;
            V.fontConfig.text;
            V.fontConfig.size = .75 * da;
            da = !1;
            if (V.p0)
                for (var ia = 0; ia < V.p0.length; ia++)
                    null === (yield jb(V, V.p0[ia])) && (da = !0);
            da && Ge(V);
            return da
        })
    }
    function Vc(V) {
        V.gPaths.forEach(da => {
            da.packedPath && (da.path = ue(da.packedPath),
            delete da.packedPath)
        }
        );
        return V
    }
    function vd(V, da) {
        var ia = {
            channels: [],
            width: da.width,
            height: da.height,
            WO: da.WO,
            VO: da.VO,
            W5: Ic(V.gl, da.Kv.array, 3)
        };
        ia.YFa = da;
        da.t9 && (ia.Zwa = Ic(V.gl, da.t9.array, 2));
        da.fj && (ia.wA = Ic(V.gl, da.fj.array, 3));
        return ia
    }
    function gf(V, da) {
        Ge(V);
        if (V.jk)
            console.warn("Animation already started");
        else {
            var ia = {
                abort: !1,
                stop: !1
            };
            V.jk = !0;
            da = Fe(V, da, ia);
            V.HE = ia;
            da(performance.now())
        }
    }
    function Fe(V, da, ia) {
        V.EP = 0;
        V.startTime = null;
        return function Ca(Fa) {
            ia.abort || (Lf(V, Fa),
            V.jk && !ia.stop && (ia.frame = requestAnimationFrame(Ca)))
        }
    }
    function uc(V) {
        var da = V.Qf
            , ia = V.I_
            , na = V.Sy
            , Fa = V.viewMatrix;
        V.sQ;
        if (V.cameraType !== V.vW) {
            V.vW = V.cameraType;
            var Ca = "p" === V.cameraType
                , Na = Ca ? V.nb.w / 2 : 0
                , Wa = Ca ? V.nb.h / 2 : 0;
            V.Qf.set([Na, Wa, Ca ? 350 : 100]);
            V.I_.set([Na, Wa, 0])
        }
        Wf(Fa);
        da[0] === ia[0] && da[1] === ia[1] && da[2] === ia[2] && (console.log("Error: Camera and target at the same position", da),
        ia[2] += .01);
        var Xa = [0, 1, 0];
        V = da[0];
        Ca = da[1];
        da = da[2];
        Na = Xa[0];
        Wa = Xa[1];
        var ib = Xa[2];
        Xa = V - ia[0];
        var gb = Ca - ia[1];
        ia = da - ia[2];
        var ob = Xa * Xa + gb * gb + ia * ia;
        ob > 0 && (ob = 1 / Math.sqrt(ob),
        Xa *= ob,
        gb *= ob,
        ia *= ob);
        var tb = Wa * ia - ib * gb;
        ib = ib * Xa - Na * ia;
        Na = Na * gb - Wa * Xa;
        ob = tb * tb + ib * ib + Na * Na;
        ob > 0 && (ob = 1 / Math.sqrt(ob),
        tb *= ob,
        ib *= ob,
        Na *= ob);
        na[0] = tb;
        na[1] = ib;
        na[2] = Na;
        na[3] = 0;
        na[4] = gb * Na - ia * ib;
        na[5] = ia * tb - Xa * Na;
        na[6] = Xa * ib - gb * tb;
        na[7] = 0;
        na[8] = Xa;
        na[9] = gb;
        na[10] = ia;
        na[11] = 0;
        na[12] = V;
        na[13] = Ca;
        na[14] = da;
        na[15] = 1;
        null === ae(Fa, na) && console.log("invert failed")
    }
    function Lf(V, da) {
        var ia = V.gl
            , na = V.canvas;
        V.hostMode || (V.Dl || (V.Dl = ia.createState()),
        ia.saveState(V.Dl),
        ia.bindVertexArray(null),
        ia.bindBuffer(ia.ARRAY_BUFFER, null),
        ia.bindBuffer(ia.UNIFORM_BUFFER, null),
        ia.enable(ia.CULL_FACE),
        ia.cullFace(ia.BACK),
        ia.frontFace(ia.CCW));
        ia.Ks = 2;
        null === V.startTime && (V.startTime = da);
        da -= V.startTime;
        var Fa = V.mouse
            , Ca = V.rQ;
        V.antialias && ia.bindFramebuffer(36160, V.wF);
        var Na = V.DO;
        ia.viewport(0, 0, V.nb.w * Na, V.nb.h * Na);
        var Wa = {
            iFrame: V.iFrame,
            iTime: .001 * da,
            iMouse: [Fa.x, Fa.y, Fa.scroll, Fa.Wk],
            iMousePrev: [Ca.x, Ca.y, Ca.scroll, Ca.Wk],
            iResolution: [V.nb.w * Na, V.nb.h * Na],
            iResolutionInv: [1 / (V.nb.w * Na), 1 / (V.nb.h * Na)],
            cameraPositionIn: V.Qf
        };
        Og(V);
        var {uta: Xa, vta: ib} = fh(V, Wa);
        V.programs.forEach(gb => {
            V.gl.useProgram(gb);
            V.gl.bindVertexArray(gb.Nn);
            Gf(ia, gb.uniforms, {
                iFrame: Wa.iFrame,
                iTime: Wa.iTime,
                iMouse: Wa.iMouse,
                iMousePrev: Wa.iMousePrev,
                iResolution: Wa.iResolution,
                iResolutionInv: Wa.iResolutionInv,
                cameraPositionIn: Wa.cameraPositionIn
            });
            pf(ia, gb, Xa, ib)
        }
        );
        V.builtInUniformValues = {
            uBgColor: Uc(V.bgColor),
            uBaseColor: Uc(V.baseColor),
            uPrimaryColor: Uc(V.primaryColor),
            uSecondaryColor: Uc(V.secondColor),
            rangeBuffer: V.rangeBuffer,
            "u_text_coords[0]": V.textAttributes.textCoords.array,
            u_video_render: V.Xo ? 1 : 0
        };
        Fa = V.meshes[0].channels[0].target.outTextures;
        V.z_ = {
            u_sdf_tex: Fa[0],
            u_sdf_tex_px: Fa[1],
            u_sdf_2_tex: Fa[2]
        };
        V.meshes.forEach(gb => {
            gb.channels.forEach( (ob, tb) => {
                ob.vA && (ob.vA = !1,
                ob.rG = !1,
                ob.resize());
                ob.rG || (ob.rG = !0,
                Ng(V, gb.channels[tb]))
            }
            );
            V.gl.bindFramebuffer(36160, V.Vf.Ce);
            V.Vf.drawBuffers.length > V.iQ ? V.gl.drawBuffers(V.Vf.drawBuffers.slice(0, V.iQ)) : V.gl.drawBuffers(V.Vf.drawBuffers);
            V.builtInAttributeValues = {
                position: gb.W5,
                uv: gb.Zwa,
                normal: gb.wA
            };
            gb.onFrameUpdate(V, da, gb, () => {
                uc(V, V.modelMatrix)
            }
            , Wd)
        }
        );
        V.antialias && (Fa = V.nb.w,
        Ca = V.nb.h,
        V.ow || (V.ow = ac(ia, Fa, Ca, V.sr ? 5 : 1)),
        ia.bindFramebuffer(36008, V.wF),
        ia.readBuffer(36064),
        ia.bindFramebuffer(36009, V.ow.Ce),
        ia.drawBuffers(V.Vf.drawBuffers),
        ia.blitFramebuffer(0, 0, Fa, Ca, 0, 0, Fa, Ca, 16384, 9729),
        V.Mpa && (ia.bindFramebuffer(36008, V.wF),
        ia.bindFramebuffer(36009, null),
        ia.blitFramebuffer(0, 0, Fa, Ca, 0, 0, Fa, Ca, 16384, 9729)),
        $d(ia, V.Vf, V.Vf.cv, Fa, Ca));
        da - V.EP > V.Vqa && (V.EP = da,
        window.P(V, V.Vf));
        V.dr && (0 === na.width || 0 === na.height ? console.log("canvas width or height is 0") : (V.dr.context.clearRect(0, 0, na.width, na.height),
        V.dr.context.drawImage(na, 0, 0)));
        V.Dl && (ia.restoreState(V.Dl),
        V.gl.bindFramebuffer(36160, null),
        V.gl.bindRenderbuffer(36161, null));
        V.iFrame++
    }
    function Ge(V) {
        V.HE && (cancelAnimationFrame(V.HE.frame),
        V.HE.abort = !0,
        V.HE.stop = !0);
        V.jk = !1
    }
    function ch(V, da, ia) {
        if (da[V])
            return Object.assign(da[V], {
                cached: !0
            });
        da[V] = ia();
        return Object.assign(da[V], {
            cached: !1
        })
    }
    function Lg(V) {
        var da = V.vertexShader
            , ia = "#version 300 es\nprecision highp float;\nprecision highp int;\nin vec3 position;       // position attribute\nin vec4 fontVert;       // position attribute - holds a vert with pos as xy textures as zw\nin vec2 uv;             // uv attribute - on sdf and other maps\nin vec3 normal;         // normal attribute\nout vec2 texCoord;      // holds text coordinates\n\nuniform float iTime;\nuniform int iFrame;\nuniform vec4 iMouse;\nuniform vec4 iMousePrev;\nuniform vec2 iResolution;\nuniform vec2 iResolutionInv;\n\nuniform float iFontSize;\nuniform float iTextWidth;\nuniform float iTextHeight;\nuniform int iGlyphIndexes[32];\nuniform mat4 u_text_coords[40];\n\nuniform vec3 cameraPosition; // legacy\nuniform mat4 modelMatrix;\nuniform mat4 viewMatrix;\nuniform mat4 projMatrix;\nuniform mat4 mvpMatrix;\n\nuniform float rangeBuffer;\nuniform float pixelRatio;\n";
        V.xw && (V.xw.includes("cameraPosition") && (ia = ia.replace("uniform vec3 cameraPosition;", "")),
        ia += V.xw);
        var [,V,da,Ca] = ud(da);
        ia += Ps;
        return {
            Nz: ia.split(/\r?\n/).length,
            text: ia + V,
            ur: da,
            UE: Ca
        }
    }
    function Mg(V, da) {
        var ia = "sdf" === da.options.type
            , na = da.$u ? Zh : "#version 300 es\nprecision highp float;\nprecision highp int;\nin vec2 texCoord;\n";
        ia || (na = na.replace("in vec2 v_texcoord_sdf;", ""),
        na = na.replace("in vec2 v_texcoord_aura;", ""));
        da.xw && (na += da.xw);
        if (da.$u) {
            let Wa = V.sr;
            na += `
${Wa ? "layout(location = 0)" : ""} out vec4 mainOut;
`;
            for (var Fa = 1; Fa < V.iQ; Fa++)
                na += (Wa ? `layout(location = ${Fa}) out ` : "") + `vec4 layer${Fa};
`
        }
        if (!da.image)
            throw "Empty frag";
        na = na + "\nin vec2 fragCoord;\nuniform float iTime;\nuniform int iFrame;\nuniform vec4 iMouse;\nuniform vec4 iMousePrev;\nuniform vec2 iResolution;\nuniform vec2 iResolutionInv;\n" + (da.$u && ia ? SE : "");
        da = na + da.image + (da.$u ? Jb(TE, {
            DEFINE_IS_SDF: void 0 !== ia && ia,
            DEFINE_LAYOUT_OUT: V.sr
        }) : mj);
        var [ia,da] = wh(da);
        V.toa = Math.max(V.toa || 0, da);
        return {
            Nz: na.split(/\r?\n/).length,
            text: ia
        }
    }
    function wh(V) {
        var da = V.match(/CNT:(\d+)/g);
        if (!da)
            return [V, 0];
        da = da.map(ia => parseInt(ia.replace("CNT:", ""), 10));
        da = Math.max(...da);
        return [V.replace(/CNT:(\d+)/g, ""), da]
    }
    function of(V) {
        if (!V.Vo.resize && !V.Vo.y4) {
            var da = 0
                , ia = lj.overflow
                , na = lj.overscrollBehaviorY
                , Fa = (tb, rb) => tb.overscrollBehaviorY = void 0 === rb ? "contain" : rb
                , Ca = 0
                , Na = 0
                , Wa = !1
                , Xa = 0
                , ib = document.documentElement
                , gb = V.mouse
                , ob = V.rQ;
            V.Vo = {
                resize: og(V),
                touchstart: tb => {
                    tb.target === V.canvas && (Xa = ib.scrollTop,
                    Wa = !1)
                }
                ,
                touchend: tb => {
                    tb.target === V.canvas && (Na = Ca = da = 0,
                    lj.overflow = ia,
                    Fa(lj, na),
                    Fa(ib.style, na),
                    Wa = !1,
                    V.Vo.pointerup(tb))
                }
                ,
                touchmove: tb => {
                    if (tb.target === V.canvas) {
                        var {clientX: rb, clientY: pb} = tb.changedTouches[0]
                            , xb = rb - gb.J0;
                        gb.J0 = rb;
                        var rb = pb - gb.K0;
                        gb.K0 = pb;
                        ++da < 4 ? (Ca += xb,
                        Na += rb) : 4 === da ? Math.abs(Na / Ca) > 3 ? Wa = !0 : (ib.scrollTop = Xa,
                        lj.overflow = "hidden",
                        Fa(lj),
                        Fa(ib.style)) : Wa ? tb.preventDefault() : (ib.scrollTop = Xa,
                        V.Qf[0] -= xb,
                        V.Qf[1] += rb)
                    }
                }
                ,
                pointermove: Yf(V),
                pointerdown: tb => {
                    tb.target === V.canvas && (tb.preventDefault(),
                    tb.stopPropagation(),
                    ob.Wk = gb.Wk,
                    gb.Wk = !0,
                    gb.A_ = tb.target,
                    gb.J0 = tb.clientX,
                    gb.K0 = tb.clientY)
                }
                ,
                pointerup: () => {
                    ob.Wk = gb.Wk;
                    gb.Wk = !1;
                    gb.A_ = null
                }
            };
            window.addEventListener("resize", V.Vo.resize);
            V.bja && Object.keys(V.Vo).forEach(tb => "resize" !== tb && document.addEventListener(tb, V.Vo[tb], {
                passive: !1
            }))
        }
    }
    function og(V) {
        return function(da) {
            var ia = V.canvas;
            if (V.hostMode) {
                var na = V.jk;
                Og(V);
                V.pixelRatio = window.devicePixelRatio;
                var Fa = V.dr ? V.SAa : ia.parentElement
                    , Ca = Math.round(Fa.clientWidth * V.pixelRatio * .75)
                    , Na = Math.round(Fa.clientHeight * V.pixelRatio * .75);
                if (0 === Ca || 0 === Na) {
                    if (null === da)
                        throw Error("Must initialize with non 0 size canvas")
                } else
                    V.dr || (V.Xo ? (Ca = V.Xo.w,
                    Na = V.Xo.h,
                    ia.style.width = Ca + "px",
                    ia.style.height = Na + "px",
                    Fa.style.height = Na + "px") : (ia.style.width = "100%",
                    ia.style.height = V.org.h + "px",
                    Fa.style.height = V.org.h + "px")),
                    V.dr && (V.dr.canvas.width = Ca,
                    V.dr.canvas.height = Na),
                    V.resize(V, Ca, Na, V.pixelRatio),
                    null !== da && Hc(V).then(Wa => {
                        Wa || (na ? gf(V, V.meshes) : Lf(V, performance.now()))
                    }
                    )
            }
        }
    }
    function pg(V, da, ia, na) {
        var Fa = V.gl
            , Ca = V.canvas;
        na = na || window.devicePixelRatio;
        V.Bsa && da === V.nb.w && ia === V.nb.h && V.pixelRatio === na || (V.oR || (V.oR = Fa.createState()),
        Fa.saveState(V.oR),
        V.Bsa = !0,
        V.pixelRatio = na,
        !V.hostMode || da === Ca.width && ia === Ca.height || (Ca.width = da,
        Ca.height = ia),
        V.aspect = da / ia,
        V.nb.w = da,
        V.nb.h = ia,
        V.Wfa = Ca.getBoundingClientRect(),
        nb(V),
        V.Vf.Lpa.forEach(Na => {
            var Wa = V.nb.w
                , Xa = V.nb.h;
            Fa.bindRenderbuffer(36161, Na);
            Fa.renderbufferStorageMultisample(36161, Math.min(Fa.getParameter(36183), 4), 32856, Wa, Xa)
        }
        ),
        V.Vf.cv.resize(V.nb.w, V.nb.h),
        V.ow && V.ow.resize(V.nb.w, V.nb.h),
        V.Mva && V.Mva.resize(V.nb.w, V.nb.h),
        V.cna && V.cna.resize(V.nb.w, V.nb.h),
        V.meshes && V.meshes.forEach(Na => Na.channels.forEach(Wa => Wa.vA = !0)),
        Fa.restoreState(V.oR))
    }
    function Yf(V) {
        var da = Date.now();
        return function(ia) {
            if (ia.target === V.canvas || V.mouse.A_ === V.canvas) {
                var na = Date.now();
                if (!(na - da < 16)) {
                    da = na;
                    na = V.Wfa;
                    var Fa = ia.clientX - na.left
                        , Ca = ia.clientY - na.top;
                    V.mouse.Wk && (V.Qf[0] -= 5 * ia.movementX,
                    V.Qf[1] += 3 * ia.movementY);
                    Ca = na.height - Ca;
                    Fa *= V.pixelRatio;
                    Ca *= V.pixelRatio;
                    Object.assign(V.rQ, V.mouse);
                    V.mouse.x = Fa;
                    V.mouse.y = Ca;
                    V.mouse.scroll = (void 0 !== ia.scroll ? ia : V.mouse).scroll
                }
            }
        }
    }
    function qg(V, da, ia) {
        var na = V.gl;
        na.saveState(V.Dl);
        na.useProgram(ia);
        na.bindVertexArray(ia.Nn);
        Gf(na, ia.uniforms, {
            iFontSize: da.size,
            iTextWidth: da.width,
            iTextHeight: da.height,
            "iGlyphIndexes[0]": da.WO
        });
        na.restoreState(V.Dl)
    }
    function Ng(V, da) {
        var ia = V.gl
            , na = da.program;
        ia.useProgram(na);
        ia.bindVertexArray(na.Nn);
        ia.Ks = 2;
        na = V.nb.w;
        V = V.nb.h;
        ia.bindFramebuffer(36160, da.target.Ce);
        ia.viewport(0, 0, da.target.width, da.target.height);
        null !== da.target.Ce && (ia.drawBuffers(da.target.drawBuffers),
        da.target.outTextures.forEach(Fa => {
            yh(ia, 3553, Fa)
        }
        ));
        da.L0(ia);
        ia.viewport(0, 0, na, V)
    }
    function dh(V, da) {
        var ia = V.gl.drawMode
            , na = Object.assign({}, V.builtInUniformValues, V.z_);
        Wd(V, da, V.$v.rfa, na, V.$v.attribs[0].buffer.count, ia)
    }
    function Wd(V, da, ia, na, Fa, Ca) {
        Ca = void 0 === Ca ? 4 : Ca;
        var Na = V.gl;
        null === na && (na = Object.assign({}, V.builtInUniformValues, V.z_));
        Na.useProgram(da);
        Na.bindVertexArray(da.Nn);
        Na.Ks = 2;
        Na.bindFramebuffer(36160, V.wF);
        uc(V, V.modelMatrix);
        vh(V, da);
        var Wa = {}
            , Xa = [];
        da.II && da.ur.forEach(ib => {
            var [,gb] = ib;
            ib = V.$v.attribs.find(ob => ob.name === gb);
            if (!ib)
                throw `Attr ${gb} not found`;
            Wa[gb] = ib.buffer;
            Xa.push(ib.buffer.vI)
        }
        );
        ze(Na, da.attribs, Object.assign({}, ia, Wa));
        Gf(Na, da.uniforms, na);
        da.II && (Na.bindTransformFeedback(36386, da.II),
        Xa.forEach( (ib, gb) => Na.bindBufferBase(35982, gb, ib)),
        da.UE && Na.enable(35977),
        Na.beginTransformFeedback(Ca),
        da.ur.forEach(ib => {
            var [,gb] = ib;
            ib = V.$v.attribs.find(ob => ob.name === gb);
            if (!ib)
                throw `Attr ${gb} not found`;
            ib.buffer = ib.buffer.vI
        }
        ));
        Na.drawArrays(Ca, 0, Fa);
        da.II && (Na.endTransformFeedback(),
        da.UE && Na.disable(35977),
        Xa.forEach( (ib, gb) => Na.bindBufferBase(35982, gb, null)),
        Na.bindTransformFeedback(36386, null))
    }
    function Oh(V, da) {
        if (0 === V || 0 === da)
            throw Error("Cannot create a canvas with either dimention being 0");
        var ia = Hk(V, da)
            , {gl: na} = Ph(ia);
        return eh(na, ia, V, da)
    }
    function eh(V, da, ia, na) {
        da = {
            gl: V,
            canvas: da,
            NDa: !0,
            hostMode: !0,
            cache: {},
            defaults: {},
            errors: [],
            programs: [],
            org: {
                w: ia,
                h: na
            },
            nb: {
                w: 0,
                h: 0
            },
            Vo: {},
            DO: 1,
            rangeBuffer: 20,
            auraRangeBuffer: 50,
            mouse: {
                x: 0,
                y: 0,
                scroll: 0,
                Wk: !1
            },
            rQ: {
                x: 0,
                y: 0,
                scroll: 0,
                Wk: !1
            }
        };
        da.projMatrix = $e();
        da.tR = $e();
        da.viewMatrix = $e();
        da.sQ = $e();
        da.mvpMatrix = $e();
        da.modelMatrix = $e();
        da.Sy = $e();
        da.iQ = Math.min(5, V.getParameter(34852));
        da.Qf = new Float32Array([0, 0, 10]);
        da.I_ = new Float32Array([0, 0, 0]);
        da.Upa = V.getExtension("KHR_parallel_shader_compile");
        da.resize = pg;
        return da
    }
    function Ph(V) {
        var da = {
            antialias: !1,
            powerPreference: "high-performance"
        }
            , ia = Fa => V.getContext("webgl2", Object.assign({}, da, {
            desynchronized: void 0 === Fa || Fa
        }))
            , na = ia();
        if (null === na) {
            na = ia(!1);
            if (null === na)
                throw "no webgl2";
            na = ia();
            null === na && (na = ia(!1))
        }
        if ("true" === window.localStorage.DEBUG) {
            if (void 0 === window.WebGLDebugUtils)
                throw Error("WebGLDebugUtils is undefined, check weblg-debug.js");
            na = window.WebGLDebugUtils.createDebugContext(na)
        }
        return {
            gl: na
        }
    }
    function Og(V, da) {
        var ia;
        ({gl: V, bgColor: ia} = V);
        da && (V.bindFramebuffer(V.FRAMEBUFFER, da.Ce),
        V.drawBuffers(da.drawBuffers));
        V.clearColor(0, 0, 0, 0);
        V.clear(16640);
        V.clearBufferfv(6144, 0, Uc(ia))
    }
    function Dj(V, da, ia) {
        var na = V.createTexture();
        Ub(V, na, 3553, 9728, 9728);
        V.defaultPixelStore();
        V.texStorage2D(3553, 1, 34836, da, ia);
        return na
    }
    function Ej(V, da, ia, na, Fa) {
        V.bindTexture(3553, da);
        if (Fa.length !== ia * na * 4)
            throw Error("Data length wrong");
        V.defaultPixelStore();
        V.texSubImage2D(3553, 0, 0, 0, ia, na, 6408, 5126, Fa)
    }
    class Wc {
        constructor(V, da, ia) {
            this.array = V;
            this.itemSize = da;
            this.count = void 0 !== V ? V.length / da : 0;
            this.normalized = !0 === ia;
            this.version = 0
        }
    }
    class Ep extends Wc {
        constructor(V, da, ia) {
            super(new Float32Array(V), da, ia)
        }
    }
    var Bx = (V, da) => {
        var ia = V.reduce( (Ca, Na) => Ca + Na.length, 0);
        if (da && da.length < ia)
            throw Error("Target array count too low");
        var na = da || new Float32Array(ia)
            , Fa = 0;
        V.forEach(Ca => {
            na.set(Ca, Fa);
            Fa += Ca.length
        }
        );
        return na
    }
    ;
    class Tf {
        constructor(V, da) {
            this.x = V;
            this.y = da
        }
    }
    var Dx = {
        Ju: function(V, da, ia, na) {
            var Fa = V[3 * ia];
            ia = V[3 * ia + 1];
            var Ca = V[3 * na];
            na = V[3 * na + 1];
            return [new Tf(V[3 * da],V[3 * da + 1]), new Tf(Fa,ia), new Tf(Ca,na)]
        },
        Iu: function(V, da, ia, na, Fa) {
            var Ca = V[3 * da]
                , Na = V[3 * da + 1];
            da = V[3 * da + 2];
            var Wa = V[3 * ia]
                , Xa = V[3 * ia + 1];
            ia = V[3 * ia + 2];
            var ib = V[3 * na]
                , gb = V[3 * na + 1];
            na = V[3 * na + 2];
            var ob = V[3 * Fa]
                , tb = V[3 * Fa + 1];
            V = V[3 * Fa + 2];
            return Math.abs(Na - Xa) < Math.abs(Ca - Wa) ? [new Tf(Ca,1 - da), new Tf(Wa,1 - ia), new Tf(ib,1 - na), new Tf(ob,1 - V)] : [new Tf(Na,1 - da), new Tf(Xa,1 - ia), new Tf(gb,1 - na), new Tf(tb,1 - V)]
        }
    }
        , Qs = {
        mT: function(V, da, ia) {
            ia = void 0 === ia ? 2 : ia;
            var na = da && da.length
                , Fa = na ? da[0] * ia : V.length
                , Ca = M(V, 0, Fa, ia, !0)
                , Na = [];
            if (!Ca || Ca.next === Ca.ia)
                return Na;
            var Wa;
            if (na) {
                var Xa = Ca;
                var ib = ia;
                Ca = [];
                var gb;
                na = 0;
                for (gb = da.length; na < gb; na++) {
                    var ob = da[na] * ib;
                    var tb = na < gb - 1 ? da[na + 1] * ib : V.length;
                    var rb = M(V, ob, tb, ib, !1);
                    rb === rb.next && (rb.xB = !0);
                    ob = Ca;
                    tb = ob.push;
                    var pb = rb
                        , xb = rb;
                    do {
                        (pb.x < xb.x || pb.x === xb.x && pb.y < xb.y) && (xb = pb);
                        pb = pb.next
                    } while (pb !== rb);
                    tb.call(ob, xb)
                }
                Ca.sort(S);
                for (na = 0; na < Ca.length; na++)
                    a: {
                        ib = void 0;
                        da = Ca[na];
                        b: {
                            gb = Xa;
                            ob = -1 / 0;
                            tb = da.x;
                            rb = da.y;
                            do {
                                if (rb <= gb.y && rb >= gb.next.y && gb.next.y !== gb.y && (pb = gb.x + (rb - gb.y) * (gb.next.x - gb.x) / (gb.next.y - gb.y),
                                pb <= tb) && pb > ob && (ob = pb,
                                ib = gb.x < gb.next.x ? gb : gb.next,
                                pb === tb))
                                    break b;
                                gb = gb.next
                            } while (gb !== Xa);
                            if (ib) {
                                xb = ib;
                                var Qb = ib.x
                                    , rc = ib.y
                                    , nc = 1 / 0;
                                gb = ib;
                                do {
                                    if (tb >= gb.x && gb.x >= Qb && tb !== gb.x && ba(rb < rc ? tb : ob, rb, Qb, rc, rb < rc ? ob : tb, rb, gb.x, gb.y)) {
                                        pb = Math.abs(rb - gb.y) / (tb - gb.x);
                                        var Yb;
                                        if ((Yb = qa(gb, da)) && !(Yb = pb < nc) && (Yb = pb === nc) && !(Yb = gb.x > ib.x) && (Yb = gb.x === ib.x)) {
                                            Yb = ib;
                                            var cc = gb;
                                            Yb = ca(Yb.ia, Yb, cc.ia) < 0 && ca(cc.next, Yb, Yb.next) < 0
                                        }
                                        Yb && (ib = gb,
                                        nc = pb)
                                    }
                                    gb = gb.next
                                } while (gb !== xb)
                            } else
                                ib = null
                        }
                        if (!ib)
                            break a;
                        da = ya(ib, da);
                        O(da, da.next);
                        Xa = O(ib, ib.next)
                    }
                Ca = Xa
            }
            if (V.length > 80 * ia) {
                var hc = Wa = V[0];
                var Sc = na = V[1];
                for (ib = ia; ib < Fa; ib += ia)
                    da = V[ib],
                    Xa = V[ib + 1],
                    da < hc && (hc = da),
                    Xa < Sc && (Sc = Xa),
                    da > Wa && (Wa = da),
                    Xa > na && (na = Xa);
                Wa = Math.max(Wa - hc, na - Sc);
                Wa = 0 !== Wa ? 32767 / Wa : 0
            }
            Q(Ca, Na, ia, hc, Sc, Wa, 0);
            return Na
        }
    };
    class Bp {
        static Ri(V) {
            var da = V.length
                , ia = 0;
            for (let na = da - 1, Fa = 0; Fa < da; na = Fa++)
                ia += V[na].x * V[Fa].y - V[Fa].x * V[na].y;
            return .5 * ia
        }
        static A(V) {
            return Bp.Ri(V) < 0
        }
        static B(V) {
            var da = []
                , ia = []
                , na = []
                , Fa = [];
            va(V);
            Ba(ia, V);
            V = V.length;
            da.forEach(va);
            for (let Ca = 0; Ca < da.length; Ca++)
                na.push(V),
                V += da[Ca].length,
                Ba(ia, da[Ca]);
            da = Qs.mT(ia, na);
            for (ia = 0; ia < da.length; ia += 3)
                Fa.push(da.slice(ia, ia + 3));
            return Fa
        }
    }
    var qk = {
        kt: function(V, da, ia, na, Fa) {
            if (Ja(V, da, ia) || Ja(V, na, Fa))
                return [V.slice(0)];
            ia = sb(da, ia);
            var Ca = sb(na, Fa);
            na = [];
            Fa = [];
            for (da = 0; da < V.length; da += 2)
                Fa.push(sb(V[da], V[da + 1]));
            var Na = null
                , Wa = null;
            for (da = 0; da < Fa.length; da++) {
                var Xa = Fa[da]
                    , ib = Fa[(da + 1) % Fa.length]
                    , gb = sb(0, 0);
                ia.x === Xa.x && (ia.x -= .001);
                ia.y === Xa.y && (ia.y -= .001);
                Ca.x === ib.x && (Ca.x -= .001);
                Ca.y === ib.y && (Ca.y -= .001);
                (gb = eb(ia, Ca, Xa, ib, gb)) && (null === Na || ub(gb, Na) > 1e-10) && (null === Wa || ub(gb, Wa) > 1e-10) && ub(gb, Xa) > 1e-10 && ub(gb, ib) > 1e-10 && (gb.Ye = !0,
                gb.Sa = ub(ia, gb),
                na.push(gb),
                Na = Na || na[0],
                Wa = gb,
                Fa.splice(da + 1, 0, gb),
                da++)
            }
            if (na.length < 2)
                return [V.slice(0)];
            na.sort( (ob, tb) => ob.Sa - tb.Sa);
            V = [];
            for (da = 0; na.length > 1 && !(Fa.length,
            ia = na[0],
            Ca = na[1],
            Na = Fa.indexOf(ia),
            Wa = Fa.indexOf(Ca),
            Xa = !1,
            (Ia(Fa, Na) == Wa || (ia = na[1],
            Ca = na[0],
            Na = Fa.indexOf(ia),
            Wa = Fa.indexOf(Ca),
            Ia(Fa, Na) == Wa)) && (Xa = !0),
            Xa ? (da--,
            Xa = Ta(Fa, Na, Wa),
            V.push(Xa),
            Fa = Ta(Fa, Wa, Na),
            ia.Ye = Ca.Ye = !1,
            na.splice(0, 2),
            0 == na.length && V.push(Fa)) : (da++,
            na.reverse()),
            da > 1); )
                ;
            na = [];
            for (da = 0; da < V.length; da++) {
                Fa = V[da];
                ia = [];
                for (Ca = 0; Ca < Fa.length; Ca++)
                    ia.push(Fa[Ca].x, Fa[Ca].y);
                na.push(ia)
            }
            return na
        }
    }
        , rk = Array(1e5)
        , Gi = 0;
    class Dp {
        constructor(V, da) {
            function ia(Wa) {
                return this.x === Wa.x && this.y === Wa.y
            }
            this.type = "ExtrudeGridGeometry";
            this.parameters = {
                shapes: V,
                options: da
            };
            this.attributes = [];
            this.groups = [];
            this.index = null;
            this.morphAttributes = {};
            this.boundingBox = null;
            var na = Array.isArray(V) ? V : [V];
            V = [];
            var Fa = [];
            da = {
                curveSegments: void 0 !== da.curveSegments ? da.curveSegments : 12,
                steps: void 0 !== da.steps ? da.steps : 1,
                depth: void 0 !== da.depth ? da.depth : 100,
                gridSize: void 0 !== da.gridSize ? da.gridSize : 5,
                lidEnabled: void 0 === da.lidEnabled || da.lidEnabled,
                bevelEnabled: void 0 === da.bevelEnabled || da.bevelEnabled,
                bevelSide: void 0 !== da.bevelSide ? da.bevelSide : 2,
                bevelThickness: void 0 !== da.bevelThickness ? da.bevelThickness : 6,
                bevelOffset: void 0 !== da.bevelOffset ? da.bevelOffset : 0,
                bevelSegments: void 0 !== da.bevelSegments ? da.bevelSegments : 3,
                IT: void 0 !== da.ot ? da.ot : Dx
            };
            da.bevelSize = void 0 !== da.bevelSize ? da.bevelSize : da.bevelThickness - 2;
            da.bevelEnabled || (da.bevelOffset = da.bevelSize = da.bevelThickness = da.bevelSegments = 0);
            var Ca = na.filter(Wa => !Wa.Dr).map(Wa => Wa.map(Xa => ({
                x: Xa[0],
                y: Xa[1],
                equals: ia
            })));
            na.filter(Wa => Wa.Dr).map(Wa => Wa.map(Xa => ({
                x: Xa[0],
                y: Xa[1],
                equals: ia
            })));
            na = 0;
            for (var Na = Ca.length; na < Na; na++)
                Ya(this, {
                    m8: Ca[na],
                    Qd: []
                }, V, Fa, da);
            this.attributes.position = new Ep(V,3);
            this.attributes.uv = new Ep(Fa,2);
            this.attributes.normal = new Ep(V,3);
            this.boundingBox = e(this.attributes.position)
        }
    }
    class tk {
        constructor() {
            this.D = 1;
            this.points = [];
            this.A = .5 / this.D;
            this.A *= this.A
        }
        init(V, da, ia, na, Fa, Ca) {
            this.points = [];
            this.J(V, da, ia, na, Fa, Ca)
        }
        B(V, da) {
            this.points.push([V, da])
        }
        J(V, da, ia, na, Fa, Ca) {
            this.B(V, da);
            this.C(V, da, ia, na, Fa, Ca, 0);
            this.B(Fa, Ca)
        }
        C(V, da, ia, na, Fa, Ca, Na) {
            if (!(Na > 32)) {
                var Wa = (V + ia) / 2
                    , Xa = (da + na) / 2
                    , ib = (ia + Fa) / 2
                    , gb = (na + Ca) / 2
                    , ob = (Wa + ib) / 2
                    , tb = (Xa + gb) / 2
                    , rb = Fa - V
                    , pb = Ca - da
                    , xb = Math.abs((ia - Fa) * pb - (na - Ca) * rb);
                if (xb > tk.B) {
                    if (xb * xb <= this.A * (rb * rb + pb * pb)) {
                        if (0 < tk.A) {
                            return this.B(ob, tb),
                            void 0
                        }
                        xb = Math.abs(Math.atan2(Ca - na, Fa - ia) - Math.atan2(na - da, ia - V));
                        xb >= Math.PI && (xb = 2 * Math.PI - xb);
                        if (xb < 0) {
                            return this.B(ob, tb),
                            void 0
                        }
                    }
                } else {
                    xb = rb * rb + pb * pb;
                    if (0 === xb)
                        xb = cb(V, da, ia, na);
                    else {
                        xb = ((ia - V) * rb + (na - da) * pb) / xb;
                        if (xb > 0 && xb < 1)
                            return;
                        xb = xb <= 0 ? cb(ia, na, V, da) : xb >= 1 ? cb(ia, na, Fa, Ca) : cb(ia, na, V + xb * rb, da + xb * pb)
                    }
                    if (xb < this.A) {
                        return this.B(ia, na),
                        void 0
                    }
                }
                this.C(V, da, Wa, Xa, ob, tb, Na + 1);
                this.C(ob, tb, ib, gb, Fa, Ca, Na + 1)
            }
        }
    }
    tk.B = 1e-30;
    tk.A = .01;
    class Xh {
        constructor() {
            this.points = [];
            this.A = .5 / this.C;
            this.A *= this.A;
            this.C = 1
        }
        B(V, da) {
            this.points.push([V, da])
        }
        init(V, da, ia, na, Fa, Ca, Na, Wa) {
            this.points = [];
            this.A = .5 / this.C;
            this.A *= this.A;
            this.J(V, da, ia, na, Fa, Ca, Na, Wa)
        }
        J(V, da, ia, na, Fa, Ca, Na, Wa) {
            this.B(V, da);
            this.D(V, da, ia, na, Fa, Ca, Na, Wa, 0);
            this.B(Na, Wa)
        }
        D(V, da, ia, na, Fa, Ca, Na, Wa, Xa) {
            if (!(Xa > 32)) {
                var ib = (V + ia) / 2
                    , gb = (da + na) / 2
                    , ob = (ia + Fa) / 2
                    , tb = (na + Ca) / 2
                    , rb = (Fa + Na) / 2
                    , pb = (Ca + Wa) / 2
                    , xb = (ib + ob) / 2
                    , Qb = (gb + tb) / 2
                    , rc = (ob + rb) / 2
                    , nc = (tb + pb) / 2
                    , Yb = (xb + rc) / 2
                    , cc = (Qb + nc) / 2
                    , hc = Na - V
                    , Sc = Wa - da
                    , Bc = Math.abs((ia - Na) * Sc - (na - Wa) * hc)
                    , Kc = Math.abs((Fa - Na) * Sc - (Ca - Wa) * hc);
                switch ((Math.floor(Bc > Xh.B) << 1) + Math.floor(Kc > Xh.B)) {
                case 0:
                    Kc = hc * hc + Sc * Sc;
                    if (0 === Kc)
                        Bc = cb(V, da, ia, na),
                        Kc = cb(Na, Wa, Fa, Ca);
                    else {
                        Kc = 1 / Kc;
                        Bc = Kc * ((ia - V) * hc + (na - da) * Sc);
                        Kc *= (Fa - V) * hc + (Ca - da) * Sc;
                        if (Bc > 0 && Bc < 1 && Kc > 0 && Kc < 1)
                            return;
                        Bc = cb(ia, na, Bc <= 0 ? V : Bc >= 1 ? Na : V + Bc * hc, Bc <= 0 ? da : Bc >= 1 ? Wa : da + Bc * Sc);
                        Kc = cb(Fa, Ca, Kc <= 0 ? V : Kc >= 1 ? Na : V + Kc * hc, Kc <= 0 ? da : Kc >= 1 ? Wa : da + Kc * Sc)
                    }
                    if (Bc > Kc) {
                        if (Bc < this.A) {
                            return this.B(ia, na),
                            void 0
                        }
                    } else if (Kc < this.A) {
                        return this.B(Fa, Ca),
                        void 0
                    }
                    break;
                case 1:
                    if (Kc * Kc <= this.A * (hc * hc + Sc * Sc)) {
                        if (0 < Xh.A) {
                            return this.B(ob, tb),
                            void 0
                        }
                        hc = Math.abs(Math.atan2(Wa - Ca, Na - Fa) - Math.atan2(Ca - na, Fa - ia));
                        hc >= Math.PI && (hc = 2 * Math.PI - hc);
                        if (hc < 0) {
                            this.B(ia, na);
                            this.B(Fa, Ca);
                            return
                        }
                    }
                    break;
                case 2:
                    if (Bc * Bc <= this.A * (hc * hc + Sc * Sc)) {
                        if (0 < Xh.A) {
                            return this.B(ob, tb),
                            void 0
                        }
                        hc = Math.abs(Math.atan2(Ca - na, Fa - ia) - Math.atan2(na - da, ia - V));
                        hc >= Math.PI && (hc = 2 * Math.PI - hc);
                        if (hc < 0) {
                            this.B(ia, na);
                            this.B(Fa, Ca);
                            return
                        }
                    }
                    break;
                case 3:
                    if ((Bc + Kc) * (Bc + Kc) <= this.A * (hc * hc + Sc * Sc)) {
                        if (0 < Xh.A) {
                            return this.B(ob, tb),
                            void 0
                        }
                        Kc = Math.atan2(Ca - na, Fa - ia);
                        hc = Math.abs(Kc - Math.atan2(na - da, ia - V));
                        ia = Math.abs(Math.atan2(Wa - Ca, Na - Fa) - Kc);
                        hc >= Math.PI && (hc = 2 * Math.PI - hc);
                        ia >= Math.PI && (ia = 2 * Math.PI - ia);
                        if (hc + ia < 0) {
                            return this.B(ob, tb),
                            void 0
                        }
                    }
                }
                this.D(V, da, ib, gb, xb, Qb, Yb, cc, Xa + 1);
                this.D(Yb, cc, rc, nc, rb, pb, Na, Wa, Xa + 1)
            }
        }
    }
    Xh.B = 1e-30;
    Xh.A = .01;
    class Hl {
        constructor(V, da, ia, na) {
            this.x1 = V;
            this.y1 = da;
            this.x2 = ia;
            this.y2 = na;
            this.ia;
            this.next;
            this.point = !1;
            this.x1 == this.x2 && this.y1 && this.y2 && (this.point = !0)
        }
    }
    class Ms {
        constructor(V, da, ia) {
            this.bF = V;
            var na = this.B(V)
                , Fa = V.length - 1;
            for (let Ca = 0; Ca < V.length; Ca++)
                V[Ca].ia = 0 == Ca ? V[Fa] : V[Ca - 1],
                V[Ca].next = Ca == Fa ? V[0] : V[Ca + 1];
            this.A = this.C(V, void 0 === da ? 30 : da, void 0 === ia ? 30 : ia, na);
            this.intersection = !1
        }
        C(V, da, ia, na) {
            for (var Fa = [], Ca = 0; Ca < V.length; Ca++) {
                var Na = V[Ca];
                Na = this.direction(Na.ia, Na, na);
                Na[0] *= da;
                Na[1] *= ia;
                Fa.push(Na)
            }
            return Fa
        }
        B(V) {
            for (var da = 0, ia = 0; ia < V.length; ia++) {
                var na = V[ia];
                da += (na.x2 - na.x1) * (na.y2 + na.y1)
            }
            return da < 0
        }
        angle(V, da, ia) {
            var na = V.x1
                , Fa = V.y1
                , Ca = V.x2
                , Na = V.y2;
            V = da.x2;
            var Wa = da.y2;
            da = Ca - na;
            var Xa = Na - Fa;
            Ca = V - Ca;
            Na = Wa - Na;
            var ib = Math.pow(da, 2) + Math.pow(Xa, 2)
                , gb = Math.pow(Ca, 2) + Math.pow(Na, 2);
            na = Math.acos((ib + gb - (Math.pow(V - na, 2) + Math.pow(Wa - Fa, 2))) / (2 * Math.sqrt(ib) * Math.sqrt(gb)));
            Fa = da * Na - Ca * Xa;
            (Fa > 0 && ia || Fa < 0 && !ia) && (na = 2 * Math.PI - na);
            return na
        }
        direction(V, da, ia) {
            var na = this.angle(V, da) / 2
                , Fa = V.x1
                , Ca = V.y1;
            ia || (Fa = da.x2,
            Ca = da.y2);
            da = Fa - V.x2;
            V = Ca - V.y2;
            Ca = Math.sign(V);
            na = 0 == da ? na + Math.PI / 2 * Ca : da > 0 ? na + Ca * Math.atan(Math.abs(V) / Math.abs(da)) : na + Math.PI - Ca * Math.atan(Math.abs(V) / Math.abs(da));
            V = Math.cos(na);
            na = Math.sin(na);
            Ca = Math.sqrt(Math.pow(V, 2) + Math.pow(na, 2));
            return [V / Ca * -1, na / Ca * -1]
        }
        D() {
            var V = this.bF, da = [], ia, na = !1, Fa = !1;
            for (ia = 0; ia < V.length; ia++) {
                var Ca = V[ia];
                if (Fa)
                    Fa = !1;
                else {
                    var Na = Ca.x1 + this.A[ia][0];
                    var Wa = Ca.y1 + this.A[ia][1]
                }
                if (ia == V.length - 1) {
                    var Xa = da[0].x1;
                    var ib = da[0].y1
                } else
                    Xa = Ca.x2 + this.A[ia + 1][0],
                    ib = Ca.y2 + this.A[ia + 1][1];
                var gb = Ca.x1
                    , ob = Ca.y1
                    , tb = Na
                    , rb = Wa;
                var pb = Ca.x2;
                Ca = Ca.y2;
                var xb = Xa
                    , Qb = ib;
                pb = (db(gb, ob, tb, rb, pb, Ca) != db(gb, ob, tb, rb, xb, Qb) || db(pb, Ca, xb, Qb, gb, ob) != db(pb, Ca, xb, Qb, tb, rb)) && (tb = (ob - rb) / (gb - tb),
                rb = (Ca - Qb) / (pb - xb),
                gb = ob - tb * gb,
                pb = (Ca - rb * pb - gb) / (tb - rb),
                [pb, tb * pb + gb]);
                pb && (Fa = na = !0,
                Xa = Na = pb[0],
                ib = Wa = pb[1],
                da.length > 0) && (pb = da[da.length - 1],
                pb.x2 = Na,
                pb.y2 = Wa);
                Xa = new Hl(Na,Wa,Xa,ib);
                da.push(Xa)
            }
            V = new Ms(da);
            V.intersection = na;
            return V
        }
    }
    (function() {
        var V = new Float32Array(1)
            , da = new Int32Array(V.buffer);
        return function(ia) {
            V[0] = ia;
            ia = da[0];
            var na = ia >> 16 & 32768
                , Fa = ia >> 12 & 2047
                , Ca = ia >> 23 & 255;
            return Ca < 103 ? na : Ca > 142 ? 31744 | na | ((255 == Ca ? 0 : 1) && 8388607 & ia) : Ca < 113 ? (Fa |= 2048,
            na | (Fa >> 114 - Ca) + (Fa >> 113 - Ca & 1)) : (na | Ca - 112 << 10 | Fa >> 1) + (1 & Fa)
        }
    }
    )();
    var Cp = ["M", "L", "Q", "C", "Z"]
        , Gg = [2048, 1024]
        , Kh = [2048, 1024];
    globalThis.drawScene = function(V, da, ia, na, Fa) {
        ia = V.gl;
        var Ca = da.uniforms
            , Na = V.meshes[0].channels[0].target.outTextures;
        Na = Object.assign({}, V.builtInUniformValues, {
            uTextBuffer: .7,
            uTextGamma: 1.4142 / V.aka,
            u_texsize: Gg,
            u_auratexsize: Kh,
            u_drawing_system: 1,
            u_video_render: V.Xo ? 1 : 0,
            u_sdf_tex: Na[0],
            u_sdf_tex_px: Na[1],
            u_sdf_2_tex: Na[2]
        });
        var Wa = V.meshes[0].channels[1];
        Ca.u_aura_tex && Wa && (Na.u_aura_tex = Wa.target.outTextures[0]);
        Ca.u_aura_tex_px && Wa && (Na.u_aura_tex_px = Wa.target.outTextures[1]);
        Ca.t_overlay && V.Xo && window.N && (V.k5 || (V.k5 = window.N(V)),
        Na.t_overlay = V.k5);
        for (Wa = 0; Wa < V.Vf.cv.outTextures.length; Wa++) {
            var Xa = "t_layer" + Wa;
            Ca[Xa] && (Na[Xa] = V.Vf.cv.outTextures[Wa])
        }
        Ca = V.nb.w;
        Wa = V.nb.h;
        V.hB || (V.hB = Ic(ia, [0, 0, Ca, 0, 0, Wa, 0, Wa, Ca, 0, Ca, Wa], 2));
        Xa = V.hB.array;
        Xa[2] = Xa[8] = Xa[10] = Ca;
        Xa[5] = Xa[7] = Xa[11] = Wa;
        zd(ia, V.hB);
        V.t7 || (V.t7 = Ic(ia, [0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1], 2));
        ia.disable(ia.BLEND);
        Ca = {
            a_pos: V.hB,
            a_texcoord: V.t7
        };
        V.BM.g_ && (Na.u_aura_coords = V.BM.g_);
        V.cameraType = "o";
        Wd(V, da, Ca, Na, V.hB.count);
        Na.u_drawing_system = 2;
        ia.blendFuncSeparate(ia.SRC_ALPHA, ia.ONE_MINUS_SRC_ALPHA, ia.ONE, ia.ONE);
        ia.enable(ia.BLEND);
        Ca.a_pos = na;
        Ca.a_texcoord = Fa;
        Wd(V, da, Ca, Na, Ca.a_pos.count)
    }
    ;
    var QE = {
        i: 5124,
        ui: 5125,
        f: 5126
    }
        , Yh = {
        i: Int32Array,
        ui: Uint32Array,
        f: Float32Array
    }
        , rn = new Map
        , RE = {
        5126: ["f", 1],
        35664: ["f", 2],
        35665: ["f", 3],
        35666: ["f", 4],
        35674: ["mat", 2],
        35675: ["mat", 3],
        35676: ["mat", 4],
        5124: ["i", 1],
        35670: ["i", 1],
        35667: ["i", 2],
        35671: ["i", 2],
        35668: ["i", 3],
        35672: ["i", 3],
        35669: ["i", 4],
        35673: ["i", 4],
        5125: ["ui", 1],
        35678: ["t"],
        36198: ["t"],
        36298: ["t"],
        36306: ["t"],
        35682: ["t"],
        35679: ["t3"],
        36299: ["t3"],
        36307: ["t3"],
        35680: ["tc"],
        36300: ["tc"],
        36308: ["tc"],
        36293: ["tc"],
        36289: ["ta"],
        36303: ["ta"],
        36311: ["ta"],
        36292: ["ta"]
    }
        , UE = (1 / 256).toFixed(8)
        , Ex = (1 / 256).toFixed(8)
        , Nd = 64225;
    Nd += (256 - Nd % 256) % 256;
    var Lh = Jb("#define BC 3.141593\nuniform vec4 paramPack;\n#define BD paramPack.x\n#define BE paramPack.y\nuniform mat3 charParams[64];uniform mediump sampler2D lineDataTexU;layout(location=0)out vec4 Cd;layout(location=1)out vec4 Ce;float BN(vec2 D,vec2 BO,vec2 BP){vec2 BQ=BP-BO;vec2 BR=D-BO;float BS=clamp(dot(BR,BQ)/dot(BQ,BQ),0.,1.);vec2 Az=BR-BS*BQ;return dot(Az,Az);}float BT(vec2 BK,vec2 BR){vec2 BU=BK-BR;return dot(BU,BU);}void BV(out vec2 BO,vec2 BP,float Aq){float BW=.00001;if(BO.x-BP.x==0.)BO.x-=Aq;if(BO.y-BP.y==0.)BO.y-=Aq;float BX=BO.x-BP.x;if(abs(BX)<BW){BO.x+=Aq*sign(BX);}float BY=BO.y-BP.y;if(abs(BY)<BW){BO.y+=Aq*sign(BY);}}vec2 BZ(vec2 D,vec2 BO,vec2 BP){BV(D,BO,0.0001);BV(D,BP,0.001);BV(BO,BP,0.01);vec2 BQ=BP-BO;vec2 BR=D-BO;float BS=clamp(dot(BR,BQ)/dot(BQ,BQ),0.,1.);vec2 Az=BR-BQ*BS;return Az;}float Ba(float Bb,float Bc){float a=Bb+Bc;float Bd=floor(a*.25);float Be=floor(a-Bd*4.);float BJ=floor(Bd*CONST_INV_DATA_WIDTH);float Ao=floor(Bd-floor(BJ*CONST_DATA_TEX_WIDTH.));vec4 BK=texture(lineDataTexU,vec2(Ao*CONST_INV_DATA_WIDTH,(CONST_LENGTHS_ROWS_OFFSET.+BJ)*CONST_INV_DATA_HEIGHT));return BK[int(Be)];}float Bf(vec2 D,vec2 BK,vec2 BR){float Bg=BT(BK,BR);float AT=dot(D-BK,BR-BK)/Bg;if(AT<0.)return 0.;if(AT>1.)return 1.;vec2 Bh=BK+AT*(BR-BK);float Bi=sqrt(BT(BK,Bh));return Bi/sqrt(Bg);}vec4 BI(in float a){float BJ=floor(a*CONST_INV_DATA_WIDTH);float Ao=floor(a-floor(BJ*CONST_DATA_TEX_WIDTH.));vec4 BK=texture(lineDataTexU,vec2(Ao*CONST_INV_DATA_WIDTH,BJ*CONST_INV_DATA_HEIGHT));return BK;}vec2 BM(in float a){return BI(a).xy;}vec4 Bj(out float Cf,out float Cg,float Bl,float Bm,float Bb,vec2 D,float Bn){float Bo=Bn*Bn;float Bp=999999999.;float Bq=-1.;vec4 Ch=vec4(0.);float Bv=0.;bool Bw=false;float Bx=Bl;float Ci=0.;for(float By=0.;By<Bm;By++){Bx+=Bv;Bv=Ba(Bb,By);vec4 Bz=BI(Bx);for(float a=0.;a<Bv-1.;a++){vec4 CA=Bz;vec2 CB=CA.xy;Bz=BI(Bx+a+1.);vec2 CC=Bz.xy;if(((CB.y>D.y)!=(CC.y>D.y))&&(D.x<(CC.x-CB.x)*(D.y-CB.y)/(CC.y-CB.y)+CB.x))Bw=!Bw;float CD=BN(D,CB,CC);if(CD<Bp){Bp=CD;Ch=vec4(CB,CC);Bq=Bx+a;}}}vec2 CO=BZ(D,Ch.xy,Ch.zw);float BA=sqrt(Bp);if(abs(BA)<0.001)BA=0.001*sign(BA);if(BA==0.)BA=0.001;if(Bw)BA=-BA;CO/=BA;return vec4(BA,CO,Bq);}vec2 packFloat16ToLohi8(float AL){int AK=int(AL*65000.);int AI=(AK>>8)&0xFF;int AJ=AK&0xFF;return vec2(AI,AJ)/255.;}void mainImage(out vec4 CP,in vec2 z){vec2 D=z;float Bn=BD;mat3 CR=charParams[0];vec2 min=CR[1].xy;vec2 max=min+vec2(charParams[0][1].z,charParams[0][2].x);if(!(D.x>min.x&&D.y>min.y&&D.x<max.x&&D.y<max.y)){discard;}float CS=CR[2].y;float Bm=CR[0].y;float Bb=CR[0].z;vec2 CU=CR[1].xy;vec2 CV=(D-CU);float Cj=0.;float Ck=0.;vec4 CY=Bj(Cj,Ck,CS,Bm,Bb,CV,Bn);float BA=CY.x;BA/=pow(Bn,1.08);float CZ=CY.w;vec2 CO=CY.yz;BA+=BE;BA=1.-BA;Cd.r=BA;float Cl=atan(CO.y,CO.x)/BC*0.5+0.5;Cd.b=Cl;vec2 Ca=BI(CZ).zw;float Cb=Bf(CV,BM(CZ),BM(CZ+1.));float Cc=Ca.x+Cb*Ca.y;Ce.rg=packFloat16ToLohi8(Cc);Ce.ba=CO;}", {
        CONST_INV_DATA_WIDTH: UE,
        CONST_INV_DATA_HEIGHT: Ex,
        CONST_DATA_TEX_WIDTH: 256,
        CONST_LENGTHS_ROWS_OFFSET: Nd / 256
    })
        , Cx = (1 / 256).toFixed(8)
        , Ns = (1 / 256).toFixed(8)
        , Il = 64225;
    Il += (256 - Il % 256) % 256;
    var Os = Il / 256
        , Zh = "#version 300 es\nprecision highp float;precision highp int;in vec2 texCoord;in vec2 v_texcoord_sdf;in vec2 v_texcoord_aura;uniform sampler2D u_sdf_tex;uniform sampler2D u_sdf_tex_px;uniform sampler2D u_sdf_2_tex;uniform sampler2D u_aura_tex;uniform sampler2D u_aura_tex_px;uniform sampler2D t_overlay;uniform sampler2D t_layer0;uniform sampler2D t_layer1;uniform sampler2D t_layer2;uniform sampler2D t_layer3;uniform sampler2D t_layer4;uniform vec4 uBgColor;uniform vec4 uBaseColor;uniform vec4 uPrimaryColor;uniform vec4 uSecondaryColor;uniform float uTextBuffer;uniform float uTextGamma;\n#define u_bg_color uBgColor\n#define u_base_color uBaseColor\n#define u_primary_color uPrimaryColor\n#define u_secondary_color uSecondaryColor\n#define u_textbuffer uTextBuffer\n#define u_textgamma uTextGamma\nuniform mat4 u_aura_coords;uniform mat4 u_text_coords[40];uniform vec2 u_texsize;uniform vec2 u_auratexsize;uniform int u_drawing_system;uniform int u_video_render;vec4 sampleTexM4(sampler2D A,vec2 B,mat4 C,vec2 D){vec2 E=C[0].xy;vec2 F=C[1].xy;vec2 G=C[1].zw;vec2 H=C[3].xy;vec2 I=(D-E.xy)*G;vec4 J=C[2];vec4 K=texture(A,J.xy+I*J.zw);return K;}vec4 outline(float L,vec4 M,float N){float O=smoothstep(N-u_textgamma,N+u_textgamma,L);return vec4(M.rgb,O*M.a);}float sdfFont=0.;float sdfAura=0.;float edgeDist=0.;float outlineProgress=0.;float sideAngle=0.;float internalRecess=0.;float externalRecess=0.;float auraEdgeDist=0.;float auraOutlineProgress=0.;float textEdgeDist=0.;vec4 lastFrame=vec4(0.);vec4 lastLayer1=vec4(0.);vec4 lastLayer2=vec4(0.);vec4 lastLayer3=vec4(0.);vec4 lastLayer4=vec4(0.);"
        , TE = "vec4 getOverlay(vec2 D){vec2 P=vec2(420.,30.);vec2 Q=vec2(20.,0.);vec2 R=vec2(5.,-5.);vec2 S=P+Q;if(D.x<Q.x||D.y<Q.y||D.x>S.x||D.y>S.y)return vec4(0.);return vec4(1.,1.,1.,.2)+texture(t_overlay,(D.xy-Q-R)/P);}void main(void){\n#ifdef IS_SDF\nloadBuiltins(gl_FragCoord.xy);if(u_drawing_system==1){textEdgeDist=getTextSDF(gl_FragCoord.xy,0,0,40);}\n#endif\nvec4 M=vec4(0.,0.,0.,0.);\n#ifdef LAYOUT_OUT\nlayer1=vec4(0.,0.,0.,0.);layer2=vec4(0.,0.,0.,0.);layer3=vec4(0.,0.,0.,0.);layer4=vec4(0.,0.,0.,0.);\n#endif\nmainImage(M,gl_FragCoord.xy);if(u_drawing_system==1){mainOut=mix(u_bg_color,M,clamp(M.a,0.,1.));}else{mainOut=M;}if(u_video_render==1){vec4 T=getOverlay(gl_FragCoord.xy);mainOut.rgb=mix(mainOut.rgb,T.rgb,T.a);mainOut.a=min(1.,mainOut.a+T.a);}\n#ifdef IS_SDF\nmainOut.r+=sdfFont*0.00001;\n#endif\n}"
        , Ps = "float unpackLohi8To16float(vec2 AH){float AI=AH.x*255.;float AJ=AH.y*255.;int AK=int(AI)<<8|int(AJ);return float(AK)/65000.;}vec2 packFloat16ToLohi8(float AL){int AK=int(AL*65000.);int AI=(AK>>8)&0xFF;int AJ=AK&0xFF;return vec2(AI,AJ)/255.;}float fsSinp(float AM){return sin(AM)*.5+.5;}float AN(float AM){return cos(AM)*.5+.5;}const float AO=0.75;const float AP=1./AO;const float AQ=1./(AO-1.);float normalizeSDF(float AR){if(AR<AO){return 1.-AR*AP;}return(AR-AO)*AQ;}\n#define fsLerp(AM,AS,AT)AM+(AS-AM)*AT\nvec4 packVec2ToRGBA(vec2 AL){return vec4(packFloat16ToLohi8(AL.x),packFloat16ToLohi8(AL.y));}vec2 unpackRGBAToVec2(vec4 AL){return vec2(unpackLohi8To16float(AL.xy),unpackLohi8To16float(AL.zw));}float fsAnimate(float AU,float AV,float AW,float AX,float AY){float AT=clamp((AW-AX)/AY,0.,1.);return mix(AU,AV,AT);}void fsBlur(inout vec4 AZ,sampler2D Aa,vec4 Ab,vec2 z,float Ac){vec2 Ad=vec2(iFrame&1,(iFrame>>1)&1)-0.5;AZ=textureLod(Aa,(z+Ad)*iResolutionInv.xy,0.);AZ=mix(AZ,Ab,Ac);}\n#define brushSize 0.05\nvoid fsSmudge(out vec4 Ae,sampler2D Af,in vec2 z,vec2 Ag,vec2 Ah,bool Ai){vec2 Aj=z*iResolutionInv.xy;if(iFrame<2){Ae=packVec2ToRGBA(Aj);return;}float Ak=exp(-length(Ag-z)*brushSize);vec2 Al=z;if(Ai)Al-=Ak*(Ag-Ah).xy;vec2 uv=unpackRGBAToVec2(texture(Af,Al*iResolutionInv.xy));Ae=packVec2ToRGBA(mix(Aj,uv,0.95));}void fsVignette(out vec4 M,vec2 z){float Am=4.;vec2 uv=(z*iResolutionInv.xy*Am)-Am/2.;float An=1.-dot(uv*0.3,uv*0.2);M.rgb*=An;}\n#define M_PI 3.141593\n#define M_PI_INV 1./M_PI\n#define TAU M_PI*2.\nfloat fsWave(float Ao){return 1.-2.*abs(fract(Ao*M_PI_INV)-0.5);}vec4 fsWave(vec4 Ao){return sin(Ao);}vec4 fsReflection(out vec4 AZ,sampler2D Ap,vec4 Ab,vec2 z,vec2 Aq,vec2 Ar){AZ=Ab;vec2 As=z*iResolutionInv*vec2(1.,-1.)+vec2(0,1.)+Aq*iResolutionInv;float At=As.x*Ar.x+iTime;float Au=As.y*Ar.y+iTime;vec4 Av=vec4(Au);vec4 Aw=fsWave(Av+vec4(At,At,1.5707,1.5707))*0.0707;As.yx+=Aw.xy*Aw.zw;return texture(Ap,As);}vec3 rgb2hsv(vec3 Ax){vec4 Ay=vec4(0.,-1./3.,2./3.,-1.);vec4 D=mix(vec4(Ax.bg,Ay.wz),vec4(Ax.gb,Ay.xy),step(Ax.b,Ax.g));vec4 Az=mix(vec4(D.xyw,Ax.r),vec4(Ax.r,D.yzx),step(D.x,Ax.r));float BA=Az.x-min(Az.w,Az.y);return vec3(abs(Az.z+(Az.w-Az.y)/(6.*BA+1.0e-10)),BA/(Az.x+1.0e-10),Az.x);}vec3 hsv2rgb(vec3 Ax){vec4 Ay=vec4(1.,2./3.,1./3.,3.);vec3 D=abs(fract(Ax.xxx+Ay.xyz)*6.-Ay.www);return Ax.z*mix(Ay.xxx,clamp(D-Ay.xxx,0.,1.),Ax.y);}"
        , mj = "void main(void){vec4 M=vec4(0.,0.,0.,1.);mainImage(M,gl_FragCoord.xy);}"
        , lj = "undefined" !== typeof document ? document.body.style : {}
        , SE = `
${Ps}
float getTextSDF(vec2 D,int U,int V,int W){float X=0.;float Y=0.;int Z=0;for(int a=V;a<V+W;a++){vec2 b=u_text_coords[a][0].xy;vec2 c=u_text_coords[a][0].zw;if(!(D.x>b.x&&D.y>b.y&&D.x<c.x&&D.y<c.y))continue;vec4 d=sampleTexM4(u_sdf_tex,u_texsize,u_text_coords[a],D);vec4 e=sampleTexM4(u_sdf_tex_px,u_texsize,u_text_coords[a],D);float f=d.r;float g=e.b;if(Z!=9999999){float h=(g-0.5)*2.*M_PI;vec2 i=vec2(cos(h),sin(h));float j=(Y-0.5)*2.*M_PI;vec2 k=vec2(cos(j),sin(j));float l=dot(i,k);float m=abs(min(0.,l));float n=max(X,f);float o=min(X,f);X=n+(1.-n)*o*m*m;}else{X=f;}Y=g;Z=a;}return X;}float getTextAngle(vec2 D,int U,int V,int W){float p=0.;float q=0.;float Y=0.;int Z=0;for(int a=V;a<V+W;a++){vec4 r=u_text_coords[a][0];if(!(D.x>r.x&&D.y>r.y&&D.x<r.z&&D.y<r.w))continue;vec4 e=sampleTexM4(u_sdf_tex_px,u_texsize,u_text_coords[a],D);q+=1.;p+=e.b;}if(q==0.)return 0.;return p/q;}vec2 s(vec2 D,int U,int V,int t,float u,float v){vec2 w;for(int a=V;a<=t;a++){vec2 b=u_text_coords[a][0].xy;vec2 c=u_text_coords[a][0].zw;if(!(D.x>b.x&&D.y>b.y&&D.x<c.x&&D.y<c.y))continue;vec4 d=sampleTexM4(u_sdf_tex,u_texsize,u_text_coords[a],D);vec4 x=sampleTexM4(u_sdf_2_tex,u_texsize,u_text_coords[a],D);float y=d.r>u?x.r:0.;y=clamp(y+v,0.,1.);float n=max(w.x,y);float o=min(w.x,y);w.x=n+(1.-n)*o;y=d.r<u?x.g:0.;y=clamp(y+v,0.,1.);n=max(w.y,y);o=min(w.y,y);w.y=n+(1.-n)*o;}return w;}float getTextIntRecess(vec2 z,int U,int V,int t,float u,float v){return s(z,U,V,t,u,v).x;}float getTextExtRecess(vec2 z,int U,int V,int t,float u,float v){return s(z,U,V,t,u,v).y;}void loadBuiltins(vec2 D){vec2 uv=D.xy*iResolutionInv.xy;lastFrame=texture(t_layer0,uv);lastLayer1=texture(t_layer1,uv);lastLayer2=texture(t_layer2,uv);lastLayer3=texture(t_layer3,uv);lastLayer4=texture(t_layer4,uv);if(u_drawing_system==2){vec4 AA=texture(u_sdf_tex,v_texcoord_sdf);vec4 AB=texture(u_sdf_tex_px,v_texcoord_sdf);vec4 AC=texture(u_sdf_2_tex,v_texcoord_sdf);sdfFont=AA.r;edgeDist=-(sdfFont-u_textbuffer-u_textgamma-0.035);outlineProgress=unpackLohi8To16float(AB.ga);sideAngle=AB.b;internalRecess=AC.r;externalRecess=AC.g;}vec4 AD=texture(u_aura_tex,v_texcoord_aura);sdfAura=AD.r;vec2 AE=u_aura_coords[0].xy;vec2 AF=u_aura_coords[0].zw;if(D.x>AE.x&&D.y>AE.y&&D.x<AF.x&&D.y<AF.y){vec4 sdfAura=sampleTexM4(u_aura_tex,u_auratexsize,u_aura_coords,D);vec4 AG=sampleTexM4(u_aura_tex_px,u_auratexsize,u_aura_coords,D);auraEdgeDist=sdfAura.r;auraOutlineProgress=unpackLohi8To16float(AG.rg);}}
`;
    globalThis.drawCurrent = dh;
    var VE = Object.freeze({
        __proto__: null,
        Bga: Og,
        jBa: Hk,
        kBa: Dj,
        createFontskin: function(V, da, ia) {
            var na = da
                , Fa = ia;
            void 0 !== da && void 0 !== ia || (na = V.canvas.width,
            Fa = V.canvas.height);
            V = eh(V, V.canvas, na, Fa);
            V.nb.w = na;
            V.nb.h = Fa;
            return V
        },
        Iha: Oh,
        IBa: Wd,
        JBa: Ng,
        KBa: dh,
        xCa: Mg,
        getOutputTexture: function(V) {
            return V.ow && V.ow.outTextures[0]
        },
        WCa: Lg,
        pDa: of,
        uEa: Gc,
        loadPortableVersion: function(V, da) {
            return my(function*() {
                Sa(V);
                V.pixelRatio = window.devicePixelRatio;
                V.sr = !0;
                var {meshes: ia} = yield Gc(V, da);
                V.meshes = ia;
                V.Mpa = V.hostMode;
                V.bja = V.hostMode;
                of(V);
                V.hostMode ? V.Vo.resize(null) : pg(V, da.meshes[0].width, da.meshes[0].height, V.pixelRatio);
                (yield Hc(V)) || (V.hostMode ? gf(V, V.meshes) : Lf(V, performance.now()))
            })
        },
        vEa: Vc,
        makeCentrable: function(V) {
            var da = Oh(Math.min(V.clientWidth, 2e3), 400)
                , ia = da.gl;
            V.appendChild(ia.canvas);
            ia.canvas.style.zIndex = 10;
            ia.canvas.style.position = "absolute";
            ia.canvas.style.top = 0;
            return da
        },
        placeEmbedded: function(V, da, ia) {
            da = Oh(Math.min(V.clientWidth, da), ia);
            V.appendChild(da.gl.canvas);
            return da
        },
        processFrame: Lf,
        cGa: Ph,
        pGa: Sa,
        rHa: Hc,
        sHa: Kb,
        PHa: gf,
        Eva: Ge,
        BIa: Ej
    });
    globalThis.puregl = VE
}
)()