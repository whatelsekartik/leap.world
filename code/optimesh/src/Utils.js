IJ = function() {
    function d(n, q, E, F, H) {
        l = "_" + Math.floor(n * e) + Math.floor(q * e) + Math.floor(E * e);
        k.hasOwnProperty(l) || (k[l] = m.length,
        H.push(n, q, E),
        m.push(F));
        return k[l]
    }
    var e = 1e6
      , k = {}
      , l = ""
      , m = [];
    return function(n, q) {
        var E = "undefined" !== typeof SharedArrayBuffer ? SharedArrayBuffer : ArrayBuffer
          , F = n.index ? n.index.count / 3 : n.attributes.position.count / 3
          , H = 3 * F > 65536
          , M = H ? Uint32Array : Uint16Array;
        if (n.index)
            return q = new E(n.index.array.length * (H ? 4 : 2)),
            q = new M(q),
            q.set(n.index.array),
            E = new E(4 * n.attributes.position.array.length),
            E = new Float32Array(E),
            E.set(n.attributes.position.array),
            {
                index: q,
                positions: E
            };
        e = Math.pow(10, q || 4);
        q = [];
        n = n.attributes.position.array;
        H = new E(3 * F * (H ? 4 : 2));
        M = new M(H);
        for (let O = 0, Q = F; O < Q; O++)
            F = 9 * O,
            M[3 * O] = d(n[F], n[F + 1], n[F + 2], 3 * O, q),
            M[3 * O + 1] = d(n[F + 3], n[F + 4], n[F + 5], 3 * O + 1, q),
            M[3 * O + 2] = d(n[F + 6], n[F + 7], n[F + 8], 3 * O + 2, q);
        k = {};
        m.length = 0;
        E = new E(4 * q.length);
        E = new Float32Array(E);
        E.set(q);
        return {
            index: M,
            positions: E
        }
    }
}()