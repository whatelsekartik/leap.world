hk();
sR();
je();
tm.prototype = Object.assign(Object.create(jf.prototype), {
    constructor: tm,
    sP: !0,
    copy: function(d) {
        jf.prototype.copy.call(this, d);
        this.target = d.target.clone();
        this.shadow = d.shadow.clone();
        return this
    }
})