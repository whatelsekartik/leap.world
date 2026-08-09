Se();
we();
ol();
ID = new fc;
JD = new fc;
Object.assign(cY.prototype, {
    update: function(d) {
        var e = this.Hba;
        if (e.focus !== d.focus || e.fov !== d.fov || e.aspect !== d.aspect * this.aspect || e.near !== d.near || e.far !== d.far || e.zoom !== d.zoom || e.Eu !== this.Eu) {
            e.focus = d.focus;
            e.fov = d.fov;
            e.aspect = d.aspect * this.aspect;
            e.near = d.near;
            e.far = d.far;
            e.zoom = d.zoom;
            e.Eu = this.Eu;
            var k = d.projectionMatrix.clone()
              , l = e.Eu / 2
              , m = l * e.near / e.focus
              , n = e.near * Math.tan(Tc.Rn * e.fov * .5) / e.zoom;
            JD.elements[12] = -l;
            ID.elements[12] = l;
            l = -n * e.aspect + m;
            var q = n * e.aspect + m;
            k.elements[0] = 2 * e.near / (q - l);
            k.elements[8] = (q + l) / (q - l);
            this.qE.projectionMatrix.copy(k);
            l = -n * e.aspect - m;
            q = n * e.aspect - m;
            k.elements[0] = 2 * e.near / (q - l);
            k.elements[8] = (q + l) / (q - l);
            this.rE.projectionMatrix.copy(k)
        }
        this.qE.H.copy(d.H).multiply(JD);
        this.rE.H.copy(d.H).multiply(ID)
    }
})