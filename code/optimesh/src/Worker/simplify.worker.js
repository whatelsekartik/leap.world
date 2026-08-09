EJ = () => {
    function d(fb, qb) {
        e();
        console.error(qb);
        self.postMessage({
            task: "simplificationError",
            reqId: fb,
            message: qb
        })
    }
    function e() {
        if (Ia) {
            for (var fb in Ia)
                delete Ia[fb];
            Ia = null
        }
    }
    function k(fb, qb, Nb, $b, ec, Ib, Fb, Lb) {
        Lb = void 0 === Lb ? 0 : Lb;
        if (Fb !== Ta)
            throw Error("Mixing shit!");
        for (var Sb = 0; Sb < Ib; Sb++)
            if (fb.Am[Sb] < 1) {
                let Db = Lb + 1;
                if (Db > 20) {
                    return d(Fb, "Waited for other processes to build indexes for over 5000iterations. Aborting"),
                    void 0
                }
                setTimeout(function() {
                    k(fb, qb, Nb, $b, ec, Ib, Fb, Db)
                }, 250);
                return
            }
        try {
            H(fb, Nb, $b)
        } catch (Db) {
            d(Fb, Db.message || Db);
            return
        }
        fb.Am[ec] = 2;
        l(fb, qb, Nb, $b, ec, Ib, Fb)
    }
    function l(fb, qb, Nb, $b, ec, Ib, Fb, Lb) {
        Lb = void 0 === Lb ? 0 : Lb;
        if (Fb !== Ta)
            throw Error("Mixing shit!");
        for (var Sb = 0; Sb < Ib; Sb++)
            if (fb.Am[Sb] < 2) {
                let Db = Lb + 1;
                if (Db > 20) {
                    return d(Fb, "Waited for other processes to compute costs for over 5000ms iterations. Aborting"),
                    void 0
                }
                setTimeout(function() {
                    l(fb, qb, Nb, $b, ec, Ib, Fb, Db)
                }, 250);
                return
            }
        try {
            ca(qb.percentage, fb, qb.preserveTexture, Nb, $b)
        } catch (Db) {
            return d(Fb, Db.message || Db)
        }
        Lb = void 0;
        void 0 === self.SharedArrayBuffer ? (Lb = Object.keys(fb).reduce( (Db, Xb) => {
            fb[Xb].buffer && Db.push(fb[Xb].buffer);
            return Db
        }
        , []),
        self.postMessage({
            task: "edgesCostsDone",
            reqId: Fb,
            DN: fb
        }, Lb)) : (e(),
        self.postMessage({
            task: "edgesCostsDone",
            reqId: Fb
        }))
    }
    function m(fb, qb) {
        for (var Nb = 1, $b = fb[0]; Nb <= $b; Nb++)
            if (fb[Nb] === qb)
                return;
        fb[$b + 1] = qb;
        fb[0]++
    }
    function n(fb, qb, Nb) {
        var $b = fb[0];
        fb[$b + 1] = qb;
        fb[$b + 2] = Nb;
        fb[0] += 2
    }
    function q(fb, qb, Nb, $b, ec) {
        fb = qb[3 * fb + $b];
        ec.set(Nb[3 * fb], Nb[3 * fb + 1], Nb[3 * fb + 2])
    }
    function E(fb, qb, Nb, $b, ec) {
        qb += 1;
        var Ib = fb * wa + qb;
        if (qb <= wa - 1)
            return Nb[Ib];
        fb = ec[fb];
        Nb = fb * xa - (wa - 1);
        if (Nb + qb < fb * xa)
            throw Error("this should never happen");
        return $b[Nb + qb]
    }
    function F(fb, qb, Nb) {
        for (var $b = Nb.facesView, ec = Nb.vertexNeighboursView, Ib = Nb.specialCases, Fb = Nb.sk, Lb = Nb.vertexFacesView[fb * wa], Sb = 0; Sb < Lb; Sb++) {
            let Db = Q(fb, Sb, Nb);
            if (O(Db, qb, $b))
                return
        }
        ka(fb, qb, ec, Ib, Fb);
        ka(qb, fb, ec, Ib, Fb)
    }
    function H(fb, qb, Nb) {
        for (; qb < Nb; qb++)
            M(qb, fb)
    }
    function M(fb, qb) {
        var Nb = qb.vertexNeighboursView[fb * wa];
        if (0 === Nb)
            qb.ej[fb] = -1,
            S(fb, qb);
        else {
            qb.costStore[fb] = 1e5;
            qb.ej[fb] = -1;
            for (var $b = 0; $b < Nb; $b++) {
                let ff = E(fb, $b, qb.vertexNeighboursView, qb.specialCases, qb.sk);
                a: {
                    var ec = fb
                      , Ib = ff
                      , Fb = qb
                      , Lb = void 0;
                    Lb = void 0 === Lb ? 0 : Lb;
                    try {
                        b: {
                            var Sb = void 0
                              , Db = void 0;
                            $a.set(Fb.verticesView[3 * Ib], Fb.verticesView[3 * Ib + 1], Fb.verticesView[3 * Ib + 2]);
                            kb.set(Fb.verticesView[3 * ec], Fb.verticesView[3 * ec + 1], Fb.verticesView[3 * ec + 2]);
                            var Xb = $a.distanceToSquared(kb);
                            if (Math.sqrt(Xb) * Fb.Koa > 2) {
                                console.B("Absolute limit of edge cost reached");
                                var Ob = 1e4;
                                break b
                            }
                            var Ub = 0;
                            Ma[0] = -1;
                            Ma[1] = -1;
                            var ac = Fb.vertexFacesView[ec * wa];
                            for (Db = 0; Db < ac; Db++) {
                                var Fc = Q(ec, Db, Fb);
                                if (O(Fc, Ib, Fb.facesView))
                                    if (-1 === Ma[0]) {
                                        var Ic = Fc
                                          , zd = Db
                                          , Uc = Fb;
                                        let fe, yd, Ld;
                                        var Ad = 0;
                                        W(Uc.skinIndex, Ic, zd, bb);
                                        W(Uc.skinWeight, Ic, zd, cb);
                                        for (Ic = 0; Ic < 4; Ic++)
                                            fe = bb[Ic],
                                            yd = cb[Ic],
                                            Ld = Uc.Uk[fe] || 1,
                                            Ad += Ld * yd;
                                        var Jb = Ad || 1;
                                        Ma[0] = Fc
                                    } else
                                        Ma[1] = Fc
                            }
                            for (Db = 0; Db < ac; Db++) {
                                Uc = 1;
                                var ud = Q(ec, Db, Fb);
                                for (Ad = 0; Ad < Ma.length; Ad++) {
                                    var Kd = Ma[Ad];
                                    if (-1 !== Kd) {
                                        ta.set(Fb.faceNormalView[3 * Kd], Fb.faceNormalView[3 * Kd + 1], Fb.faceNormalView[3 * Kd + 2]);
                                        La.set(Fb.faceNormalView[3 * ud], Fb.faceNormalView[3 * ud + 1], Fb.faceNormalView[3 * ud + 2]);
                                        var Fd = La.dot(ta);
                                        Uc = Math.min(Uc, .5 * (1.001 - Fd))
                                    }
                                }
                                Ub = Math.max(Ub, Uc)
                            }
                            if (Ub > 1) {
                                Ob = 1e3;
                                break b
                            }
                            -1 !== Ma[0] && -1 !== Ma[1] || (Ub += 10);
                            Ea[0] = 0;
                            Ga = Fb.vertexFacesView[Ib * wa];
                            for (Db = Ga - 1; Db >= 0; Db--) {
                                var ue = Q(Ib, Db, Fb);
                                Oa = ba(ue, Ib, Fb.facesView);
                                if (O(ue, ec, Fb.facesView)) {
                                    var Jd = Fb.facesUVsView;
                                    Uc = Ab;
                                    Ad = 3 * ue * 2 + 2 * Oa;
                                    Uc.x = Jd[Ad];
                                    Uc.y = Jd[Ad + 1];
                                    n(Ea, Ab.x, Ab.y)
                                }
                            }
                            let qe = R(Ea);
                            Ea[0] = 0;
                            for (Db = Fb.vertexFacesView[ec * wa] - 1; Db >= 0; Db--) {
                                let fe = Q(ec, Db, Fb);
                                Oa = ba(fe, ec, Fb.facesView);
                                void 0 === fe && (fe = Q(ec, Db, Fb));
                                if (O(fe, Ib, Fb.facesView)) {
                                    var $d = Fb.facesUVsView;
                                    Uc = Ab;
                                    Ad = 3 * fe * 2 + 2 * Oa;
                                    Uc.x = $d[Ad];
                                    Uc.y = $d[Ad + 1];
                                    n(Ea, Ab.x, Ab.y)
                                }
                            }
                            Sb = qe += R(Ea);
                            Ob = Sb > 3 ? 1234 : (Xb * Ub * Ub + Sb * Sb) * Jb
                        }
                        break a
                    } catch (qe) {
                        if (Lb < 10)
                            throw qe;
                        console.log("PICK UP FROM HERE , WTF IS HAPPENING");
                        throw qe
                    }
                    Ob = void 0
                }
                -1 === qb.ej[fb] && (qb.ej[fb] = ff,
                qb.costStore[fb] = Ob,
                qb.costMinView[fb] = Ob,
                qb.costTotalView[fb] = 0,
                qb.costCountView[fb] = 0);
                qb.costCountView[fb]++;
                qb.costTotalView[fb] += Ob;
                Ob < qb.costMinView[fb] && (qb.ej[fb] = ff,
                qb.costMinView[fb] = Ob)
            }
            qb.costStore[fb] = qb.costTotalView[fb] / qb.costCountView[fb]
        }
    }
    function O(fb, qb, Nb) {
        return Nb[3 * fb] === qb || Nb[3 * fb + 1] === qb || Nb[3 * fb + 2] === qb
    }
    function Q(fb, qb, Nb) {
        return E(fb, qb, Nb.vertexFacesView, Nb.specialFaceCases, Nb.tk)
    }
    function R(fb) {
        for (var qb = 0, Nb = 1; Nb < fb[0]; Nb += 2)
            Nb > 0 && (Ya[0] !== fb[Nb] || Ya[1] !== fb[Nb + 1]) && (qb += 1),
            Ya[0] = fb[Nb],
            Ya[1] = fb[Nb + 1];
        return qb
    }
    function S(fb, qb) {
        for (var Nb = qb.vertexNeighboursView, $b = qb.specialCases, ec = qb.sk, Ib = Nb[fb * wa], Fb = 0; Fb < Ib; Fb++) {
            let Lb = E(fb, Fb, Nb, $b, ec);
            ka(Lb, fb, Nb, $b, ec)
        }
        qb.costStore[fb] = 99999
    }
    function W(fb, qb, Nb, $b) {
        qb = 3 * qb * 4 + 4 * Nb;
        $b[0] = fb[qb];
        $b[1] = fb[qb + 1];
        $b[2] = fb[qb + 2];
        $b[3] = fb[qb + 3]
    }
    function ba(fb, qb, Nb) {
        if (qb === Nb[3 * fb])
            return 0;
        if (qb === Nb[3 * fb + 1])
            return 1;
        if (qb === Nb[3 * fb + 2])
            return 2;
        throw Error("Vertex not found " + qb + " faceid: " + fb + " worker index " + Ba + " / " + Ja)
    }
    function ca(fb, qb, Nb, $b, ec) {
        fb = Math.round((ec - $b) * fb);
        var Ib = 0;
        for (Hb[0] = 0; fb--; ) {
            var Fb = Sb;
            var Lb = $b;
            var Sb = ec;
            var Db = Hb
              , Xb = qb
              , Ob = !1;
            if (Lb >= Sb - 1)
                Sb = !1;
            else {
                for (; Lb < Sb; Lb++) {
                    var Ub;
                    if (Ub = 0 === Xb.Sc[Lb] && Xb.costStore[Lb] < Xb.maximumCost) {
                        b: {
                            Ub = 1;
                            for (var ac = Db[0]; Ub <= ac; Ub++)
                                if (Db[Ub] === Lb) {
                                    Ub = !0;
                                    break b
                                }
                            Ub = !1
                        }
                        Ub = !Ub
                    }
                    Ub && (!1 === Ob || -1 !== Xb.ej[Lb] && 0 === Xb.Sc[Xb.ej[Lb]] && Xb.costStore[Lb] < Xb.costStore[Ob]) && (Ob = Lb)
                }
                Sb = Ob
            }
            if (Fb === Sb) {
                console.warn(`No new vertex with least cost found! ${Fb} ` + Sb);
                break
            }
            if (!1 === Sb) {
                console.log("skipVertices all the way or cost only > ", qb.maximumCost);
                break
            }
            if (0 !== qb.Sc[Sb] && 2 !== qb.Sc[Sb]) {
                console.B("skip next vertex");
                fb++;
                m(Hb, Sb);
                continue
            }
            Xb = qb.ej[Sb];
            if (0 !== qb.Sc[Xb] && 2 !== qb.Sc[Xb])
                console.B("skip next neighbour"),
                fb++,
                m(Hb, Sb);
            else {
                try {
                    a: {
                        Fb = void 0;
                        Db = Sb;
                        Lb = Nb;
                        Ob = qb;
                        if (0 !== Ob.Sc[Db])
                            throw "Vertex uId availability status changed unexpectedly";
                        Ob.Sc[Db] = 1;
                        if (null !== Xb) {
                            if (0 !== Ob.Sc[Xb])
                                throw "Vertex vId availability status changed unexpectedly";
                            Ob.Sc[Xb] = 1
                        }
                        if (null === Xb) {
                            S(Db, Ob);
                            Ob.Sc[Db] = 3;
                            break a
                        }
                        let qe = Ob.vertexNeighboursView[Db * wa];
                        for (Fb = Zb[0] = 0; Fb < qe; Fb++)
                            if (Rb = E(Db, Fb, Ob.vertexNeighboursView, Ob.specialCases, Ob.sk),
                            Xb !== Rb) {
                                if (1 === Ob.Sc[Rb])
                                    throw "Neightbour is currently being worked on";
                                2 === Ob.Sc[Rb] && console.log("Works happening near this vertex, thats allowed");
                                if (3 === Ob.Sc[Rb])
                                    throw "Neightbour has been removed and should not be in neighbours";
                                Ob.Sc[Rb] = 2;
                                m(Zb, Rb)
                            }
                        let fe = Ob.vertexFacesView[Db * wa];
                        for (Fb = fe - 1; Fb >= 0; Fb--) {
                            let yd = Q(Db, Fb, Ob);
                            if (O(yd, Xb, Ob.facesView)) {
                                ba(yd, Db, Ob.facesView);
                                let Ld = ba(yd, Xb, Ob.facesView);
                                if (Lb) {
                                    var Fc = Ob.facesUVsView;
                                    Ub = Pb;
                                    ac = 3 * yd * 2 + 2 * Ld;
                                    Ub[0] = Fc[ac];
                                    Ub[1] = Fc[ac + 1]
                                }
                                var Ic = Ob.faceNormalsView;
                                Ub = db;
                                ac = 3 * yd * 3 + 3 * Ld;
                                Ub.x = Ic[ac];
                                Ub.y = Ic[ac + 1];
                                Ub.z = Ic[ac + 2];
                                W(Ob.skinIndex, yd, Ld, lb);
                                W(Ob.skinWeight, yd, Ld, Mb);
                                Ub = yd;
                                ac = Ob;
                                let ge = ac.facesView[3 * Ub]
                                  , Ze = ac.facesView[3 * Ub + 1]
                                  , Vd = ac.facesView[3 * Ub + 2];
                                ac.facesView[3 * Ub] = -1;
                                ac.facesView[3 * Ub + 1] = -1;
                                ac.facesView[3 * Ub + 2] = -1;
                                ka(ge, Ub, ac.vertexFacesView, ac.specialFaceCases, ac.tk);
                                ka(Ze, Ub, ac.vertexFacesView, ac.specialFaceCases, ac.tk);
                                ka(Vd, Ub, ac.vertexFacesView, ac.specialFaceCases, ac.tk);
                                F(ge, Ze, ac);
                                F(Ze, ge, ac);
                                F(ge, Vd, ac);
                                F(Vd, ge, ac);
                                F(Ze, Vd, ac);
                                F(Vd, Ze, ac)
                            }
                        }
                        fe = Ob.vertexFacesView[Db * wa];
                        if (Lb && fe)
                            for (Fb = fe - 1; Fb >= 0; Fb--) {
                                var zd = Q(Db, Fb, Ob);
                                let yd = ba(zd, Db, Ob.facesView);
                                Ob.facesUVsView[3 * zd * 2 + 2 * yd] = Pb[0];
                                Ob.facesUVsView[3 * zd * 2 + 2 * yd + 1] = Pb[1];
                                Ob.faceNormalsView[3 * zd * 3 + 3 * yd] = db.x;
                                Ob.faceNormalsView[3 * zd * 3 + 3 * yd + 1] = db.y;
                                Ob.faceNormalsView[3 * zd * 3 + 3 * yd + 2] = db.z;
                                for (Lb = 0; Lb < 4; Lb++)
                                    Ob.skinIndex[3 * zd * 4 + 4 * yd + Lb] = lb[Lb],
                                    Ob.skinWeight[3 * zd * 4 + 4 * yd + Lb] = Mb[Lb]
                            }
                        for (Fb = fe - 1; Fb >= 0; Fb--) {
                            let yd = void 0
                              , Ld = void 0;
                            var Uc = Q(Db, Fb, Ob);
                            Ub = Db;
                            ac = Xb;
                            var Ad = Ob.facesView
                              , Jb = Ob.vertexFacesView
                              , ud = Ob.vertexNeighboursView
                              , Kd = Ob.specialCases
                              , Fd = Ob.sk
                              , ue = Ob.specialFaceCases
                              , Jd = Ob.tk;
                            Lb = Ob;
                            if (-1 === Uc || -1 === Ub || -1 === ac)
                                throw Error("something is -1!!!!");
                            if (Ad[3 * Uc + ba(Uc, Ub, Ad)] !== Ub)
                                throw Error("Replacing vertex in wrong place! ", Ub, Ad[3 * Uc + ba(Uc, Ub, Ad)], ac);
                            let ge = 3 * Uc + ba(Uc, Ub, Ad);
                            Lb.costStore[Ub] = 99999;
                            ka(Ub, Uc, Jb, ue, Jd);
                            Z(ac, Uc, Jb, ue, Jd);
                            let Ze = Ad[3 * Uc]
                              , Vd = Ad[3 * Uc + 1]
                              , $e = Ad[3 * Uc + 2];
                            if (Ub === Ze)
                                Ld = Vd;
                            else if (Ub === Vd)
                                Ld = Ze;
                            else {
                                if (Ub !== $e)
                                    throw Error("WTF");
                                Ld = Vd
                            }
                            yd = $e;
                            Ad[ge] = ac;
                            F(Ub, Ld, Lb);
                            F(Ld, Ub, Lb);
                            F(Ub, yd, Lb);
                            F(yd, Ub, Lb);
                            F(Ub, ac, Lb);
                            F(ac, Ub, Lb);
                            Z(Ld, ac, ud, Kd, Fd);
                            Z(ac, Ld, ud, Kd, Fd);
                            Z(yd, ac, ud, Kd, Fd);
                            Z(ac, yd, ud, Kd, Fd);
                            Ub = Uc;
                            ac = Ad;
                            var $d = Lb.verticesView;
                            q(Ub, ac, $d, 1, sb);
                            q(Ub, ac, $d, 2, ub);
                            eb.subVectors(ub, sb);
                            q(Ub, ac, $d, 0, ub);
                            mb.subVectors(ub, sb);
                            eb.cross(mb);
                            eb.normalize()
                        }
                        S(Db, Ob);
                        Fb = 1;
                        for (var ff = Zb[0]; Fb <= ff; Fb++)
                            M(Zb[Fb], Ob),
                            2 === Ob.Sc[Zb[Fb]] ? Ob.Sc[Zb[Fb]] = 0 : console.B("other status!");
                        Ob.Sc[Db] = 3;
                        Ob.Sc[Xb] = 0
                    }
                } catch (qe) {
                    console.warn("not collapsed", qe.message || qe),
                    qb.Sc[Sb] = 3
                }
                Ib++
            }
        }
    }
    function fa(fb, qb) {
        this.x = fb || 0;
        this.y = qb || 0
    }
    function la(fb, qb, Nb) {
        this.x = fb || 0;
        this.y = qb || 0;
        this.z = Nb || 0
    }
    function Z(fb, qb, Nb, $b, ec) {
        var Ib = fb * wa
          , Fb = Nb[Ib];
        if (0 === Fb)
            Fb++,
            Nb[Ib] = Fb,
            Nb[Ib + Fb] = qb;
        else {
            for (var Lb = 0; Lb < Fb && Lb < wa - 1; Lb++)
                if (Nb[Ib + Lb + 1] === qb)
                    return;
            Lb = !1;
            Fb >= wa - 1 && (Lb = !0);
            var Sb;
            if (!(Sb = !Lb)) {
                var Db = Fb === wa - 1;
                Db = void 0 !== Db && Db;
                Sb = qa(ec, fb);
                if (-1 === Sb || Db) {
                    b: {
                        for (Sb = 0; Sb < va; Sb++)
                            if (-1 === $b[Sb * xa])
                                break b;
                        throw Error("Ran out of space for oversized elements")
                    }
                    ec[fb] = Sb;
                    $b[Sb * xa] = 1;
                    $b[Sb * xa + 1] = qb;
                    Sb = !0
                } else if (-1 !== ya($b, ec, fb, qb))
                    Sb = !1;
                else {
                    fb = $b[Sb * xa];
                    if (-1 === fb)
                        throw Error("it should never be -1 here");
                    fb > 100 && console.log("high length", fb);
                    if (fb >= xa - 1)
                        throw console.log("END IS HERE!"),
                        Error("Ran out of oversized container capacity");
                    fb++;
                    $b[Sb * xa] = fb;
                    $b[Sb * xa + fb] = qb;
                    Sb = !0
                }
            }
            Sb && (Fb++,
            Nb[Ib] = Fb,
            Lb || (Nb[Ib + Fb] = qb))
        }
    }
    function ka(fb, qb, Nb, $b, ec) {
        var Ib = fb * wa
          , Fb = Nb[Ib]
          , Lb = !1;
        if (0 !== Fb) {
            Fb > wa - 1 && (Lb = !0);
            var Sb = !1;
            if (Lb && -1 !== ya($b, ec, fb, qb)) {
                Sb = qa(ec, fb) * xa;
                var Db = $b[Sb]
                  , Xb = ya($b, ec, fb, qb);
                if (-1 === Xb)
                    throw Error("Element is not present in oversized container");
                var Ob = Sb + Db;
                for (Xb = Sb + Xb; Xb < Ob; Xb++)
                    $b[Xb] = $b[Xb + 1];
                $b[Ob] = -1;
                Db--;
                $b[Sb] = Db;
                0 === Db && ja($b, ec, fb);
                Sb = !0
            }
            if (!Sb)
                for (Db = 0; Db < Fb && Db < wa - 1; Db++)
                    if (Sb || Nb[Ib + Db + 1] !== qb || (Sb = !0),
                    Sb)
                        if (Db <= wa - 3)
                            Nb[Ib + Db + 1] = Nb[Ib + Db + 2];
                        else if (Lb) {
                            {
                                Ob = $b;
                                Xb = ec;
                                var Ub = fb;
                                let ac = qa(Xb, Ub) * xa
                                  , Fc = Ob[ac]
                                  , Ic = Ob[ac + Fc];
                                Ob = 0 !== Fc && (Ob[ac + Fc] = -1,
                                Fc--,
                                Ob[ac] = Fc,
                                0 === Fc && ja(Ob, Xb, Ub),
                                Ic)
                            }
                            !1 !== Ob && (Nb[Ib + Db + 1] = Ob)
                        } else
                            Db + 1 !== wa - 1 && console.error("this looks like an error. Too many field but no oversize?");
            Sb && Fb > 0 && (Nb[Ib] = Fb - 1)
        }
    }
    function qa(fb, qb) {
        if (void 0 === fb[qb])
            throw Error("Oversize container index is too small " + qb);
        return fb[qb]
    }
    function ya(fb, qb, Nb, $b) {
        qb = qa(qb, Nb) * xa;
        Nb = fb[qb];
        for (var ec = 0; ec <= Nb; ec++)
            if (fb[qb + ec] === $b)
                return ec;
        return -1
    }
    function ja(fb, qb, Nb) {
        var $b = qb[Nb] * xa
          , ec = fb[$b];
        ec > 0 && console.warn("removing non empty oversized container", ec);
        fb[$b] = -1;
        qb[Nb] = -1
    }
    var wa = 0
      , xa = 0
      , va = 0
      , Ba = 0
      , Ja = 0
      , Ta = -1
      , Ia = null;
    console.B = fb => {
        console.A[fb] || (console.A[fb] = 0);
        console.A[fb]++;
        console.A[fb] < 10 ? console.log(fb) : 100 === console.A[fb] ? console.log(fb, "x100") : 1e3 === console.A[fb] ? console.log(fb, "x1000") : 1e4 === console.A[fb] ? console.log(fb, "x10000") : 1e5 === console.A[fb] ? console.log(fb, "x100000") : 1e6 === console.A[fb] && console.log(fb, "x1000000")
    }
    ;
    self.onmessage = function(fb) {
        var qb = fb.data.task;
        qb && self[qb] ? self[qb](fb.data) : "init" !== qb && console.warn("functionName: ", qb, "not supported or not exported")
    }
    ;
    self.load = function(fb) {
        e();
        console.A = {};
        var qb = {
            costStore: fb.costStore,
            Uk: fb.Uk,
            verticesView: fb.verticesView,
            facesView: fb.facesView,
            facesUVsView: fb.facesUVsView,
            skinWeight: fb.skinWeight,
            skinIndex: fb.skinIndex,
            faceNormalsView: fb.faceNormalsView,
            faceNormalView: fb.faceNormalView,
            ej: fb.ej,
            faceMaterialIndexView: fb.faceMaterialIndexView,
            vertexFacesView: fb.vertexFacesView,
            vertexNeighboursView: fb.vertexNeighboursView,
            Sc: fb.Sc,
            Am: fb.Am,
            costCountView: fb.costCountView,
            costTotalView: fb.costTotalView,
            costMinView: fb.costMinView,
            id: fb.id,
            specialCases: fb.specialCases,
            sk: fb.sk,
            specialFaceCases: fb.specialFaceCases,
            tk: fb.tk,
            Koa: 1 / fb.Joa * 10,
            maximumCost: fb.maximumCost || 10
        };
        qb.Oga = new Uint32Array(150);
        Ia = qb;
        var Nb = fb.workerIndex
          , $b = fb.totalWorkers;
        wa = fb.FIELDS_NO;
        xa = fb.I$;
        va = fb.laa;
        Ba = Nb;
        Ja = $b;
        Ta = fb.reqId;
        var ec = Math.floor(qb.verticesView.length / 3 / $b)
          , Ib = ec % 3;
        ec -= Ib;
        var Fb = ec * Nb;
        ec = Fb + ec;
        Nb === $b - 1 && (ec += Ib * Nb);
        if (Fb % 3 !== 0)
            throw Error("starting range not divisible by 3");
        var Lb = Math.floor(qb.facesView.length / $b);
        Ib = Lb % 3;
        Lb -= Ib;
        var Sb = Lb * Nb
          , Db = Sb + Lb;
        Nb === $b - 1 && (Db += Ib * Nb);
        if (Sb % 3 !== 0)
            throw Error("starting range not divisible by 3");
        console.log("Build start and range", Sb, Lb);
        Ib = qb.facesView;
        Lb = qb.vertexNeighboursView;
        for (var Xb = qb.vertexFacesView, Ob = qb.specialCases, Ub = qb.sk, ac = qb.specialFaceCases, Fc = qb.tk; Sb < Db; Sb += 3) {
            let Ic = Sb / 3;
            Z(Ib[Sb], Ib[Sb + 1], Lb, Ob, Ub);
            Z(Ib[Sb], Ib[Sb + 2], Lb, Ob, Ub);
            Z(Ib[Sb + 1], Ib[Sb], Lb, Ob, Ub);
            Z(Ib[Sb + 1], Ib[Sb + 2], Lb, Ob, Ub);
            Z(Ib[Sb + 2], Ib[Sb], Lb, Ob, Ub);
            Z(Ib[Sb + 2], Ib[Sb + 1], Lb, Ob, Ub);
            Z(Ib[Sb], Ic, Xb, ac, Fc);
            Z(Ib[Sb + 1], Ic, Xb, ac, Fc);
            Z(Ib[Sb + 2], Ic, Xb, ac, Fc)
        }
        qb.Am[Nb] = 1;
        k(qb, fb, Fb, ec, Nb, $b, fb.reqId)
    }
    ;
    var eb = new la
      , mb = new la
      , sb = new la
      , ub = new la
      , Ab = new fa
      , $a = new la
      , kb = new la
      , Ma = new Int32Array(2)
      , La = new la
      , ta = new la
      , Ea = new Float32Array(500)
      , Ya = new Float32Array(2)
      , Ga = 0
      , Oa = -1
      , bb = new Uint32Array(4)
      , cb = new Float32Array(4)
      , db = new la
      , lb = new Uint32Array(4)
      , Mb = new Float32Array(4)
      , Pb = new Float32Array(2)
      , Zb = new Uint32Array(500)
      , Hb = new Uint32Array(1e3)
      , Rb = 0;
    fa.prototype.copy = function(fb) {
        this.x = fb.x;
        this.y = fb.y;
        return this
    }
    ;
    fa.prototype.fromArray = function(fb, qb) {
        void 0 === qb && (qb = 0);
        this.x = fb[qb];
        this.y = fb[qb + 1];
        return this
    }
    ;
    la.prototype.set = function(fb, qb, Nb) {
        this.x = fb;
        this.y = qb;
        this.z = Nb;
        return this
    }
    ;
    la.prototype.isVector3 = !0;
    la.prototype.subVectors = function(fb, qb) {
        this.x = fb.x - qb.x;
        this.y = fb.y - qb.y;
        this.z = fb.z - qb.z;
        return this
    }
    ;
    la.prototype.cross = function(fb, qb) {
        return void 0 !== qb ? (console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),
        this.crossVectors(fb, qb)) : this.crossVectors(this, fb)
    }
    ;
    la.prototype.crossVectors = function(fb, qb) {
        var Nb = fb.x
          , $b = fb.y;
        fb = fb.z;
        var ec = qb.x
          , Ib = qb.y;
        qb = qb.z;
        this.x = $b * qb - fb * Ib;
        this.y = fb * ec - Nb * qb;
        this.z = Nb * Ib - $b * ec;
        return this
    }
    ;
    la.prototype.lerp = function(fb, qb) {
        this.x += (fb.x - this.x) * qb;
        this.y += (fb.y - this.y) * qb;
        this.z += (fb.z - this.z) * qb;
        return this
    }
    ;
    la.prototype.multiplyScalar = function(fb) {
        this.x *= fb;
        this.y *= fb;
        this.z *= fb;
        return this
    }
    ;
    la.prototype.divideScalar = function(fb) {
        return this.multiplyScalar(1 / fb)
    }
    ;
    la.prototype.length = function() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z)
    }
    ;
    la.prototype.normalize = function() {
        return this.divideScalar(this.length() || 1)
    }
    ;
    la.prototype.copy = function(fb) {
        this.x = fb.x;
        this.y = fb.y;
        this.z = fb.z;
        return this
    }
    ;
    la.prototype.distanceToSquared = function(fb) {
        var qb = this.x - fb.x
          , Nb = this.y - fb.y;
        fb = this.z - fb.z;
        return qb * qb + Nb * Nb + fb * fb
    }
    ;
    la.prototype.dot = function(fb) {
        return this.x * fb.x + this.y * fb.y + this.z * fb.z
    }
    ;
    la.prototype.clone = function() {
        return new this.constructor(this.x,this.y,this.z)
    }
    ;
    la.prototype.sub = function(fb, qb) {
        if (void 0 !== qb)
            return console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),
            this.subVectors(fb, qb);
        this.x -= fb.x;
        this.y -= fb.y;
        this.z -= fb.z;
        return this
    }
    ;
    la.prototype.add = function(fb, qb) {
        if (void 0 !== qb)
            return console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),
            this.addVectors(fb, qb);
        this.x += fb.x;
        this.y += fb.y;
        this.z += fb.z;
        return this
    }
    ;
    la.prototype.fromArray = function(fb, qb) {
        void 0 === qb && (qb = 0);
        this.x = fb[qb];
        this.y = fb[qb + 1];
        this.z = fb[qb + 2];
        return this
    }
}