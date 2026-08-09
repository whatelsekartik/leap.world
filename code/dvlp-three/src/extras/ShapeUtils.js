p7();
mi = class {
    static Ri(d) {
        var e = d.length
          , k = 0;
        for (let l = e - 1, m = 0; m < e; l = m++)
            k += d[l].x * d[m].y - d[m].x * d[l].y;
        return .5 * k
    }
    static A(d) {
        return mi.Ri(d) < 0
    }
    static B(d, e) {
        var k = []
          , l = []
          , m = [];
        NI(d);
        OI(k, d);
        d = d.length;
        e.forEach(NI);
        for (let n = 0; n < e.length; n++)
            l.push(d),
            d += e[n].length,
            OI(k, e[n]);
        e = WQ.mT(k, l);
        for (k = 0; k < e.length; k += 3)
            m.push(e.slice(k, k + 3));
        return m
    }
}