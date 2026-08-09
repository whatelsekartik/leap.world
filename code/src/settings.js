G8();
Cd = {
    yfa: "assets/audio/aventador_start.mp3",
    zfa: "assets/audio/aventador_start2.mp3",
    DAa: "assets/audio/aventador_accelerating.mp3",
    r_: "assets/audio/blip.mp3",
    j0: "assets/audio/countdown.mp3",
    chaching: "assets/audio/chaching.mp3",
    mla: "assets/audio/pistol_shoot.mp3",
    lta: "assets/audio/rpg_shot.mp3",
    oO: "assets/audio/booooom.mp3",
    j1: "assets/audio/big_explosion.mp3",
    M_: "assets/audio/car_old_door_open.mp3",
    sga: "assets/audio/car_old_door_close.mp3",
    Npa: "assets/audio/diamond_tunes-beat-blend-the-light-logo-intro-180002.mp3",
    rga: "assets/audio/car_crash.mp3",
    Yfa: "assets/audio/brown_noise.mp3",
    nxa: "assets/audio/window_smash.mp3",
    V2: "assets/audio/impact_hood.mp3",
    Uu: "assets/audio/hitmark.mp3",
    Aoa: "assets/audio/metal_hit_1.mp3",
    Boa: "assets/audio/metal_hit_2.mp3",
    Coa: "assets/audio/metal_hit_3.mp3",
    Msa: "assets/audio/ricochet1.mp3",
    Nsa: "assets/audio/ricochet2.mp3",
    Osa: "assets/audio/ricochet3.mp3",
    Psa: "assets/audio/ricochet4.mp3",
    Qsa: "assets/audio/ricochet5.mp3",
    Rsa: "assets/audio/ricochet-deaf1.mp3",
    Ssa: "assets/audio/ricochet-deaf2.mp3",
    Tsa: "assets/audio/ricochet-deaf3.mp3",
    Usa: "assets/audio/ricochet-deaf4.mp3",
    Vsa: "assets/audio/ricochet-deaf5.mp3",
    Wua: "assets/audio/shout.mp3",
    Cla: "assets/audio/human_car_hit.mp3",
    bka: "assets/audio/footsteps_dirt_run_1.mp3"
};
Jc = {
    gameName: "Bad.City",
    bE: wo().bE,
    directServer: null,
    Be: "dev",
    debug: !0,
    showChat: !0,
    showHealthbars: !0,
    showAmmo: !0,
    showLevel: !0,
    showPointerLockButton: !0,
    showHelpButton: !0,
    Tq: "./ammo.wasm.js",
    eR: "/assets/scripts/ammoworker.js",
    lIa: "assets/scripts/trafficWorker.js",
    Uva: "bundle.js",
    Pva: "/assets/scripts/texcoderWorker.js",
    IEa: "assets/scripts/mathsWorker.js",
    rqa: "assets/scripts/pathfinderWorker.js",
    modelsPath: wo().modelsPath,
    hI: wo().hI,
    Wq: wo().Wq,
    FJ: wo().FJ,
    GJ: wo().GJ,
    tBa: !1,
    fullscreen: !1,
    uH: !1,
    WD: !0,
    alpha: !1,
    p6: 2,
    fja: !1,
    qz: !0,
    noGunsMode: !1,
    physicsEnabled: !0,
    iva: !0,
    jDa: "Canvas",
    Qha: "Sandbox",
    $Ha: !0,
    terrain: {
        width: 2446,
        depth: 2446,
        height: 500
    },
    la: {
        name: "terrainGrid",
        wf: 2446,
        vf: 2446,
        Ob: 513,
        te: 513,
        Nb: 14,
        ZBa: 14,
        cd: 9,
        FB: 1025,
        EB: 1025,
        cr: 2e3
    },
    re: {
        name: "roadsGrid",
        wf: 1223,
        vf: 1223,
        Ob: 250,
        te: 250,
        Nb: 15,
        cr: 500,
        cd: 4
    },
    gra: [{
        Uv: .5,
        ns: 0,
        jf: 0,
        $e: 0
    }, {
        Uv: .5,
        ns: 0,
        jf: 0,
        $e: 0
    }, {
        Uv: .8,
        ns: 0,
        jf: 1,
        $e: 1
    }, {
        Uv: 1,
        ns: 1,
        $e: 1,
        jf: 1
    }, {
        Uv: 1,
        ns: 2,
        csa: 100,
        $e: 1,
        jf: 1
    }, {
        Uv: 2,
        ns: 2,
        $e: 1,
        csa: 30,
        jf: 2,
        Pua: 2048,
        Oua: 2048
    }],
    assets: [{
        type: "object",
        modelClass: "hardcoded",
        physics: {
            mass: 0
        }
    }, {
        type: "object",
        modelClass: "missing",
        content: {
            src: "missing.json",
            body: "QM_Cube.001"
        },
        physics: {
            mass: 0
        }
    }, {
        type: "object",
        modelClass: "moneybag",
        content: {
            src: "e0b020163fb3472eacef6691-model.glb",
            body: "Bag02_Lod2"
        },
        physics: {
            enable: !1
        }
    }, {
        type: "object",
        modelClass: "vest",
        content: {
            src: "825289e68ee288d9353bca57-model.glb",
            body: "Flak_Jacket_m1_export"
        },
        physics: {
            enable: !1
        }
    }, {
        type: "object",
        modelClass: "signals",
        content: {
            src: "lampPosts.tjs.sea",
            body: "signals"
        },
        physics: {
            mass: 0
        }
    }, {
        type: "object",
        modelClass: "blockA",
        content: {
            src: "blockA.tjs.sea",
            body: "pavement",
            bodyPhysics: "all"
        },
        physics: {
            enable: !0,
            mass: 0
        }
    }, {
        type: "object",
        modelClass: "wall",
        content: {
            src: "wall.tjs.sea",
            body: "wall",
            bodyPhysics: "wall"
        },
        physics: {
            enable: !0,
            mass: 0
        },
        eQ: {
            0: {
                repeat: {
                    x: 10,
                    y: 1
                }
            }
        }
    }, {
        type: "object",
        name: "Piece of fence",
        Au: !0,
        modelClass: "fence",
        content: {
            src: "high_street.tjs.sea",
            body: "polySurface974"
        },
        physics: {
            enable: !1,
            mass: 0
        }
    }, {
        type: "object",
        name: "Garage gate",
        Au: !0,
        modelClass: "garage_gate",
        content: {
            src: "high_street.tjs.sea",
            body: "polySurface285",
            bodyPhysics: "polySurface285"
        },
        physics: {
            enable: !0,
            mass: 1e3
        }
    }, {
        type: "object",
        name: "Bin big",
        Au: !0,
        modelClass: "bin_big",
        content: {
            src: "high_street.tjs.sea",
            body: "polySurface1015",
            bodyPhysics: "polySurface1015"
        },
        physics: {
            enable: !0,
            mass: 200
        }
    }, {
        type: "object",
        name: "Bin small",
        Au: !0,
        modelClass: "bin_small",
        content: {
            src: "high_street.tjs.sea",
            body: "polySurface78",
            bodyPhysics: "polySurface78"
        },
        physics: {
            enable: !0,
            mass: 20
        }
    }, {
        type: "object",
        name: "Hydrant",
        Au: !0,
        modelClass: "hydrant",
        content: {
            src: "high_street.tjs.sea",
            body: "polySurface47",
            bodyPhysics: "polySurface47"
        },
        physics: {
            enable: !0,
            mass: 200
        }
    }, {
        type: "object",
        name: "Pilar",
        Au: !0,
        modelClass: "pilar",
        content: {
            src: "pilar.tjs.sea",
            body: "Cylinder001",
            bodyPhysics: "Cylinder001"
        },
        physics: {
            enable: !0,
            mass: 8e3
        }
    }, {
        type: "object",
        modelClass: "petrol_station",
        content: {
            src: "petrol_station.tjs.sea",
            body: "petrol_station",
            bodyPhysics: "petrol_station_physics"
        },
        physics: {
            enable: !0,
            mass: 0
        }
    }, {
        type: "object",
        modelClass: "jump",
        content: {
            src: "petrol_station.tjs.sea",
            body: "jump",
            bodyPhysics: "jump"
        },
        physics: {
            enable: !0,
            mass: 0
        }
    }, {
        type: "object",
        modelClass: "hotel",
        content: {
            src: "hotel.tjs.sea",
            body: "hotel",
            bodyPhysics: "hotel_physics"
        },
        physics: {
            enable: !0,
            mass: 0
        }
    }, {
        type: "object",
        modelClass: "kiosk",
        content: {
            src: "kiosk.tjs.sea",
            body: "kiosk",
            bodyPhysics: "kiosk_physics"
        },
        physics: {
            enable: !0,
            mass: 0
        }
    }, {
        type: "object",
        modelClass: "tenement",
        content: {
            src: "tenement.tjs.sea",
            body: "tenement",
            bodyPhysics: "tenement_physics"
        },
        physics: {
            enable: !0,
            mass: 0
        }
    }, {
        type: "object",
        modelClass: "corner_shop",
        content: {
            src: "corner_shop.tjs.sea",
            body: "corner_shop",
            bodyPhysics: "corner_shop_physics"
        },
        physics: {
            enable: !0,
            mass: 0
        }
    }, {
        type: "object3d",
        modelClass: "lampPosts",
        content: {
            src: "lampPosts.tjs.sea",
            body: "lamp_post"
        },
        physics: {
            mass: 0
        }
    }, {
        type: "object",
        modelClass: "garage",
        content: {
            src: "garage.tjs.sea",
            body: "Box451"
        },
        scale: [1.2, 1.2, 1.2],
        physics: {
            enable: !0,
            mass: 0
        }
    }, {
        type: "object",
        modelClass: "Glock",
        content: {
            src: "ce0921fd64103b14-Glock.glb",
            body: "Glock"
        }
    }, {
        type: "object",
        modelClass: "SMG",
        content: {
            src: "e8d99796ac1755bf-gun.glb",
            body: "gun"
        }
    }, {
        type: "object",
        modelClass: "RPG",
        content: {
            src: "03ec4b4a7adc396f-Mesh05.glb",
            body: "Mesh05"
        }
    }, {
        type: "object3d",
        modelClass: "arrow",
        files: {
            D3: "arrow.json"
        }
    }, {
        type: "car",
        modelClass: "aventador",
        name: "Aventador",
        files: {
            D3: "aventadorBodyLow.json",
            Sma: "aventadorWheel.json",
            Rma: "aventadorBodyPhysics.json"
        },
        size: [1, 1, 1],
        mass: 799,
        setting: {
            engine: 2e3,
            stiffness: 70,
            relaxation: 2,
            compression: 2,
            travel: 10,
            force: 8e3,
            frictionSlip: 1.3,
            reslength: .1,
            roll: .15
        },
        wPos: [1.1, -.5, 1.55, 1.9],
        wRot: [0, -90, 0],
        massCenter: [0, .2, 0],
        stopLightPosition: [-.65, .15, -2.43]
    }, {
        type: "car",
        modelClass: "captur",
        name: "captur",
        files: {
            D3: "cars.tjs.sea",
            Sma: "aventadorWheel.json",
            Rma: "aventadorBodyPhysics.json"
        },
        size: [1, 1, 1],
        mass: 600,
        setting: {
            engine: 500,
            stiffness: 70,
            relaxation: 2,
            compression: 2,
            travel: 500,
            force: 4e3,
            frictionSlip: 1.4,
            reslength: .6,
            roll: .7
        },
        massCenter: [0, .4, 0],
        wPos: [1.4, -.6, 1.2, 1.55],
        stopLightPosition: [-.55, 1.1, -2]
    }, {
        type: "car",
        modelClass: "swat",
        name: "swat",
        content: {
            src: "cars.tjs.sea",
            body: "swat",
            bodyPhysics: "swatPhysics",
            wheel: "swatWheel"
        },
        size: [1, 1, 1],
        mass: 1e3,
        setting: {
            engine: 500,
            stiffness: 70,
            relaxation: 2,
            compression: 2,
            travel: 500,
            force: 4e3,
            frictionSlip: 1.4,
            reslength: .6,
            roll: .7
        },
        massCenter: [0, -.3, 0],
        wPos: [1.2, -1.1, 2.05],
        wRot: [0, 0, -90],
        stopLightPosition: [-.65, 0, -2.43]
    }, {
        type: "car",
        modelClass: "comet",
        name: "comet",
        content: {
            src: "cars.tjs.sea",
            body: "Comet.Chassis",
            bodyPhysics: "Comet.Physics",
            wheel: "Comet.Wheel",
            doorFrontLeft: "door_left"
        },
        audio: {
            Cu: "assets/audio/aventador_start2.mp3",
            Ut: "assets/audio/accelerating.mp3",
            OE: "assets/audio/aventador_decelerating.mp3",
            Bu: "assets/audio/aventador_idle.mp3"
        },
        size: [1, 1, 1],
        mass: 700,
        setting: {
            engine: 750,
            stiffness: 30,
            relaxation: 2,
            compression: 2,
            travel: 500,
            force: 4e3,
            frictionSlip: 1.4,
            reslength: .6,
            roll: .7
        },
        massCenter: [0, -.1, 0],
        driverPosition: [.8, -.3, -.3],
        wPos: [1.45, -.15, 2.2, 2.1],
        wRot: [0, 0, -90],
        stopLightPosition: [-1.1, -.15, -3.35],
        headLightPosition: [-1.1, -.1, 3.4]
    }, {
        type: "car",
        modelClass: "cadi",
        name: "cadi",
        content: {
            src: "cadi.tjs.sea",
            body: "cadi_chassis",
            bodyPhysics: "cadi_physics",
            steeringWheel: "steering_wheel",
            wheel: "cadi_wheel",
            doorFrontLeft: "door_left"
        },
        audio: {
            Cu: "assets/audio/aventador_start.mp3",
            Ut: "assets/audio/aventador_accelerating.mp3",
            OE: "assets/audio/aventador_decelerating.mp3",
            Bu: "assets/audio/aventador_idle.mp3"
        },
        size: [.01, .01, .01],
        mass: 801,
        setting: {
            engine: 2500,
            stiffness: 45,
            compression: .8,
            relaxation: 1.3,
            frictionSlip: .8,
            reslength: .5,
            travel: 40,
            force: 3e3,
            roll: .1
        },
        massCenter: [0, -0, 0],
        wPos: [1.3, -.4, 2.4, 2.2],
        wRot: [0, 0, -90],
        stopLightPosition: [-1.2, .2, -3.25],
        headLightPosition: [-1.25, -.1, 3.4]
    }, {
        type: "car",
        modelClass: "heli",
        name: "heli",
        content: {
            src: "heli.tjs.sea",
            body: "heli_chassis",
            bodyPhysics: "heli_physics",
            doorFrontLeft: "door_left"
        },
        audio: {
            Cu: "assets/audio/heli_start.mp3",
            Bu: "assets/audio/heli_idle.mp3"
        },
        size: [.01, .01, .01],
        mass: 801,
        flying: !0,
        vehicleType: "HELI",
        setting: {
            topspeed: 20,
            engine: 800,
            stiffness: 45,
            compression: .6,
            relaxation: .7,
            frictionSlip: .8,
            reslength: .5,
            travel: 40,
            force: 3e3,
            roll: .3
        },
        nWheels: 0,
        massCenter: [0, 0, -1],
        driverPosition: [1, 0, 2.8],
        backPassengerPosition: [1, 0, 1.2],
        wPos: [1.3, -.4, 2.4, 2.2],
        wRot: [0, 0, -90],
        stopLightPosition: [-2.2, .5, -7.5],
        headLightPosition: [-.65, -1.1, 2.43]
    }, {
        type: "car",
        modelClass: "cops",
        name: "cops",
        content: {
            src: "cars.tjs.sea",
            body: "cops",
            bodyPhysics: "copsPhysics",
            wheel: "copsWheel"
        },
        size: [1, 1, 1],
        mass: 750,
        setting: {
            engine: 500,
            stiffness: 70,
            relaxation: 2,
            compression: 2,
            travel: 50,
            force: 4e3,
            frictionSlip: 1.4,
            reslength: .7,
            roll: .7
        },
        massCenter: [0, -.1, 0],
        wPos: [1.4, -.5, 2.3, 1.9],
        wRot: [0, 0, -90],
        stopLightPosition: [-.65, 0, -3.5]
    }, {
        type: "car",
        modelClass: "niva",
        name: "niva",
        content: {
            src: "cars.tjs.sea",
            body: "niva",
            bodyPhysics: "nivaPhysics",
            wheel: "nivaWheel"
        },
        size: [1, 1, 1],
        mass: 650,
        setting: {
            engine: 500,
            stiffness: 70,
            relaxation: 2,
            compression: 2,
            travel: 50,
            force: 4e3,
            frictionSlip: 1.4,
            reslength: .7,
            roll: .7
        },
        massCenter: [0, -.1, 0],
        wPos: [1, -.15, 1.8, 1.5],
        wRot: [0, 0, -90],
        stopLightPosition: [-.65, -.2, -2.3]
    }, {
        type: "car",
        modelClass: "willis",
        name: "willis",
        content: {
            src: "cars.tjs.sea",
            body: "willis",
            bodyPhysics: "willisPhysics",
            wheel: "willisWheel"
        },
        size: [1, 1, 1],
        mass: 740,
        setting: {
            engine: 800,
            stiffness: 30,
            compression: .5,
            relaxation: .5,
            travel: 50,
            force: 4e3,
            frictionSlip: 1.4,
            reslength: .7,
            roll: .7
        },
        massCenter: [0, -.1, 0],
        driverPosition: [.6, -.1, -.6],
        wPos: [1.22, -.25, 1.85, 1.5],
        wRot: [0, 0, -90],
        headLightPosition: [.68, 0, 2.4],
        stopLightPosition: [-.85, -.4, -2.3]
    }, {
        type: "car",
        modelClass: "l2",
        name: "l2",
        content: {
            src: "cars.tjs.sea",
            body: "l2",
            bodyPhysics: "l2Physics",
            wheel: "l2Wheel"
        },
        size: [1, 1, 1],
        mass: 920,
        setting: {
            engine: 808,
            stiffness: 20,
            compression: .4,
            relaxation: .7,
            travel: 50,
            force: 4e3,
            frictionSlip: 1.4,
            reslength: .85,
            roll: .7
        },
        massCenter: [0, -.1, 0],
        wPos: [1.3, -.85, 2.7, 2],
        wRot: [0, 0, -90],
        stopLightPosition: [-1, -.05, -3.6]
    }, {
        type: "car",
        modelClass: "brera",
        name: "brera",
        content: {
            src: "cars.tjs.sea",
            body: "brera2",
            bodyPhysics: "brera2",
            wheel: "breraWheel"
        },
        size: [1, 1, 1],
        mass: 666,
        setting: {
            engine: 500,
            stiffness: 70,
            relaxation: 2,
            compression: 2,
            travel: 50,
            force: 4e3,
            frictionSlip: 1.4,
            reslength: .6,
            roll: .7
        },
        massCenter: [0, -1, 0],
        wPos: [1.2, -1, 1.6],
        wRot: [0, 0, -90],
        stopLightPosition: [-.55, 0, -2]
    }],
    Loa: [{
        name: "Sandbox",
        type: "sandbox",
        assets: [{
            modelClass: "dude"
        }, {
            modelClass: "cadi"
        }, {
            modelClass: "comet"
        }, {
            modelClass: "soldier"
        }, {
            modelClass: "Glock"
        }, {
            modelClass: "heli"
        }, {
            modelClass: "SMG"
        }, {
            modelClass: "RPG"
        }, {
            modelClass: "garage"
        }, {
            modelClass: "jump"
        }, {
            modelClass: "hotel"
        }, {
            modelClass: "kiosk"
        }, {
            modelClass: "petrol_station"
        }],
        pQ: [{
            name: "Sandbox",
            desc: "Click to continue",
            PS: !1,
            players: [],
            dS: []
        }]
    }, {
        name: "TDM",
        type: "sandbox",
        assets: "blockA lampPosts dude cadi soldier Glock SMG wall hotel kiosk corner_shop petrol_station garage".split(" "),
        traffic: !0,
        gwa: {
            width: 1,
            length: 1,
            linemax: 4,
            multiplier: 1,
            gridSize: 32,
            traffic: !1,
            ega: !1,
            DP: !0,
            bva: !0,
            LAa: [[0, -30, -30], [1, 45, 65], [2, 82, -60], [3, 82, 82], [4, -62, -82]]
        },
        pQ: [{
            name: "TEAM DEATH MATCH",
            desc: "Team deathmatch",
            PS: !1,
            players: [],
            dS: [{
                modelClass: "wall",
                type: "object",
                position: {
                    x: 16,
                    y: 10,
                    z: 16
                },
                rotation: {
                    x: 0,
                    y: 0,
                    z: 0
                },
                collider: !0
            }, {
                modelClass: "petrol_station",
                type: "object",
                position: {
                    x: -30,
                    y: 10,
                    z: 50
                },
                rotation: {
                    x: 0,
                    y: 0,
                    z: 0
                },
                collider: !0
            }, {
                modelClass: "jump",
                type: "object",
                position: {
                    x: -30,
                    y: 10,
                    z: 80
                },
                rotation: {
                    x: 0,
                    y: 0,
                    z: 0
                },
                collider: !0
            }, {
                modelClass: "hotel",
                type: "object",
                position: {
                    x: -70,
                    y: 10,
                    z: 60
                },
                rotation: {
                    x: 0,
                    y: 0,
                    z: 0
                },
                collider: !0
            }, {
                modelClass: "kiosk",
                type: "object",
                position: {
                    x: -70,
                    y: 10,
                    z: -7
                },
                rotation: {
                    x: 0,
                    y: 0,
                    z: 0
                },
                collider: !0
            }, {
                modelClass: "kiosk",
                type: "object",
                position: {
                    x: 128,
                    y: 10,
                    z: -55
                },
                rotation: {
                    x: 0,
                    y: Math.PI / 2,
                    z: 0
                },
                collider: !0
            }, {
                modelClass: "kiosk",
                type: "object",
                position: {
                    x: 128,
                    y: 10,
                    z: 90
                },
                rotation: {
                    x: 0,
                    y: Math.PI / 2,
                    z: 0
                },
                collider: !0
            }, {
                modelClass: "kiosk",
                type: "object",
                position: {
                    x: -132,
                    y: 10,
                    z: 90
                },
                rotation: {
                    x: 0,
                    y: Math.PI,
                    z: 0
                },
                collider: !0
            }, {
                modelClass: "corner_shop",
                type: "object",
                position: {
                    x: 45,
                    y: 10,
                    z: -11
                },
                rotation: {
                    x: 0,
                    y: 0,
                    z: 0
                },
                collider: !0
            }, {
                modelClass: "corner_shop",
                type: "object",
                position: {
                    x: -83,
                    y: 10,
                    z: -83
                },
                rotation: {
                    x: 0,
                    y: 1.5 * Math.PI,
                    z: 0
                },
                collider: !0
            }]
        }]
    }, {
        name: "Editor",
        type: "editor",
        assets: "dude soldier Glock SMG aventador cadi".split(" "),
        Au: {
            name: "boneEditor",
            aCa: [{
                name: "boneRotation",
                title: "Rotation",
                items: [{
                    name: "boneName",
                    value: "Bone.Thigh.L",
                    list: "Bone.Hips Bone.Chest Bone.Arm.L Bone.Forearm.L Bone.Thigh.L Bone.Tibia.L".split(" ")
                }, {
                    name: "x",
                    value: 0,
                    min: -3.1,
                    max: 3
                }, {
                    name: "y",
                    value: 0,
                    min: -3.1,
                    max: 3
                }, {
                    name: "z",
                    value: 0,
                    min: -3.1,
                    max: 3
                }]
            }],
            items: [{
                name: "notActive",
                value: 'click above "Rotation"'
            }, {
                name: "empty1",
                value: 0,
                min: -3.1,
                max: 3
            }, {
                name: "empty2",
                value: 0,
                min: -3.1,
                max: 3
            }, {
                name: "empty3",
                value: 0,
                min: -3.1,
                max: 3
            }]
        },
        pQ: [{
            name: "Editor",
            desc: "Check what the fuck is happening with all these bones",
            PS: !1,
            players: [],
            dS: [{
                modelClass: "soldier",
                type: "player",
                position: {
                    x: 18,
                    y: 9.9,
                    z: 40
                },
                rotation: {
                    x: 0,
                    y: 0,
                    z: 0
                }
            }, {
                modelClass: "dude",
                type: "player",
                position: {
                    x: 20,
                    y: 9.9,
                    z: 40
                },
                rotation: {
                    x: 0,
                    y: 0,
                    z: 0
                }
            }]
        }]
    }, {
        name: "City",
        type: "sandbox",
        traffic: !0,
        gwa: {
            width: 3,
            length: 3,
            linemax: 4,
            multiplier: 1,
            gridSize: 32,
            traffic: !1,
            ega: !0,
            DP: !1,
            bva: !0,
            WAa: 40
        },
        assets: [{
            modelClass: "dude"
        }, {
            modelClass: "blockA"
        }, {
            modelClass: "aventador"
        }, {
            modelClass: "cadi"
        }, {
            modelClass: "lampPosts"
        }, {
            modelClass: "swat"
        }, {
            modelClass: "soldier"
        }, {
            modelClass: "Glock"
        }, {
            modelClass: "SMG"
        }, {
            modelClass: "RPG"
        }, {
            modelClass: "hotel"
        }, {
            modelClass: "heli"
        }, {
            modelClass: "kiosk"
        }, {
            modelClass: "corner_shop"
        }, {
            modelClass: "petrol_station"
        }],
        pQ: [{
            Ls: 1e3,
            name: "Mission 1: Warmup",
            desc: "Explore the city and shoot hostile players",
            PS: !1,
            players: [],
            dS: [{
                modelClass: "petrol_station",
                type: "object",
                position: {
                    x: -30,
                    y: 10,
                    z: 50
                },
                rotation: {
                    x: 0,
                    y: 0,
                    z: 0
                },
                collider: !0
            }, {
                modelClass: "jump",
                type: "object",
                position: {
                    x: -30,
                    y: 10,
                    z: 80
                },
                rotation: {
                    x: 0,
                    y: 0,
                    z: 0
                },
                collider: !0
            }, {
                modelClass: "hotel",
                type: "object",
                position: {
                    x: -70,
                    y: 10,
                    z: 60
                },
                rotation: {
                    x: 0,
                    y: 0,
                    z: 0
                },
                collider: !0
            }, {
                modelClass: "kiosk",
                type: "object",
                position: {
                    x: -70,
                    y: 10,
                    z: -7
                },
                rotation: {
                    x: 0,
                    y: 0,
                    z: 0
                },
                collider: !0
            }, {
                modelClass: "kiosk",
                type: "object",
                position: {
                    x: 121,
                    y: 10,
                    z: -55
                },
                rotation: {
                    x: 0,
                    y: Math.PI / 2,
                    z: 0
                },
                collider: !0
            }, {
                modelClass: "kiosk",
                type: "object",
                position: {
                    x: 121,
                    y: 10,
                    z: 90
                },
                rotation: {
                    x: 0,
                    y: Math.PI / 2,
                    z: 0
                },
                collider: !0
            }, {
                modelClass: "kiosk",
                type: "object",
                position: {
                    x: -132,
                    y: 10,
                    z: 90
                },
                rotation: {
                    x: 0,
                    y: Math.PI,
                    z: 0
                },
                collider: !0
            }, {
                modelClass: "corner_shop",
                type: "object",
                position: {
                    x: 45,
                    y: 10,
                    z: -11
                },
                rotation: {
                    x: 0,
                    y: 0,
                    z: 0
                },
                collider: !0
            }, {
                modelClass: "corner_shop",
                type: "object",
                position: {
                    x: -83,
                    y: 10,
                    z: -83
                },
                rotation: {
                    x: 0,
                    y: 1.5 * Math.PI,
                    z: 0
                },
                collider: !0
            }]
        }]
    }, {
        name: "Viewer",
        type: "viewer",
        traffic: !1,
        assets: []
    }],
    radio: {
        SHa: [{
            name: "Hell music",
            tracks: [{
                artist: "The man",
                title: "Titled it is",
                file: "music.mp3"
            }]
        }]
    },
    Le: Cd,
    textures: [{
        name: "lensFlare",
        file: "assets/images/lensflare.webp",
        preload: !0
    }, {
        name: "lensFlare2",
        file: "assets/images/lensflare2.webp",
        preload: !0
    }, {
        name: "lensFlare3",
        file: "assets/images/lensflare3.webp",
        preload: !0
    }, {
        name: "muzzlePistol1",
        file: "assets/images/muzzlePistol1.webp",
        preload: !0
    }, {
        name: "smokeCloud",
        file: "assets/images/Smoke-Element.webp",
        preload: !0
    }, {
        name: "waternormals",
        file: "assets/images/waternormals.webp",
        preload: !0
    }, {
        name: "spark",
        file: "assets/images/sparkI2.webp",
        preload: !0
    }, {
        name: "explosion",
        file: "assets/images/explosion.webp",
        preload: !0
    }, {
        name: "bullethole",
        file: "assets/images/bullethole.webp",
        preload: !0
    }, {
        name: "bulletholeGlass",
        file: "assets/images/bullethole_glass.webp",
        preload: !0
    }, {
        name: "grass",
        file: "assets/images/grass.webp",
        preload: !0
    }, {
        name: "dark_grass",
        file: "assets/images/terrain_dark_grass_diffuse.webp",
        preload: !0
    }, {
        name: "dark_grass_roughness",
        file: "assets/images/terrain_dark_grass_roughness.webp",
        preload: !0
    }, {
        name: "sand",
        file: "assets/images/sand.webp",
        preload: !0
    }, {
        name: "stone",
        file: "assets/images/stone.webp",
        preload: !0
    }, {
        name: "snow",
        file: "assets/images/snow.webp",
        preload: !0
    }, {
        name: "mud",
        file: "assets/images/mud.webp",
        preload: !0
    }, {
        name: "concrete",
        file: "assets/images/concrete.webp",
        preload: !0
    }],
    hva: {},
    xb: {
        normalWalk: {
            fileName: "walk.bin",
            Fe: !0
        },
        strafeLeft: {
            fileName: "walk_strafe_right.bin",
            Fe: !0,
            nh: !0,
            ki: !0
        },
        strafeRight: {
            fileName: "walk_strafe_right.bin",
            Fe: !0,
            nh: !0
        },
        runStrafeLeft: {
            fileName: "pistol_strafe.bin",
            Fe: !0,
            nh: !0,
            ki: !0,
            speed: 1.5
        },
        runStrafeRight: {
            fileName: "pistol_strafe.bin",
            Fe: !0,
            nh: !0,
            speed: 1.5
        },
        walkBackward: {
            fileName: "pistol_walk_backward.bin",
            Fe: !0,
            nh: !0,
            speed: 1.5
        },
        running: {
            fileName: "running_inPlace.bin",
            Fe: !0,
            gb: {
                file: wJ(Cd, Cd.bka),
                e1: 10,
                b_: null,
                E1: -2
            }
        },
        enteringCar: {
            fileName: "entering_car.bin",
            speed: 1.7,
            nh: !0
        },
        enteringCarMirrored: {
            fileName: "entering_car.bin",
            speed: 1.7,
            nh: !0,
            ki: !0
        },
        driving: {
            fileName: "driving.bin",
            Fe: !0,
            nh: !0
        },
        pistolAim: {
            fileName: "pistol_aim.bin",
            Fe: !0
        },
        breathingIdle: {
            fileName: "breathing_idle.bin",
            Fe: !0
        },
        hangingIdle: {
            fileName: "hanging_idle.bin",
            Fe: !0
        },
        exitingCar: {
            fileName: "exiting_car.bin",
            speed: 1.6,
            nh: !0
        },
        exitingCarMirrored: {
            fileName: "exiting_car.bin",
            speed: 1.6,
            nh: !0,
            ki: !0
        },
        jump: {
            fileName: "jump.bin",
            speed: 1.7,
            start: 20
        },
        punch: {
            fileName: "punching.bin",
            speed: 1.7
        },
        zombie_attack: {
            fileName: "zombie_attack.bin",
            speed: 1.7
        },
        zombie_walk: {
            fileName: "zombie_walk.bin",
            Fe: !0,
            speed: 1.7
        }
    }
};
Jc.un = VR