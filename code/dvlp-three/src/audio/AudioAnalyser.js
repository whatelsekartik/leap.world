Object.assign(dY.prototype, {
    Eka: function() {
        this.QD.getByteFrequencyData(this.data);
        return this.data
    },
    lCa: function() {
        for (var d = 0, e = this.Eka(), k = 0; k < e.length; k++)
            d += e[k];
        return d / e.length
    }
})