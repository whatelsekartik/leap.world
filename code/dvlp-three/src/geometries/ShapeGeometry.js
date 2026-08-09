wf();
Hd();
wd();
Pw();
Gq.prototype = Object.create(td.prototype);
Gq.prototype.constructor = Gq;
Gq.prototype.toJSON = function() {
    var d = td.prototype.toJSON.call(this);
    return RI(this.parameters.shapes, d)
}
;
ko.prototype = Object.create(qc.prototype);
ko.prototype.constructor = ko;
ko.prototype.toJSON = function() {
    var d = qc.prototype.toJSON.call(this);
    return RI(this.parameters.shapes, d)
}