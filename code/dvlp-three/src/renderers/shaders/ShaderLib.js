Kw();
dp();
Gd();
Oc();
ds();
Rd();
Qf();
ji = {
    basic: {
        uniforms: Vf([zc.common, zc.jI, zc.jz, zc.aomap, zc.lightmap, zc.fog]),
        vertexShader: sd.meshbasic_vert,
        fragmentShader: sd.meshbasic_frag
    },
    lambert: {
        uniforms: Vf([zc.common, zc.jI, zc.jz, zc.aomap, zc.lightmap, zc.emissivemap, zc.fog, zc.lights, {
            emissive: {
                value: new tc(0)
            }
        }]),
        vertexShader: sd.meshlambert_vert,
        fragmentShader: sd.meshlambert_frag
    },
    phong: {
        uniforms: Vf([zc.common, zc.jI, zc.jz, zc.aomap, zc.lightmap, zc.emissivemap, zc.bumpmap, zc.normalmap, zc.displacementmap, zc.roughnessmap, zc.fog, zc.lights, {
            emissive: {
                value: new tc(0)
            },
            specular: {
                value: new tc(1118481)
            },
            shininess: {
                value: 30
            }
        }]),
        vertexShader: sd.meshphong_vert,
        fragmentShader: sd.meshphong_frag
    },
    standard: {
        uniforms: Vf([zc.common, zc.jz, zc.aomap, zc.lightmap, zc.emissivemap, zc.bumpmap, zc.normalmap, zc.displacementmap, zc.roughnessmap, zc.metalnessmap, zc.fog, zc.lights, {
            emissive: {
                value: new tc(0)
            },
            roughness: {
                value: 1
            },
            metalness: {
                value: 0
            },
            envMapIntensity: {
                value: 1
            }
        }]),
        vertexShader: sd.meshphysical_vert,
        fragmentShader: sd.meshphysical_frag
    },
    toon: {
        uniforms: Vf([zc.common, zc.jI, zc.aomap, zc.lightmap, zc.emissivemap, zc.bumpmap, zc.normalmap, zc.displacementmap, zc.dla, zc.fog, zc.lights, {
            emissive: {
                value: new tc(0)
            },
            specular: {
                value: new tc(1118481)
            },
            shininess: {
                value: 30
            }
        }]),
        vertexShader: sd.meshtoon_vert,
        fragmentShader: sd.meshtoon_frag
    },
    matcap: {
        uniforms: Vf([zc.common, zc.bumpmap, zc.normalmap, zc.displacementmap, zc.fog, {
            matcap: {
                value: null
            }
        }]),
        vertexShader: sd.meshmatcap_vert,
        fragmentShader: sd.meshmatcap_frag
    },
    points: {
        uniforms: Vf([zc.points, zc.fog]),
        vertexShader: sd.points_vert,
        fragmentShader: sd.points_frag
    },
    dashed: {
        uniforms: Vf([zc.common, zc.fog, {
            scale: {
                value: 1
            },
            dashSize: {
                value: 1
            },
            totalSize: {
                value: 2
            }
        }]),
        vertexShader: sd.linedashed_vert,
        fragmentShader: sd.linedashed_frag
    },
    depth: {
        uniforms: Vf([zc.common, zc.displacementmap]),
        vertexShader: sd.depth_vert,
        fragmentShader: sd.depth_frag
    },
    normal: {
        uniforms: Vf([zc.common, zc.bumpmap, zc.normalmap, zc.displacementmap, {
            opacity: {
                value: 1
            }
        }]),
        vertexShader: sd.normal_vert,
        fragmentShader: sd.normal_frag
    },
    sprite: {
        uniforms: Vf([zc.sprite, zc.fog]),
        vertexShader: sd.sprite_vert,
        fragmentShader: sd.sprite_frag
    },
    background: {
        uniforms: Vf([zc.common, {
            uvTransform: {
                value: new Oe
            },
            t2D: {
                value: null
            }
        }]),
        vertexShader: sd.background_vert,
        fragmentShader: sd.background_frag
    },
    cube: {
        uniforms: Vf([zc.common, zc.jz, {
            opacity: {
                value: 1
            }
        }]),
        vertexShader: sd.cube_vert,
        fragmentShader: sd.cube_frag
    },
    equirect: {
        uniforms: {
            tEquirect: {
                value: null
            }
        },
        vertexShader: sd.equirect_vert,
        fragmentShader: sd.equirect_frag
    },
    distanceRGBA: {
        uniforms: Vf([zc.common, zc.displacementmap, {
            referencePosition: {
                value: new pa
            },
            nearDistance: {
                value: 1
            },
            farDistance: {
                value: 1e3
            }
        }]),
        vertexShader: sd.distanceRGBA_vert,
        fragmentShader: sd.distanceRGBA_frag
    },
    shadow: {
        uniforms: Vf([zc.lights, zc.fog, {
            color: {
                value: new tc(0)
            },
            opacity: {
                value: 1
            }
        }]),
        vertexShader: sd.shadow_vert,
        fragmentShader: sd.shadow_frag
    }
};
ji.physical = {
    uniforms: Vf([ji.standard.uniforms, {
        clearcoat: {
            value: 0
        },
        clearcoatMap: {
            value: null
        },
        clearcoatRoughness: {
            value: 0
        },
        clearcoatRoughnessMap: {
            value: null
        },
        clearcoatNormalScale: {
            value: new Cb(1,1)
        },
        clearcoatNormalMap: {
            value: null
        },
        sheen: {
            value: new tc(0)
        },
        transparency: {
            value: 0
        }
    }]),
    vertexShader: sd.meshphysical_vert,
    fragmentShader: sd.meshphysical_frag
}