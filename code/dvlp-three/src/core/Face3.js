Rd();
Oc();
Object.assign(Kn.prototype, {
    clone: function() {
        return (new this.constructor).copy(this)
    },
    copy: function(d) {
        this.a = d.a;
        this.b = d.b;
        this.c = d.c;
        this.normal.copy(d.normal);
        this.color.copy(d.color);
        this.materialIndex = d.materialIndex;
        for (var e = 0, k = d.vertexNormals.length; e < k; e++)
            this.vertexNormals[e] = d.vertexNormals[e].clone();
        e = 0;
        for (k = d.vertexColors.length; e < k; e++)
            this.vertexColors[e] = d.vertexColors[e].clone();
        return this
    }
})