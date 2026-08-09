bm.prototype.clone = function() {
    return new bm(void 0 === this.value.clone ? this.value : this.value.clone())
}