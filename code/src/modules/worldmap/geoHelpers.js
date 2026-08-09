Ac();
oc();
Sf();
ag = {
    KO: (d, e) => {
        var k = {
            type: "Feature",
            properties: {},
            geometry: {
                type: "Polygon",
                coordinates: [[]]
            }
        }
          , [l,m,n,q] = ag.Kpa(d, e);
        d = [l, q];
        e = [n, m];
        k.geometry.coordinates[0] = [d, [e[0], d[1]], e, [d[0], e[1]], d];
        return {
            fl: k,
            lFa: d,
            JHa: e
        }
    }
    ,
    Kpa(d, e) {
        var k = d[0] * Math.PI / 180;
        d = d[1] * Math.PI / 180;
        e /= 6371;
        var l = Math.asin(Math.sin(k) * Math.cos(e) + Math.cos(k) * Math.sin(e) * Math.cos(-Math.PI / 4))
          , m = Math.asin(Math.sin(k) * Math.cos(e) + Math.cos(k) * Math.sin(e) * Math.cos(3 * Math.PI / 4));
        return [(180 * (d + Math.atan2(Math.sin(-Math.PI / 4) * Math.sin(e) * Math.cos(k), Math.cos(e) - Math.sin(k) * Math.sin(l))) / Math.PI + 540) % 360 - 180, 180 * m / Math.PI, (180 * (d + Math.atan2(Math.sin(3 * Math.PI / 4) * Math.sin(e) * Math.cos(k), Math.cos(e) - Math.sin(k) * Math.sin(m))) / Math.PI + 540) % 360 - 180, 180 * l / Math.PI]
    },
    point: (d, e) => {
        e = void 0 === e ? {} : e;
        return {
            type: "Feature",
            properties: e,
            geometry: {
                type: "Point",
                coordinates: d
            }
        }
    }
    ,
    kv: (d, e) => {
        e = void 0 === e ? {} : e;
        return {
            type: "Feature",
            properties: e,
            geometry: {
                type: "LineString",
                coordinates: d
            }
        }
    }
    ,
    distance: (d, e, k) => {
        k = void 0 === k ? {} : k;
        var l = {
            Xma: 6371,
            XEa: 3958.8,
            WEa: 6371e3,
            YBa: 20902231
        };
        k = l[k.units || "kilometers"] || l.Xma;
        d = d.geometry ? d.geometry.coordinates : d;
        var m = e.geometry ? e.geometry.coordinates : e;
        e = Array.isArray(d) ? d[1] : d.lat;
        l = Array.isArray(d) ? d[0] : d.lng;
        d = Array.isArray(m) ? m[1] : m.lat;
        var n = Array.isArray(m) ? m[0] : m.lng;
        m = (d - e) * Math.PI / 180;
        l = (n - l) * Math.PI / 180;
        e = Math.sin(m / 2) * Math.sin(m / 2) + Math.sin(l / 2) * Math.sin(l / 2) * Math.cos(e * Math.PI / 180) * Math.cos(d * Math.PI / 180);
        return 2 * Math.atan2(Math.sqrt(e), Math.sqrt(1 - e)) * k
    }
    ,
    circle: (d, e, k) => {
        k = void 0 === k ? {} : k;
        var l = k.units || "kilometers";
        k = k.steps || 64;
        var m = d.geometry ? d.geometry.coordinates : d;
        d = m[0];
        m = m[1];
        var n = [[]];
        for (let q = 0; q < k; q++) {
            let E = 360 * q / k * Math.PI / 180, F = 111320 * Math.cos(m * Math.PI / 180), H, M;
            "meters" === l ? (H = e / 111320,
            M = e / F) : "kilometers" === l ? (H = 1e3 * e / 111320,
            M = 1e3 * e / F) : "miles" === l && (H = 1609.34 * e / 111320,
            M = 1609.34 * e / F);
            n[0].push([d + M * Math.cos(E), m + H * Math.sin(E)])
        }
        n[0].push(n[0][0]);
        return {
            type: "Feature",
            properties: {},
            geometry: {
                type: "Polygon",
                coordinates: n
            }
        }
    }
    ,
    O8(d, e, k, l, m, n) {
        n = void 0 === n || n;
        e = new Cb(e,-l).divideScalar(m);
        var q = e.length()
          , E = (90 - 180 * e.angle() / Math.PI) * Math.PI / 180;
        d = n ? d : JSON.parse(JSON.stringify(d));
        var F = M => {
            var O = M[1] * Math.PI / 180
              , Q = q / 6371e3
              , R = Math.sin(O) * Math.cos(Q) + Math.cos(O) * Math.sin(Q) * Math.cos(E);
            O = [(180 * (M[0] * Math.PI / 180 + Math.atan2(Math.sin(E) * Math.sin(Q) * Math.cos(O), Math.cos(Q) - Math.sin(O) * R)) / Math.PI + 540) % 360 - 180, 180 * Math.asin(R) / Math.PI];
            M.length > 2 && O.push(M[2] + k / m);
            return O
        }
          , H = (M, O) => "Point" === O ? F(M) : "LineString" === O || "MultiPoint" === O ? M.map(Q => F(Q)) : "Polygon" === O || "MultiLineString" === O ? M.map(Q => Q.map(R => F(R))) : "MultiPolygon" === O ? M.map(Q => Q.map(R => R.map(S => F(S)))) : M;
        d.geometry ? d.geometry.coordinates = H(d.geometry.coordinates, d.geometry.type) : d.coordinates ? d.coordinates = H(d.coordinates, d.type) : d.features && d.features.forEach(M => {
            M.geometry.coordinates = H(M.geometry.coordinates, M.geometry.type)
        }
        );
        return d
    },
    oIa(d, e, k) {
        var l, m = null == (l = Ka.sceneController) ? void 0 : l.la;
        if (m && m.GF && m.oe && m.Ue && m.wf && m.vf && m.Nb) {
            let n = m.oe.x + m.Ue.x
              , q = m.oe.y + m.Ue.y;
            return ag.kv(d.geometry.coordinates.map(E => {
                E = m.GF({
                    lat: E[1],
                    lon: E[0]
                });
                E = Fh((E.x + e) / m.wf + n, (E.z + k) / m.vf + q, m.Nb);
                return [E.lon, E.lat]
            }
            ))
        }
        return ag.kv(d.geometry.coordinates.map(n => {
            n = Ui(n[0], n[1]);
            n = WA(n.x + e, n.y - k);
            return [n.lon, n.lat]
        }
        ))
    }
}