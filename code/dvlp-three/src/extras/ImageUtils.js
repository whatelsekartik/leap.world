AC = {
    O1: function(d) {
        if ("undefined" == typeof HTMLCanvasElement)
            return d.src;
        if (!(d instanceof HTMLCanvasElement)) {
            void 0 === Yo && (Yo = document.createElementNS("http://www.w3.org/1999/xhtml", "canvas"));
            Yo.width = d.width;
            Yo.height = d.height;
            var e = Yo.getContext("2d");
            d instanceof ImageData ? e.putImageData(d, 0, 0) : e.drawImage(d, 0, 0, d.width, d.height);
            d = Yo
        }
        return d.width > 2048 || d.height > 2048 ? d.toDataURL("image/jpeg", .6) : d.toDataURL("image/png")
    }
}