Ac();
oc();
SR();
kf = {
    width: 0,
    height: 0,
    qs: 0,
    ps: 0
};
oJ = "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW";
ym = new pa;
pJ = new pa;
mp = {
    Hips: "Bone.Hips",
    LowerBack: "Bone.Abs",
    Spine: "Bone.Chest",
    Spine1: "Bone.Neck",
    Neck1: "Bone.Neck1",
    Neck2: "Bone.Neck2",
    Spine2: "Bone.Spine2",
    Head: "Bone.Head",
    LeftCollar: "Bone.Shoulder.L",
    RightCollar: "Bone.Shoulder.R",
    LeftArm: "Bone.Arm.L",
    LeftShoulder: "Bone.Shoulder.L",
    RightArm: "Bone.Arm.R",
    RightShoulder: "Bone.Shoulder.R",
    LeftLowArm: "Bone.Forearm.L",
    LeftForeArm: "Bone.Forearm.L",
    RightLowArm: "Bone.Forearm.R",
    RightForeArm: "Bone.Forearm.R",
    LeftHand: "Bone.Hand.L",
    RightHand: "Bone.Hand.R",
    LeftFoot: "Bone.Foot.L",
    RightFoot: "Bone.Foot.R",
    LeftUpLeg: "Bone.Thigh.L",
    RightUpLeg: "Bone.Thigh.R",
    LeftLeg: "Bone.Tibia.L",
    RightLeg: "Bone.Tibia.R",
    RightToe: "Right.Toe",
    LeftToe: "Left.Toe"
};
qJ = Object.keys(mp).reduce( (d, e) => {
    d[mp[e]] = e;
    d[mp[e].replaceAll(".", "")] = e;
    return d
}
, {});
Gu = {
    hip: "Hips",
    abdomenUpper: "Spine",
    chest: "Spine1",
    chestUpper: "Spine2",
    spine1: "Spine",
    spine2: "Spine2",
    neck: "Neck",
    neckLower: "Neck1",
    neckUpper: "Neck2",
    neck1: "Neck1",
    neck2: "Neck2",
    head: "Head",
    lCollar: "LeftCollar",
    rCollar: "RightCollar",
    lShoulder: "LeftCollar",
    rShoulder: "RightCollar",
    lShldr: "LeftShoulder",
    lShldrBend: "LeftArm",
    lUpperarm: "LeftArm",
    rShldr: "RightShoulder",
    rShldrBend: "RightArm",
    rUpperarm: "RightArm",
    lForearmBend: "LeftForeArm",
    lForeArm: "LeftForeArm",
    rForeArm: "RightForeArm",
    lForearm: "LeftForeArm",
    rForearm: "RightForeArm",
    rForearmBend: "RightForeArm",
    lHand: "LeftHand",
    rHand: "RightHand",
    lFoot: "LeftFoot",
    rFoot: "RightFoot",
    lThigh: "LeftUpLeg",
    lThighBend: "LeftUpLeg",
    rThigh: "RightUpLeg",
    rThighBend: "RightUpLeg",
    lShin: "LeftLeg",
    rShin: "RightLeg",
    RightHip: "RightUpLeg",
    LeftHip: "LeftUpLeg",
    RightKnee: "RightLowLeg",
    LeftKnee: "LeftLowLeg",
    RightAnkle: "RightFoot",
    LeftAnkle: "LeftFoot",
    RightShoulder: "RightShoulder",
    LeftShoulder: "LeftShoulder",
    RightElbow: "RightForeArm",
    LeftElbow: "LeftForeArm",
    RightWrist: "RightHand",
    LeftWrist: "LeftHand",
    rcollar: "RightCollar",
    lcollar: "LeftCollar",
    RightCollar: "RightArm",
    LeftCollar: "LeftArm",
    rtoes: "RightToe",
    ltoes: "LeftToe",
    upperback: "Spine1"
};
new pa;
new pa;
new pa;
new pa;
new pa;
new pa;
new pa;
new pa;
new pa;
new pa;
new pa;
new pa;
new fc;
new pa(10,10,10);
new pa(10,10,10);
(function() {
    var d = new Float32Array(1)
      , e = new Int32Array(d.buffer);
    return function(k) {
        d[0] = k;
        k = e[0];
        var l = k >> 16 & 32768
          , m = k >> 12 & 2047
          , n = k >> 23 & 255;
        return n < 103 ? l : n > 142 ? 31744 | l | ((255 == n ? 0 : 1) && 8388607 & k) : n < 113 ? (m |= 2048,
        l | (m >> 114 - n) + (m >> 113 - n & 1)) : (l | n - 112 << 10 | m >> 1) + (1 & m)
    }
}
)();
aE = "undefined" !== typeof Float16Array ? function(d) {
    return new Uint16Array(new Float16Array(d).buffer)
}
: function(d) {
    var e = new Int32Array(d.buffer)
      , k = new Uint16Array(d.length)
      , l = 0;
    for (d = d.length; l < d; l++) {
        var m = e[l]
          , n = m >> 16 & 32768
          , q = m >> 12 & 2047
          , E = m >> 23 & 255;
        E < 103 || (E > 142 ? (n |= 31744,
        n |= (255 == E ? 0 : 1) && 8388607 & m) : E < 113 ? (q |= 2048,
        n |= (q >> 114 - E) + (q >> 113 - E & 1)) : (n |= E - 112 << 10 | q >> 1,
        n += 1 & q));
        k[l] = n
    }
    return k
}
;
tf.resolve = function(d) {
    return d instanceof tf ? d : d && "function" === typeof d.then ? new tf( (e, k) => d.then(e, k)) : new tf(e => e(d))
}
;
tf.reject = function(d) {
    return new tf( (e, k) => k(d))
}
;
tf.all = function(d) {
    return new tf( (e, k) => {
        var l = []
          , m = 0
          , n = !1;
        if (0 === d.length)
            return e([]);
        d.forEach( (q, E) => {
            q = tf.resolve(q);
            q.mG ? (l[E] = q.value,
            m++,
            m !== d.length || n || queueMicrotask( () => {
                n = !0;
                e(l)
            }
            )) : q.lG ? n || (n = !0,
            k(q.error)) : q.then(F => {
                l[E] = F;
                m++;
                m !== d.length || n || (n = !0,
                e(l))
            }
            , F => {
                n || (n = !0,
                k(F))
            }
            )
        }
        )
    }
    )
}
;
tf.race = function(d) {
    return new tf( (e, k) => {
        var l = !1;
        0 !== d.length && d.forEach(m => {
            var n = tf.resolve(m);
            n.mG ? l || (l = !0,
            queueMicrotask( () => e(n.value))) : n.lG ? l || (l = !0,
            k(n.error)) : n.then(q => {
                l || (l = !0,
                e(q))
            }
            , q => {
                l || (l = !0,
                k(q))
            }
            )
        }
        )
    }
    )
}