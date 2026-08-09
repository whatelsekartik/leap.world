PR();
ys = function(d, e) {
    function k() {
        return Math.pow(.95, Z.TB)
    }
    function l(Ga) {
        Z.object.hn ? Ja /= Ga : Z.object.ug ? (Z.object.zoom = Math.max(Z.minZoom, Math.min(Z.maxZoom, Z.object.zoom * Ga)),
        Z.object.Kc(),
        Ia = !0) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),
        Z.jc = !1)
    }
    function m(Ga) {
        Z.object.hn ? Ja *= Ga : Z.object.ug ? (Z.object.zoom = Math.max(Z.minZoom, Math.min(Z.maxZoom, Z.object.zoom / Ga)),
        Z.object.Kc(),
        Ia = !0) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),
        Z.jc = !1)
    }
    function n(Ga) {
        1 == Ga.touches.length ? eb.set(Ga.touches[0].pageX, Ga.touches[0].pageY) : eb.set(.5 * (Ga.touches[0].pageX + Ga.touches[1].pageX), .5 * (Ga.touches[0].pageY + Ga.touches[1].pageY))
    }
    function q(Ga) {
        1 == Ga.touches.length ? ub.set(Ga.touches[0].pageX, Ga.touches[0].pageY) : ub.set(.5 * (Ga.touches[0].pageX + Ga.touches[1].pageX), .5 * (Ga.touches[0].pageY + Ga.touches[1].pageY))
    }
    function E(Ga) {
        var Oa = Ga.touches[0].pageX - Ga.touches[1].pageX;
        Ga = Ga.touches[0].pageY - Ga.touches[1].pageY;
        kb.set(0, Math.sqrt(Oa * Oa + Ga * Ga))
    }
    function F(Ga) {
        1 == Ga.touches.length ? mb.set(Ga.touches[0].pageX, Ga.touches[0].pageY) : mb.set(.5 * (Ga.touches[0].pageX + Ga.touches[1].pageX), .5 * (Ga.touches[0].pageY + Ga.touches[1].pageY));
        sb.subVectors(mb, eb).multiplyScalar(Z.ss);
        Ga = Z.domElement;
        Ba.theta -= 2 * Math.PI * sb.x / Ga.clientHeight;
        Ba.Ca -= 2 * Math.PI * sb.y / Ga.clientHeight;
        eb.copy(mb)
    }
    function H(Ga) {
        1 == Ga.touches.length ? Ab.set(Ga.touches[0].pageX, Ga.touches[0].pageY) : Ab.set(.5 * (Ga.touches[0].pageX + Ga.touches[1].pageX), .5 * (Ga.touches[0].pageY + Ga.touches[1].pageY));
        $a.subVectors(Ab, ub).multiplyScalar(Z.GA);
        Ya($a.x, $a.y);
        ub.copy(Ab)
    }
    function M(Ga) {
        var Oa = Ga.touches[0].pageX - Ga.touches[1].pageX;
        Ga = Ga.touches[0].pageY - Ga.touches[1].pageY;
        Ma.set(0, Math.sqrt(Oa * Oa + Ga * Ga));
        La.set(0, Math.pow(Ma.y / kb.y, Z.TB));
        l(La.y);
        kb.copy(Ma)
    }
    function O(Ga) {
        if (!1 !== Z.enabled) {
            Ga.preventDefault();
            (Z.domElement.focus ? Z.domElement : window).focus();
            switch (Ga.button) {
            case 0:
                var Oa = Z.vl.Vd;
                break;
            case 1:
                Oa = Z.vl.Ww;
                break;
            case 2:
                Oa = Z.vl.ud;
                break;
            default:
                Oa = -1
            }
            switch (Oa) {
            case Tg.Fk:
                if (!1 === Z.jc)
                    return;
                kb.set(Ga.clientX, Ga.clientY);
                wa = ja.Fk;
                break;
            case Tg.gd:
                if (Ga.ctrlKey || Ga.metaKey || Ga.shiftKey) {
                    if (!1 === Z.uc)
                        return;
                    ub.set(Ga.clientX, Ga.clientY);
                    wa = ja.nf
                } else {
                    if (!1 === Z.Dc)
                        return;
                    eb.set(Ga.clientX, Ga.clientY);
                    wa = ja.gd
                }
                break;
            case Tg.nf:
                if (Ga.ctrlKey || Ga.metaKey || Ga.shiftKey) {
                    if (!1 === Z.Dc)
                        return;
                    eb.set(Ga.clientX, Ga.clientY);
                    wa = ja.gd
                } else {
                    if (!1 === Z.uc)
                        return;
                    ub.set(Ga.clientX, Ga.clientY);
                    wa = ja.nf
                }
                break;
            default:
                wa = ja.NONE
            }
            wa !== ja.NONE && (document.addEventListener("mousemove", Q, !1),
            document.addEventListener("mouseup", R, !1),
            Z.dispatchEvent(qa))
        }
    }
    function Q(Ga) {
        if (!1 !== Z.enabled)
            switch (Ga.preventDefault(),
            wa) {
            case ja.gd:
                if (!1 === Z.Dc)
                    break;
                mb.set(Ga.clientX, Ga.clientY);
                sb.subVectors(mb, eb).multiplyScalar(Z.ss);
                Ga = Z.domElement;
                Ba.theta -= 2 * Math.PI * sb.x / Ga.clientHeight;
                Ba.Ca -= 2 * Math.PI * sb.y / Ga.clientHeight;
                eb.copy(mb);
                Z.update();
                break;
            case ja.Fk:
                if (!1 === Z.jc)
                    break;
                Ma.set(Ga.clientX, Ga.clientY);
                La.subVectors(Ma, kb);
                La.y > 0 ? l(k()) : La.y < 0 && m(k());
                kb.copy(Ma);
                Z.update();
                break;
            case ja.nf:
                !1 !== Z.uc && (Ab.set(Ga.clientX, Ga.clientY),
                $a.subVectors(Ab, ub).multiplyScalar(Z.GA),
                Ya($a.x, $a.y),
                ub.copy(Ab),
                Z.update())
            }
    }
    function R() {
        !1 !== Z.enabled && (document.removeEventListener("mousemove", Q, !1),
        document.removeEventListener("mouseup", R, !1),
        Z.dispatchEvent(ya),
        wa = ja.NONE)
    }
    function S(Ga) {
        !1 === Z.enabled || !1 === Z.jc || wa !== ja.NONE && wa !== ja.gd || (Ga.preventDefault(),
        Ga.stopPropagation(),
        Z.dispatchEvent(qa),
        Ga.deltaY < 0 ? m(k()) : Ga.deltaY > 0 && l(k()),
        Z.update(),
        Z.dispatchEvent(ya))
    }
    function W(Ga) {
        if (!1 !== Z.enabled && !1 !== Z.W0 && !1 !== Z.uc) {
            var Oa = !1;
            switch (Ga.keyCode) {
            case Z.keys.RJ:
                Ya(0, Z.mn);
                Oa = !0;
                break;
            case Z.keys.XB:
                Ya(0, -Z.mn);
                Oa = !0;
                break;
            case Z.keys.Vd:
                Ya(Z.mn, 0);
                Oa = !0;
                break;
            case Z.keys.ud:
                Ya(-Z.mn, 0),
                Oa = !0
            }
            Oa && (Ga.preventDefault(),
            Z.update())
        }
    }
    function ba(Ga) {
        if (!1 !== Z.enabled) {
            Ga.preventDefault();
            switch (Ga.touches.length) {
            case 1:
                switch (Z.touches.ONE) {
                case yg.gd:
                    if (!1 === Z.Dc)
                        return;
                    n(Ga);
                    wa = ja.mt;
                    break;
                case yg.nf:
                    if (!1 === Z.uc)
                        return;
                    q(Ga);
                    wa = ja.ix;
                    break;
                default:
                    wa = ja.NONE
                }
                break;
            case 2:
                switch (Z.touches.jx) {
                case yg.hJ:
                    if (!1 === Z.jc && !1 === Z.uc)
                        return;
                    Z.jc && E(Ga);
                    Z.uc && q(Ga);
                    wa = ja.gx;
                    break;
                case yg.iJ:
                    if (!1 === Z.jc && !1 === Z.Dc)
                        return;
                    Z.jc && E(Ga);
                    Z.Dc && n(Ga);
                    wa = ja.hx;
                    break;
                default:
                    wa = ja.NONE
                }
                break;
            default:
                wa = ja.NONE
            }
            wa !== ja.NONE && Z.dispatchEvent(qa)
        }
    }
    function ca(Ga) {
        if (!1 !== Z.enabled)
            switch (Ga.preventDefault(),
            Ga.stopPropagation(),
            wa) {
            case ja.mt:
                if (!1 === Z.Dc)
                    break;
                F(Ga);
                Z.update();
                break;
            case ja.ix:
                if (!1 === Z.uc)
                    break;
                H(Ga);
                Z.update();
                break;
            case ja.gx:
                if (!1 === Z.jc && !1 === Z.uc)
                    break;
                Z.jc && M(Ga);
                Z.uc && H(Ga);
                Z.update();
                break;
            case ja.hx:
                if (!1 === Z.jc && !1 === Z.Dc)
                    break;
                Z.jc && M(Ga);
                Z.Dc && F(Ga);
                Z.update();
                break;
            default:
                wa = ja.NONE
            }
    }
    function fa() {
        !1 !== Z.enabled && (Z.dispatchEvent(ya),
        wa = ja.NONE)
    }
    function la(Ga) {
        !1 !== Z.enabled && Ga.preventDefault()
    }
    void 0 === e && console.warn('THREE.OrbitControls: The second parameter "domElement" is now mandatory.');
    e === document && console.error('THREE.OrbitControls: "document" should not be used as the target "domElement". Please use "renderer.domElement" instead.');
    this.object = d;
    this.domElement = e;
    this.enabled = !0;
    this.target = new pa;
    this.pv = 0;
    this.maxDistance = 1 / 0;
    this.minZoom = 0;
    this.maxZoom = 1 / 0;
    this.Pr = 0;
    this.Or = Math.PI;
    this.lQ = -1 / 0;
    this.hQ = 1 / 0;
    this.rr = !1;
    this.Zh = .05;
    this.jc = !0;
    this.TB = 1;
    this.Dc = !0;
    this.ss = 1;
    this.uc = !0;
    this.GA = 1;
    this.TH = !1;
    this.mn = 7;
    this.Ej = !1;
    this.fE = 2;
    this.W0 = !0;
    this.keys = {
        Vd: 37,
        RJ: 38,
        ud: 39,
        XB: 40
    };
    this.vl = {
        Vd: Tg.gd,
        Ww: Tg.Fk,
        ud: Tg.nf
    };
    this.touches = {
        ONE: yg.gd,
        jx: yg.hJ
    };
    this.BB = this.target.clone();
    this.IA = this.object.position.clone();
    this.SB = this.object.zoom;
    this.Yo = function() {
        return va.Ca
    }
    ;
    this.Pj = function() {
        return va.theta
    }
    ;
    this.saveState = function() {
        Z.BB.copy(Z.target);
        Z.IA.copy(Z.object.position);
        Z.SB = Z.object.zoom
    }
    ;
    this.reset = function() {
        Z.target.copy(Z.BB);
        Z.object.position.copy(Z.IA);
        Z.object.zoom = Z.SB;
        Z.object.Kc();
        Z.dispatchEvent(ka);
        Z.update();
        wa = ja.NONE
    }
    ;
    this.update = function() {
        var Ga = new pa
          , Oa = (new Xc).bw(d.up, new pa(0,1,0))
          , bb = Oa.clone().inverse()
          , cb = new pa
          , db = new Xc;
        return function() {
            var lb = Z.object.position;
            Ga.copy(lb).sub(Z.target);
            Ga.applyQuaternion(Oa);
            va.As(Ga);
            Z.Ej && wa === ja.NONE && (Ba.theta -= 2 * Math.PI / 60 / 60 * Z.fE);
            Z.rr ? (va.theta += Ba.theta * Z.Zh,
            va.Ca += Ba.Ca * Z.Zh) : (va.theta += Ba.theta,
            va.Ca += Ba.Ca);
            va.theta = Math.max(Z.lQ, Math.min(Z.hQ, va.theta));
            va.Ca = Math.max(Z.Pr, Math.min(Z.Or, va.Ca));
            va.ZP();
            va.radius *= Ja;
            va.radius = Math.max(Z.pv, Math.min(Z.maxDistance, va.radius));
            !0 === Z.rr ? Z.target.addScaledVector(Ta, Z.Zh) : Z.target.add(Ta);
            Ga.setFromSpherical(va);
            Ga.applyQuaternion(bb);
            lb.copy(Z.target).add(Ga);
            Z.object.lookAt(Z.target);
            !0 === Z.rr ? (Ba.theta *= 1 - Z.Zh,
            Ba.Ca *= 1 - Z.Zh,
            Ta.multiplyScalar(1 - Z.Zh)) : (Ba.set(0, 0, 0),
            Ta.set(0, 0, 0));
            Ja = 1;
            return !!(Ia || cb.distanceToSquared(Z.object.position) > xa || 8 * (1 - db.dot(Z.object.quaternion)) > xa) && (Z.dispatchEvent(ka),
            cb.copy(Z.object.position),
            db.copy(Z.object.quaternion),
            Ia = !1,
            !0)
        }
    }();
    this.dispose = function() {
        Z.domElement.removeEventListener("contextmenu", la, !1);
        Z.domElement.removeEventListener("mousedown", O, !1);
        Z.domElement.removeEventListener("wheel", S, !1);
        Z.domElement.removeEventListener("touchstart", ba, !1);
        Z.domElement.removeEventListener("touchend", fa, !1);
        Z.domElement.removeEventListener("touchmove", ca, !1);
        document.removeEventListener("mousemove", Q, !1);
        document.removeEventListener("mouseup", R, !1);
        Z.domElement.removeEventListener("keydown", W, !1)
    }
    ;
    var Z = this
      , ka = {
        type: "change"
    }
      , qa = {
        type: "start"
    }
      , ya = {
        type: "end"
    }
      , ja = {
        NONE: -1,
        gd: 0,
        Fk: 1,
        nf: 2,
        mt: 3,
        ix: 4,
        gx: 5,
        hx: 6
    }
      , wa = ja.NONE
      , xa = 1e-6
      , va = new sm
      , Ba = new sm
      , Ja = 1
      , Ta = new pa
      , Ia = !1
      , eb = new Cb
      , mb = new Cb
      , sb = new Cb
      , ub = new Cb
      , Ab = new Cb
      , $a = new Cb
      , kb = new Cb
      , Ma = new Cb
      , La = new Cb
      , ta = function() {
        var Ga = new pa;
        return function(Oa, bb) {
            Ga.setFromMatrixColumn(bb, 0);
            Ga.multiplyScalar(-Oa);
            Ta.add(Ga)
        }
    }()
      , Ea = function() {
        var Ga = new pa;
        return function(Oa, bb) {
            !0 === Z.TH ? Ga.setFromMatrixColumn(bb, 1) : (Ga.setFromMatrixColumn(bb, 0),
            Ga.crossVectors(Z.object.up, Ga));
            Ga.multiplyScalar(Oa);
            Ta.add(Ga)
        }
    }()
      , Ya = function() {
        var Ga = new pa;
        return function(Oa, bb) {
            var cb = Z.domElement;
            if (Z.object.hn) {
                Ga.copy(Z.object.position).sub(Z.target);
                var db = Ga.length();
                db *= Math.tan(Z.object.fov / 2 * Math.PI / 180);
                ta(2 * Oa * db / cb.clientHeight, Z.object.matrix);
                Ea(2 * bb * db / cb.clientHeight, Z.object.matrix)
            } else
                Z.object.ug ? (ta(Oa * (Z.object.right - Z.object.left) / Z.object.zoom / cb.clientWidth, Z.object.matrix),
                Ea(bb * (Z.object.top - Z.object.bottom) / Z.object.zoom / cb.clientHeight, Z.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),
                Z.uc = !1)
        }
    }();
    Z.domElement.addEventListener("contextmenu", la, !1);
    Z.domElement.addEventListener("mousedown", O, !1);
    Z.domElement.addEventListener("wheel", S, !1);
    Z.domElement.addEventListener("touchstart", ba, !1);
    Z.domElement.addEventListener("touchend", fa, !1);
    Z.domElement.addEventListener("touchmove", ca, !1);
    Z.domElement.addEventListener("keydown", W, !1);
    -1 === Z.domElement.tabIndex && (Z.domElement.tabIndex = 0);
    this.update()
}
;
ys.prototype = Object.create(hg.prototype);
ys.prototype.constructor = ys;
kx = function(d, e) {
    ys.call(this, d, e);
    this.vl.Vd = Tg.nf;
    this.vl.ud = Tg.gd;
    this.touches.ONE = yg.nf;
    this.touches.jx = yg.iJ
}
;
kx.prototype = Object.create(hg.prototype);
kx.prototype.constructor = kx