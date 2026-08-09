bk();
Zc();
FQ = 0;
HI = class extends hg {
    constructor() {
        super();
        Object.defineProperty(this, "id", {
            value: FQ++
        });
        this.name = "";
        this.usage = qt;
        this.uniforms = []
    }
    add(d) {
        this.uniforms.push(d);
        return this
    }
    remove(d) {
        d = this.uniforms.indexOf(d);
        -1 !== d && this.uniforms.splice(d, 1);
        return this
    }
    iua() {
        this.name = "ViewData"
    }
    sB(d) {
        this.usage = d;
        return this
    }
    dispose() {
        this.dispatchEvent({
            type: "dispose"
        });
        return this
    }
    copy(d) {
        this.name = d.name;
        this.usage = d.usage;
        d = d.uniforms;
        this.uniforms.length = 0;
        for (let e = 0, k = d.length; e < k; e++)
            this.uniforms.push(d[e].clone());
        return this
    }
    clone() {
        return (new this.constructor).copy(this)
    }
}