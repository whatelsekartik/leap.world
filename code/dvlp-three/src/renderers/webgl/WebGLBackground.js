Zc();
Iw();
VC();
$r();
Rd();
Eg();
Kw();
Lw();
dp();
sd.envmap_fragment = "\n#ifdef USE_ENVMAP\n\n\t#ifdef ENV_WORLDPOS\n\n\t\tvec3 cameraToFrag;\n\n\t\tif ( isOrthographic ) {\n\n\t\t\tcameraToFrag = normalize( vec3( - viewMatrix3[ 0 ][ 2 ], - viewMatrix3[ 1 ][ 2 ], - viewMatrix3[ 2 ][ 2 ] ) );\n\n\t\t} else {\n\n\t\t\tcameraToFrag = normalize( vWorldPosition - cameraPosition );\n\n\t\t}\n\n\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix3 );\n\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\n\t\t\tvec3 reflectVec = reflect( cameraToFrag, worldNormal );\n\n\t\t#else\n\n\t\t\tvec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n\n\t\t#endif\n\n\t#else\n\n\t\tvec3 reflectVec = vReflect;\n\n\t#endif\n\n\tvec3 rDir = normalize( reflectVec );\n\tfloat sy = rDir.y;\n\tfloat sqrtYMix = 1. / inversesqrt(abs(sy));\n\tvec3 bluetopCol = vec3(0.0, 0.025, 0.154);\n\tvec3 horizonCol = vec3(0.1, 0.18, 0.2996);\n\tvec3 groundCol = vec3(0.1, 0.03, 0.01);\n\tvec3 col = mix( horizonCol, sy > 0.0 ? bluetopCol : groundCol, sqrtYMix );\n\tvec4 envColor = vec4(col, 1.0);\n\n\t#ifdef ENVMAP_BLENDING_MULTIPLY\n\n\t\toutgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n\n\t#elif defined( ENVMAP_BLENDING_MIX )\n\n\t\toutgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n\n\t#elif defined( ENVMAP_BLENDING_ADD )\n\n\t\toutgoingLight += envColor.xyz * specularStrength * reflectivity;\n\n\t#endif\n\n#endif\n"