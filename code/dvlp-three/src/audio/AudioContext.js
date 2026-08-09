kA = {
    getContext: function() {
        void 0 === cx && (cx = new (window.AudioContext || window.webkitAudioContext));
        return cx
    },
    NGa: function(d) {
        cx = d
    }
}