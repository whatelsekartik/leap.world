Hh();
eg();
ZD = function(d) {
    re.call(this, d);
    this.reversed = !1
}
;
ZD.prototype = Object.assign(Object.create(re.prototype), {
    constructor: ZD,
    load: function(d, e, k, l) {
        var m = this
          , n = new Qg(this.manager);
        n.Bg(this.path);
        n.Wp("arraybuffer");
        n.load(d, function(q) {
            try {
                e(m.parse(q))
            } catch (E) {
                l ? l(E) : console.error(E),
                m.manager.cj(d)
            }
        }, k, l)
    },
    parse: function(d) {
        function e(l) {
            var m = [], n;
            l.forEach(function(E) {
                "m" === E.type.toLowerCase() ? (n = [E],
                m.push(n)) : "z" !== E.type.toLowerCase() && n.push(E)
            });
            var q = [];
            m.forEach(function(E) {
                var F = {
                    type: "m",
                    x: E[E.length - 1].x,
                    y: E[E.length - 1].y
                };
                q.push(F);
                for (var H = E.length - 1; H > 0; H--) {
                    var M = E[H];
                    F = {
                        type: M.type
                    };
                    void 0 !== M.x2 && void 0 !== M.y2 ? (F.x1 = M.x2,
                    F.y1 = M.y2,
                    F.x2 = M.x1,
                    F.y2 = M.y1) : void 0 !== M.x1 && void 0 !== M.y1 && (F.x1 = M.x1,
                    F.y1 = M.y1);
                    F.x = E[H - 1].x;
                    F.y = E[H - 1].y;
                    q.push(F)
                }
            });
            return q
        }
        var k = "undefined" !== typeof window ? window.opentype : void 0;
        return "undefined" === typeof k ? (console.warn("THREE.TTFLoader: The loader requires opentype.js. Make sure it's included before using the loader."),
        null) : function(l, m) {
            for (var n = Math.round, q = {}, E = 1e5 / (72 * (l.unitsPerEm || 2048)), F = l.encoding.cmap.glyphIndexMap, H = Object.keys(F), M = 0; M < H.length; M++) {
                var O = H[M]
                  , Q = l.glyphs.glyphs[F[O]];
                if (void 0 !== O) {
                    var R = {
                        sla: n(Q.advanceWidth * E),
                        UIa: n(Q.xMin * E),
                        TIa: n(Q.xMax * E),
                        o: ""
                    };
                    m && (Q.path.commands = e(Q.path.commands));
                    Q.path.commands.forEach(function(S) {
                        "c" === S.type.toLowerCase() && (S.type = "b");
                        R.o += S.type.toLowerCase() + " ";
                        void 0 !== S.x && void 0 !== S.y && (R.o += n(S.x * E) + " " + n(S.y * E) + " ");
                        void 0 !== S.x1 && void 0 !== S.y1 && (R.o += n(S.x1 * E) + " " + n(S.y1 * E) + " ");
                        void 0 !== S.x2 && void 0 !== S.y2 && (R.o += n(S.x2 * E) + " " + n(S.y2 * E) + " ")
                    });
                    q[String.fromCodePoint(Q.unicode)] = R
                }
            }
            return {
                glyphs: q,
                familyName: l.getEnglishName("fullName"),
                ascender: n(l.ascender * E),
                descender: n(l.descender * E),
                underlinePosition: l.tables.post.underlinePosition,
                underlineThickness: l.tables.post.underlineThickness,
                boundingBox: {
                    xMin: l.tables.head.xMin,
                    xMax: l.tables.head.xMax,
                    yMin: l.tables.head.yMin,
                    yMax: l.tables.head.yMax
                },
                resolution: 1e3,
                original_font_information: l.tables.name
            }
        }(k.parse(d), this.reversed)
    }
})