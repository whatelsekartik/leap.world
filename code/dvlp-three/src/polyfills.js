void 0 === Number.EPSILON && (Number.EPSILON = 2220446049250313e-31);
void 0 === Number.isInteger && (Number.isInteger = function(d) {
    return "number" === typeof d && isFinite(d) && Math.floor(d) === d
}
);
void 0 === Math.sign && (Math.sign = function(d) {
    return d < 0 ? -1 : d > 0 ? 1 : +d
}
);
"name"in Function.prototype === !1 && Object.defineProperty(Function.prototype, "name", {
    get: function() {
        return this.toString().match(/^\s*function\s*([^\(\s]*)/)[1]
    }
});
void 0 === Object.assign && (Object.assign = function(d) {
    if (void 0 === d || null === d)
        throw new TypeError("Cannot convert undefined or null to object");
    var e = Object(d);
    for (let k = 1; k < arguments.length; k++) {
        let l = arguments[k];
        if (void 0 !== l && null !== l)
            for (var m in l)
                Object.prototype.hasOwnProperty.call(l, m) && (e[m] = l[m])
    }
    return e
}
)