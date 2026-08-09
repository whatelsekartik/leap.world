aF();
Ts = function() {
    return [].slice.call(arguments).filter(Boolean).join(" ").trim()
}
;
FU = [13, 27, 40, 38, 37, 39];
GU = function() {
    function d(k) {
        var l = this
          , m = k.NF
          , n = k.jB;
        k = k.Ae;
        k = void 0 === k ? {} : k;
        this.NF = this.input = this.form = this.container = void 0;
        this.F2 = !1;
        this.container = Nj("div", Ts("geosearch", k.container));
        this.form = Nj("form", ["", k.form].join(" "), this.container, {
            autocomplete: "none",
            mh: ir,
            pFa: ir,
            Ns: ir,
            Ms: ir
        });
        this.input = Nj("input", ["glass", k.input].join(" "), this.form, {
            type: "text",
            placeholder: n || "search",
            a5: this.a5,
            c5: function(q) {
                return l.c5(q)
            },
            b5: function(q) {
                return l.b5(q)
            },
            X4: this.X4,
            T4: this.T4,
            mh: function() {
                l.input.focus();
                l.input.dispatchEvent(new Event("focus"))
            }
        });
        this.NF = m
    }
    var e = d.prototype;
    return e.X4 = function() {
        Gm(this.form, "active")
    }
    ,
    e.T4 = function() {
        Vi(this.form, "active")
    }
    ,
    e.FA = function(k) {
        var l;
        try {
            var m = this;
            return ir(k),
            Vi(l = m.container, "error"),
            Gm(l, "pending"),
            Promise.resolve(m.NF({
                query: m.input.value
            })).then(function() {
                Vi(m.container, "pending")
            })
        } catch (n) {
            return Promise.reject(n)
        }
    }
    ,
    e.a5 = function() {
        this.F2 && (Vi(this.container, "error"),
        this.F2 = !1)
    }
    ,
    e.c5 = function(k) {
        27 === k.keyCode && (Vi(this.container, ["pending", "active"]),
        this.input.value = "",
        document.body.focus(),
        document.body.blur())
    }
    ,
    e.b5 = function(k) {
        13 === k.keyCode && this.FA(k)
    }
    ,
    e.hHa = function(k) {
        this.input.value = k
    }
    ,
    d
}();
HU = function() {
    function d(k) {
        var l = this
          , m = k.Jz
          , n = k.Ae;
        n = void 0 === n ? {} : n;
        k = k.Ur;
        this.Jz = void 0;
        this.selected = -1;
        this.results = [];
        this.Ur = this.h7 = this.container = void 0;
        this.mh = function(q) {
            "function" == typeof l.Jz && (q = q.target) && l.container.contains(q) && q.hasAttribute("data-key") && (q = Number(q.getAttribute("data-key")),
            l.Jz({
                result: l.results[q]
            }))
        }
        ;
        this.Jz = m;
        this.Ur = k ? Nj("div", Ts(n.zQ), void 0, {
            html: k
        }) : void 0;
        this.container = Nj("div", Ts("results", n.WR));
        this.container.addEventListener("click", this.mh, !0);
        this.h7 = Nj("div", Ts(n.item))
    }
    var e = d.prototype;
    return e.render = function(k, l) {
        var m = this;
        void 0 === k && (k = []);
        this.clear();
        k.forEach(function(n, q) {
            var E = m.h7.cloneNode(!0);
            E.setAttribute("data-key", "" + q);
            E.innerHTML = l({
                result: n
            });
            m.container.appendChild(E)
        });
        k.length > 0 ? (Gm(this.container.parentElement, "open"),
        Gm(this.container, "active")) : this.Ur && (this.container.appendChild(this.Ur),
        Gm(this.container.parentElement, "open"));
        this.results = k
    }
    ,
    e.select = function(k) {
        return Array.from(this.container.children).forEach(function(l, m) {
            return (m === k ? Gm : Vi)(l, "active")
        }),
        this.selected = k,
        this.results[k]
    }
    ,
    e.count = function() {
        return this.results ? this.results.length : 0
    }
    ,
    e.clear = function() {
        for (this.selected = -1; this.container.lastChild; )
            this.container.removeChild(this.container.lastChild);
        Vi(this.container.parentElement, "open");
        Vi(this.container, "active")
    }
    ,
    d
}();
Jx = {
    position: "topleft",
    style: "button",
    h8: !0,
    i8: !1,
    Kqa: function(d) {
        return "" + d.result.label
    },
    Fsa: function(d) {
        return "" + d.result.label
    },
    marker: {
        icon: $u && Fx ? new Fx.Default : void 0,
        draggable: !1
    },
    ooa: 1,
    roa: 5,
    XR: !1,
    WZ: !0,
    jB: "Enter address",
    Ega: "Clear search",
    Ur: "",
    TEa: 3e3,
    Ck: 18,
    Ae: {
        container: "leaflet-bar leaflet-control leaflet-control-geosearch",
        button: "leaflet-bar-part leaflet-bar-part-single",
        cB: "reset",
        bFa: "leaflet-bar message",
        form: "",
        input: "",
        WR: "",
        item: "",
        zQ: "leaflet-bar-notfound"
    },
    CM: !0,
    h_: 250,
    autoClose: !1,
    E3: !1,
    Hwa: !0,
    cB: "×"
};
aB = "Leaflet must be loaded before instantiating the GeoSearch control";
uK = {
    options: Fm({}, Jx),
    Ae: Fm({}, Jx.Ae),
    initialize: function(d) {
        var e, k, l, m, n = this;
        if (!$u)
            throw Error(aB);
        if (!d.wR)
            throw Error("Provider is missing from options");
        this.options = Fm({}, Jx, d);
        this.Ae = Fm({}, this.Ae, d.Ae);
        this.markers = new WE;
        this.Ae.container += " leaflet-geosearch-" + this.options.style;
        this.Je = new GU({
            jB: this.options.jB,
            Ae: {
                container: this.Ae.container,
                form: this.Ae.form,
                input: this.Ae.input
            },
            NF: function(q) {
                return n.FA(q)
            }
        });
        this.button = Nj("a", this.Ae.button, this.Je.container, {
            title: this.options.jB,
            href: "#",
            mh: function(q) {
                return n.mh(q)
            }
        });
        Rs.disableClickPropagation(this.button);
        this.cB = Nj("button", this.Ae.cB, this.Je.form, {
            text: this.options.cB,
            "aria-label": this.options.Ega,
            mh: function() {
                "" === n.Je.input.value ? n.close() : n.yE(null, !0)
            }
        });
        Rs.disableClickPropagation(this.cB);
        this.options.CM && (this.pk = new HU({
            Jz: function(q) {
                q = q.result;
                n.Je.input.value = q.label;
                n.FA({
                    query: q.label,
                    data: q
                })
            },
            Ae: {
                WR: this.Ae.WR,
                item: this.Ae.item,
                zQ: this.Ae.zQ
            },
            Ur: this.options.Ur
        }),
        this.Je.form.appendChild(this.pk.container),
        this.Je.input.addEventListener("keyup", (e = function(q) {
            return n.xfa(q)
        }
        ,
        void 0 === (k = this.options.h_) && (k = 250),
        void 0 === l && (l = !1),
        function() {
            var q = [].slice.call(arguments);
            m && clearTimeout(m);
            m = setTimeout(function() {
                m = null;
                l || e.apply(void 0, q)
            }, k);
            l && !m && e.apply(void 0, q)
        }
        ), !0),
        this.Je.input.addEventListener("keydown", function(q) {
            return n.Bta(q)
        }, !0),
        this.Je.input.addEventListener("keydown", function(q) {
            return n.yE(q, !0)
        }, !0));
        this.Je.form.addEventListener("click", function(q) {
            q.preventDefault()
        }, !1)
    },
    onAdd: function(d) {
        var e = this.options
          , k = e.h8;
        e = e.style;
        (this.map = d,
        k && this.markers.addTo(d),
        "bar" === e) && (d = d.getContainer().querySelector(".leaflet-control-container"),
        this.container = Nj("div", "leaflet-control-geosearch leaflet-geosearch-bar"),
        this.container.appendChild(this.Je.form),
        d.appendChild(this.container));
        return Rs.disableClickPropagation(this.Je.form),
        this.Je.container
    },
    onRemove: function() {
        var d;
        return null == (d = this.container) || d.remove(),
        this
    },
    open: function() {
        var d = this.Je
          , e = d.input;
        Gm(d.container, "active");
        e.focus()
    },
    close: function() {
        Vi(this.Je.container, "active");
        this.yE()
    },
    mh: function(d) {
        d.preventDefault();
        d.stopPropagation();
        this.Je.container.classList.contains("active") ? this.close() : this.open()
    },
    Bta: function(d) {
        if (-1 !== [13, 40, 38].indexOf(d.keyCode))
            if (d.preventDefault(),
            13 !== d.keyCode) {
                var e = this.pk.count() - 1;
                if (!(e < 0)) {
                    var k = this.pk.selected;
                    d = 40 === d.keyCode ? k + 1 : k - 1;
                    e = this.pk.select(d < 0 ? e : d > e ? 0 : d);
                    this.Je.input.value = e.label
                }
            } else
                e = this.pk.select(this.pk.selected),
                this.FA({
                    query: this.Je.input.value,
                    data: e
                })
    },
    yE: function(d, e) {
        if (void 0 === e && (e = !1),
        !d || 27 === d.keyCode) {
            d = this.options;
            var k = d.CM;
            !e && d.E3 || (this.Je.input.value = "",
            this.markers.clearLayers());
            k && this.pk.clear()
        }
    },
    xfa: function(d) {
        try {
            var e = this;
            if (FU.indexOf(d.keyCode) > -1)
                return Promise.resolve();
            var k = d.target.value
              , l = e.options.wR
              , m = function() {
                if (k.length)
                    return Promise.resolve(l.search({
                        query: k
                    })).then(function(n) {
                        n = n.slice(0, e.options.roa);
                        e.pk.render(n, e.options.Fsa)
                    });
                e.pk.clear()
            }();
            return Promise.resolve(m && m.then ? m.then(function() {}) : void 0)
        } catch (n) {
            return Promise.reject(n)
        }
    },
    FA: function(d) {
        try {
            var e = this;
            return e.pk.clear(),
            Promise.resolve(e.options.wR.search(d)).then(function(k) {
                k && k.length > 0 && e.Zua(k[0], d)
            })
        } catch (k) {
            return Promise.reject(k)
        }
    },
    Zua: function(d, e) {
        var k = this.options
          , l = k.autoClose;
        k = k.Hwa;
        var m = this.markers.getLayers();
        m.length >= this.options.ooa && this.markers.removeLayer(m[0]);
        e = this.Rea(d, e);
        k && this.vga(d);
        this.map.fireEvent("geosearch/showlocation", {
            location: d,
            marker: e
        });
        l && this.X_()
    },
    X_: function() {
        var d = this.Je.container;
        d.classList.contains("active") && Vi(d, "active");
        this.yE()
    },
    Rea: function(d, e) {
        var k = this
          , l = this.options
          , m = l.marker
          , n = l.i8;
        l = l.Kqa;
        var q = new ZE([d.y, d.x],m)
          , E = d.label;
        return "function" == typeof l && (E = l({
            query: e,
            result: d
        })),
        q.bindPopup(E),
        this.markers.addLayer(q),
        n && q.openPopup(),
        m.draggable && q.on("dragend", function(F) {
            k.map.fireEvent("geosearch/marker/dragend", {
                location: q.getLatLng(),
                event: F
            })
        }),
        q
    },
    vga: function(d) {
        var e = this.options
          , k = e.XR;
        e = e.WZ;
        var l = d.bounds ? new YE(d.bounds) : new XE(d.y,d.x).toBounds(10)
          , m = l.isValid() ? l : this.markers.getBounds();
        !k && l.isValid() && !d.bounds || k || !l.isValid() ? this.map.setView(m.getCenter(), this.getZoom(), {
            animate: e
        }) : this.map.fitBounds(m, {
            animate: e
        })
    },
    getZoom: function() {
        var d = this.options
          , e = d.Ck;
        return d.XR ? this.map.getZoom() : e
    }
};
!function(d) {
    d[d.Caa = 0] = "SEARCH";
    d[d.uaa = 1] = "REVERSE"
}(Ix = Ix || {});
IU = function() {
    function d(k) {
        void 0 === k && (k = {});
        this.options = void 0;
        this.options = k
    }
    var e = d.prototype;
    return e.getParamString = function(k) {
        void 0 === k && (k = {});
        var l = Fm({}, this.options.params, k);
        return Object.keys(l).map(function(m) {
            return encodeURIComponent(m) + "=" + encodeURIComponent(l[m])
        }).join("&")
    }
    ,
    e.Zka = function(k, l) {
        return k + "?" + this.getParamString(l)
    }
    ,
    e.search = function(k) {
        try {
            var l = this
              , m = l.endpoint({
                query: k.query,
                type: Ix.Caa
            });
            return Promise.resolve(fetch(m)).then(function(n) {
                return Promise.resolve(n.json()).then(function(q) {
                    return l.parse({
                        data: q
                    })
                })
            })
        } catch (n) {
            return Promise.reject(n)
        }
    }
    ,
    d
}();
!function(d) {
    d[d.Cya = 0] = "INITIALIZED";
    d[d.LOADING = 1] = "LOADING";
    d[d.xza = 2] = "SUCCESS";
    d[d.tya = 3] = "FAILURE"
}(JU = JU || {});
zK = function(d) {
    function e(l) {
        var m;
        void 0 === l && (l = {});
        (m = d.call(this, l) || this).eS = void 0;
        m.YR = void 0;
        return m.eS = l.eS || "https://nominatim.openstreetmap.org/search",
        m.YR = l.YR || "https://nominatim.openstreetmap.org/reverse",
        m
    }
    iZ(e, d);
    var k = e.prototype;
    return k.endpoint = function(l) {
        var m = l.query;
        l = l.type;
        m = "string" == typeof m ? {
            q: m
        } : m;
        return m.format = "json",
        this.Zka(l === Ix.uaa ? this.YR : this.eS, m)
    }
    ,
    k.parse = function(l) {
        return (Array.isArray(l.data) ? l.data : [l.data]).map(function(m) {
            return {
                x: Number(m.lon),
                y: Number(m.lat),
                label: m.display_name,
                bounds: [[parseFloat(m.boundingbox[0]), parseFloat(m.boundingbox[2])], [parseFloat(m.boundingbox[1]), parseFloat(m.boundingbox[3])]],
                raw: m
            }
        })
    }
    ,
    e
}(IU)