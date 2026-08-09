Rw();
ps();
Object.assign(Qg.prototype, {
    load: function(d, e, k, l) {
        void 0 === d && (d = "");
        void 0 !== this.path && (d = this.path + d);
        var m = this
          , n = gk.get(d);
        if (void 0 !== n)
            return m.manager.itemStart(d),
            setTimeout(function() {
                e && e(n);
                m.manager.itemEnd(d)
            }, 0),
            n;
        var q = d.match(/^data:(.*?)(;base64)?,(.*)$/);
        if (q) {
            var E = q[1]
              , F = !!q[2];
            q = q[3];
            q = window.decodeURIComponent(q);
            F && (q = window.atob(q));
            try {
                var H = (this.responseType || "").toLowerCase();
                switch (H) {
                case "arraybuffer":
                case "blob":
                    var M = new ArrayBuffer(q.length);
                    var O = new Uint8Array(M);
                    for (F = 0; F < q.length; F++)
                        O[F] = q.charCodeAt(F);
                    "blob" === H && (M = new Blob([M],{
                        type: E
                    }));
                    break;
                case "document":
                    M = (new DOMParser).parseFromString(q, E);
                    break;
                case "json":
                    M = JSON.parse(q);
                    break;
                default:
                    M = q
                }
                window.setTimeout(function() {
                    e && e(M);
                    m.manager.itemEnd(d)
                }, 0)
            } catch (R) {
                window.setTimeout(function() {
                    l && l(R);
                    m.manager.cj(d)
                }, 0)
            }
        } else {
            var Q = new XMLHttpRequest;
            Q.open("GET", d, !0);
            Q.addEventListener("load", function(R) {
                var S = R.target.response;
                gk.add(d, S);
                200 === this.status ? (e && e(S),
                m.manager.itemEnd(d)) : 0 === this.status ? (console.warn("THREE.FileLoader: HTTP Status 0 received."),
                e && e(S),
                m.manager.itemEnd(d)) : (l && l(R),
                m.manager.cj(d))
            }, !1);
            void 0 !== k && Q.addEventListener("progress", function(R) {
                k(R)
            }, !1);
            Q.addEventListener("error", function(R) {
                l && l(R);
                m.manager.cj(d)
            }, !1);
            void 0 !== this.responseType && (Q.responseType = this.responseType);
            void 0 !== this.withCredentials && (Q.withCredentials = this.withCredentials);
            Q.overrideMimeType && Q.overrideMimeType(void 0 !== this.mimeType ? this.mimeType : "text/plain");
            Q.send(null)
        }
        m.manager.itemStart(d);
        return Q
    },
    Bg: function(d) {
        this.path = d;
        return this
    },
    Wp: function(d) {
        this.responseType = d;
        return this
    },
    tB: function(d) {
        this.withCredentials = d;
        return this
    },
    eHa: function(d) {
        this.mimeType = d;
        return this
    }
})