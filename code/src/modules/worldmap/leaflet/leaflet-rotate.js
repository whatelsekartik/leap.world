L.Rotate = {
    debug: function(d, e) {
        e = void 0 === e ? {} : e;
        this.F = d;
        document.head.insertAdjacentHTML("beforeend", "<style>\n            .leaflet-rotate-info {\n              width: 100%;\n            }\n            .leaflet-rotate-info td {\n              /* width: 7em; */\n              overflow: hidden;\n              /* max-width: 7em; */\n              text-overflow: ellipsis;\n              /* white-space: nowrap; */\n            }\n            .leaflet-rotate-info td:nth-of-type(3) {\n              font-family: Monospace;\n            }\n            .leaflet-rotate-info th {\n              text-align: left;\n            }\n            div.crosshair {\n              position:absolute;\n              width:1px;\n              height:1px;\n              border: 1px solid green;\n              z-index: 100;\n              left: 50%;\n              right: 50%;\n            }\n            div.pivot {\n              position:absolute;\n              width:1px;\n              height:1px;\n              border: 5px solid yellow;\n              border-radius: 100%;\n              z-index: 1000;\n            }\n            div.pixelorigin {\n              position: absolute;\n              width: 1px;\n              height: 1px;\n              border: 5px solid yellow;\n              border-radius: 100%;\n              z-index: 1000;\n            }\n            div.pivot:before {\n              left: -1.5em;\n              bottom: -2em;\n              position: absolute;\n              content: 'PIVOT';\n              color: yellow;\n            }\n            div.pixelorigin:before {\n              left: -1.75em;\n              top: -2em;\n              position: absolute;\n              content: 'ORIGIN';\n              color: yellow;\n            }\n            div.panebounds.main {\n              position:absolute;\n              width:800px;\n              height:600px;\n              border: 1px solid red;\n              border-bottom: 1px red dashed;\n              border-right: 1px red dashed;\n              z-index: 100;\n            }\n            div.panebounds.rotate {\n              position:absolute;\n              width:800px;\n              height:600px;\n              border: 1px solid purple;\n              border-bottom: 1px purple dashed;\n              border-right: 1px purple dashed;\n              z-index: 100;\n            }\n            div.crosshair.c1 {\n              left:calc(50% - 5px);\n              top:50%;\n              height: 0;\n              width: 10px;\n            }\n            div.crosshair.c2 {\n              left:50%;\n              top:calc(50% - 5px);\n              width: 0;\n              height: 10px;\n            }\n            #rho_input {\n              vertical-align: middle;\n            }\n            .panebounds:before {\n              padding: 1ch;\n            }\n            .panebounds.rotate:before {\n              float: right;\n              content: 'ROTATED';\n            }\n            .panebounds.main:before {\n              float: left;\n              content: 'MAIN';\n            }\n          </style>");
        d.R.insertAdjacentHTML("afterbegin", '<div class="crosshair c1"></div><div class="crosshair c2"></div>');
        d.R.insertAdjacentHTML("afterend", '<hr>\n        <table class="leaflet-rotate-info">\n          <tr>\n            <td>\n              <button onclick="L.Rotate._map.setBearing(0);" title="map.setBearing(0);"> 0</button>\n              <button onclick="L.Rotate._map.setBearing(15);" title="map.setBearing(15);">15</button>\n              <button onclick="L.Rotate._map.setBearing(30);" title="map.setBearing(30);">30</button>\n              <button onclick="L.Rotate._map.setBearing(45);" title="map.setBearing(45);">45</button>\n              <button onclick="L.Rotate._map.setBearing(60);" title="map.setBearing(60);">60</button>\n              <button onclick="L.Rotate._map.setBearing(75);" title="map.setBearing(75);">75</button>\n              <button onclick="L.Rotate._map.setBearing(90);" title="map.setBearing(90);">90</button>\n              <button onclick="L.Rotate._map.setBearing(180);" title="map.setBearing(180);">180</button>\n            </td>\n            <td>\n              <input title="increase/decrease rotation angle" type="range" min="0" max="360" step="1" value="0" name="rho" id=\'rho_input\' /><span id=\'rho\'></span>\n            </td>\n            <td>\n              <input title="increase/decrease padding bounds" type="range" min="-0.25" max="0" value="0" step="0.01" name="pad" id=\'pad_input\' />\n            </td>\n            <td>\n              <button onclick="L.Rotate.randomRotateMarkers(L.Rotate._map);" title="markers.setRotation(Math.random() * Math.PI / 30 + 0.1)">Rotate Markers</button>\n              <button onclick="L.Rotate.randomMarkers(L.Rotate._map, 100);" title="add 100 random markers to map">Add Markers</button>\n            </td>\n          </tr>\n          <tr>\n            <th>LatLng </th>\n            <td id=\'llx\'></td>\n            <td id=\'lly\'></td>\n            <td class=\'long\'>LatLng of mouse pointer</td>\n          </tr>\n          <tr>\n            <th>Rel to pane </th>\n            <td id=\'lyx\'></td>\n            <td id=\'lyy\'></td>\n            <td class=\'long\'>Mouse pointer pixel coords relative to _rotatePane</td>\n          </tr>\n          <tr>\n            <th>Rel to container</th>\n            <td id=\'cnx\'></td>\n            <td id=\'cny\'></td>\n            <td class=\'long\'>Mouse pointer coords relative to map &lt;div&gt;</td>\n          </tr>\n          <tr>\n            <th>Pivot </th>\n            <td id=\'pvx\'></td>\n            <td id=\'pvy\'></td>\n            <td class=\'long\'>Last _rotationPane pivot pixel coords relative to _rotationPane</td>\n          </tr>\n          <tr>\n            <th>Pane offset </th>\n            <td id=\'pox\'></td>\n            <td id=\'poy\'></td>\n            <td class=\'long\'>Pixel offset of _mapPane</td>\n          </tr>\n          <tr>\n            <th>Pixel origin </th>\n            <td id=\'ogx\'></td>\n            <td id=\'ogy\'></td>\n            <td class=\'long\'>Negative pixel coords of the (0,0) CRS point relative to _rotatePane</td>\n          </tr>\n          <tr>\n            <th>Pixel bounds </th>\n            <td id=\'ogbx\'></td>\n            <td id=\'ogby\'></td>\n            <td class=\'long\'>Bounds of the current map view in projected pixel coordinates {min, max}.</td>\n          </tr>\n        </table>');
        d.cW = L.DomUtil.create("div", "pixelorigin", d.my);
        d.bW = L.DomUtil.create("div", "pivot", d.Id);
        L.DomUtil.create("div", "panebounds rotate", d.my);
        L.DomUtil.create("div", "panebounds main", d.Id);
        var k = document.getElementById("rho_input")
          , l = document.getElementById("pad_input");
        k.addEventListener("change", L.Rotate.rotate.bind(this));
        k.addEventListener("mousemove", L.Rotate.rotate.bind(this));
        l.addEventListener("change", L.Rotate.WE.bind(this));
        l.addEventListener("mousemove", L.Rotate.WE.bind(this));
        l.addEventListener("change", L.Rotate.VE.bind(this));
        l.addEventListener("mousemove", L.Rotate.VE.bind(this));
        l.addEventListener("change", L.Rotate.XE.bind(this));
        l.addEventListener("mousemove", L.Rotate.XE.bind(this));
        l.addEventListener("change", L.Rotate.YE.bind(this));
        l.addEventListener("mousemove", L.Rotate.YE.bind(this));
        d.on("move rotate zoomend", this.Lwa);
        d.on("rotate zoomend load", this.k9);
        d.on("rotate", this.n9);
        d.on("rotate", this.j9);
        d.on("moveend zoomend resetview rotate", this.WE.bind(this));
        d.on("moveend zoomend resetview rotate", this.VE.bind(this));
        d.on("moveend zoomend resetview rotate", this.XE.bind(this));
        d.on("moveend zoomend resetview rotate", this.YE.bind(this));
        this.k9.call(d);
        this.n9.call(d);
        this.j9.call(d);
        this.WE.call(this);
        this.VE.call(this);
        this.XE.call(this);
        this.YE.call(this);
        this.options.RE && L.Browser.mobile && d.compassBearing.enable();
        d.on("mousemove", this.Nna);
        d.on("locationfound", this.ysa);
        e.log && d.on("click movestart move moveend zoomstart zoomend locationfound locationerror locationfound", this.Mna)
    },
    Mna: function(d) {
        console.log(d, d.type)
    },
    Nna: function(d) {
        document.getElementById("llx").innerHTML = d.latlng.lng;
        document.getElementById("lly").innerHTML = d.latlng.lat;
        document.getElementById("lyx").innerHTML = d.layerPoint.x;
        document.getElementById("lyy").innerHTML = d.layerPoint.y;
        document.getElementById("cnx").innerHTML = d.containerPoint.x;
        document.getElementById("cny").innerHTML = d.containerPoint.y
    },
    rotate: function(d) {
        return 0 !== d.buttons && this.F.lj(d.target.valueAsNumber)
    },
    k9: function() {
        this.Ht && (document.getElementById("ogx").innerHTML = this.Ht.x,
        document.getElementById("ogy").innerHTML = this.Ht.y,
        this.cW.style.left = -this.Ht.x - 1 + "px",
        this.cW.style.top = -this.Ht.y - 1 + "px")
    },
    j9: function() {
        this.Yx && (document.getElementById("pvx").innerHTML = this.Yx.x,
        document.getElementById("pvy").innerHTML = this.Yx.y,
        this.bW.style.left = this.Yx.x - 1 + "px",
        this.bW.style.top = this.Yx.y - 1 + "px")
    },
    Lwa: function() {
        var d = this.Lg();
        document.getElementById("pox").innerHTML = d.x;
        document.getElementById("poy").innerHTML = d.y
    },
    n9: function() {
        document.getElementById("rho_input").value = this.vz()
    },
    xGa: function() {
        var d = document.getElementById("rho_input").valueAsNumber++;
        this.lj(d < 360 ? d : 0)
    },
    XFa: function(d) {
        function e(n) {
            for (var q = 0; q < k.length; q++)
                k[q].setRotation(k[q].options.rotation + l[q]);
            --n && setTimeout(e.bind(null, n), 20)
        }
        var k = [], l = [], m;
        for (m in d.ta)
            d.ta[m]instanceof L.Marker && (k.push(d.ta[m]),
            l.push(Math.random() * Math.PI / 30 + .1));
        e(25)
    },
    WFa: function() {
        console.error("randomMarkers removed to avoid loading unverified remote modules")
    },
    WE: function() {
        var d = this.F;
        this.WJ && this.WJ.remove();
        this.WJ = L.circleMarker(d.getCenter(), {
            radius: 3,
            color: "red"
        }).addTo(d).bindTooltip("<b>center</b>", {
            direction: "right",
            permanent: !0
        });
        this.WJ.getTooltip().getElement().setAttribute("tabindex", "-1")
    },
    VE: function() {
        var d = this.F;
        this.$V && this.$V.remove();
        var e = document.getElementById("pad_input").valueAsNumber;
        e = d.getBounds().pad(e);
        this.$V = L.rectangle(e, {
            fill: !1,
            lineCap: "square",
            color: "yellow",
            dashArray: "5, 10",
            weight: 2
        }).addTo(d)
    },
    XE: function() {
        for (var d of ["path", "polygon", "circle"]) {
            if (!globalThis[d])
                continue;
            this[`___${d}bounds`] && this[`___${d}bounds`].remove();
            let e = globalThis[d].getBounds();
            this[`___${d}bounds`] = L.featureGroup([L.rectangle(e, {
                fill: !1,
                lineCap: "square",
                color: "yellow",
                dashArray: "5, 10",
                weight: 1,
                opacity: .5
            }), L.marker(e.getNorthWest(), {
                scale: .5,
                rotation: -45 * L.DomUtil.Ek,
                Xv: !0
            }).bindTooltip("<b>NW</b>", {
                direction: "center"
            }), L.marker(e.getNorthEast(), {
                scale: .5,
                rotation: 45 * L.DomUtil.Ek,
                Xv: !0
            }).bindTooltip("<b>NE</b>", {
                direction: "center"
            }), L.marker(e.getSouthEast(), {
                scale: .5,
                rotation: 135 * L.DomUtil.Ek,
                Xv: !0
            }).bindTooltip("<b>SE</b>", {
                direction: "center"
            }), L.marker(e.getSouthWest(), {
                scale: .5,
                rotation: -135 * L.DomUtil.Ek,
                Xv: !0
            }).bindTooltip("<b>SW</b>", {
                direction: "center"
            })]).addTo(map).eachLayer(k => {
                k.getElement && k.getElement() && (k.getElement().style.filter = "hue-rotate(150deg)")
            }
            )
        }
    },
    YE: function() {
        var d = this.F;
        this.aW && this.aW.remove();
        this.oba && this.oba.remove();
        d.getSize();
        var e = d.R.getBoundingClientRect()
          , k = d.getPixelBounds()
          , l = L.point(e)
          , m = L.point(e).add(L.point(e.width, 0))
          , n = L.point(e).add(L.point(e.width, e.height));
        e = L.point(e).add(L.point(0, e.height));
        l = L.marker(d.containerPointToLatLng(l), {
            title: "Top Left corner",
            rotation: -45 * L.DomUtil.Ek
        });
        m = L.marker(d.containerPointToLatLng(m), {
            title: "Top Right corner",
            rotation: 45 * L.DomUtil.Ek
        });
        n = L.marker(d.containerPointToLatLng(n), {
            title: "Bottom Right corner",
            rotation: 135 * L.DomUtil.Ek
        });
        e = L.marker(d.containerPointToLatLng(e), {
            title: "Bottom Left corner",
            rotation: -135 * L.DomUtil.Ek
        });
        this.aW = L.featureGroup([l, m, n, e]).addTo(d).eachLayer(q => q.getElement().style.filter = "hue-rotate(150deg)");
        document.getElementById("ogbx").innerHTML = JSON.stringify(k.min);
        document.getElementById("ogby").innerHTML = JSON.stringify(k.max)
    },
    ysa: function(d) {
        null !== d.heading && this.lj(d.heading)
    },
    locate: function() {
        this.F.locate({
            setView: !0,
            enableHighAccuracy: !0
        })
    }
}