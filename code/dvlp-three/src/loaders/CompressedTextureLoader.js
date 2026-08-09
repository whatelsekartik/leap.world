Zc();
Hh();
oD();
eg();
TI.prototype = Object.assign(Object.create(re.prototype), {
    constructor: TI,
    load: function(d, e, k, l) {
        function m(Q) {
            F.load(d[Q], function(R) {
                R = n.parse(R, !0);
                q[Q] = {
                    width: R.width,
                    height: R.height,
                    format: R.format,
                    mipmaps: R.mipmaps
                };
                H += 1;
                6 === H && (1 === R.mipmapCount && (E.minFilter = Zd),
                E.format = R.format,
                E.needsUpdate = !0,
                e) && e(E)
            }, k, l)
        }
        var n = this
          , q = []
          , E = new nm;
        E.image = q;
        var F = new Qg(this.manager);
        F.Bg(this.path);
        F.Wp("arraybuffer");
        if (Array.isArray(d))
            for (var H = 0, M = 0, O = d.length; M < O; ++M)
                m(M);
        else
            F.load(d, function(Q) {
                Q = n.parse(Q, !0);
                if (Q.isCubemap)
                    for (var R = Q.mipmaps.length / Q.mipmapCount, S = 0; S < R; S++) {
                        q[S] = {
                            mipmaps: []
                        };
                        for (var W = 0; W < Q.mipmapCount; W++)
                            q[S].mipmaps.push(Q.mipmaps[S * Q.mipmapCount + W]),
                            q[S].format = Q.format,
                            q[S].width = Q.width,
                            q[S].height = Q.height
                    }
                else
                    E.image.width = Q.width,
                    E.image.height = Q.height,
                    E.mipmaps = Q.mipmaps;
                1 === Q.mipmapCount && (E.minFilter = Zd);
                E.format = Q.format;
                E.needsUpdate = !0;
                e && e(E)
            }, k, l);
        return E
    }
})