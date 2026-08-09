oc();
Ac();
Lj = !1;
QJ = 0;
xo = [];
Am = 20;
si = 4;
SJ = "\n#include <common>\nflat out lowp vec2 sizeAM;\nflat out lowp vec2 offsetAM;\n";
TJ = "\n#include <common>\nflat in lowp vec2 sizeAM;\nflat in lowp vec2 offsetAM;\nlowp vec2 uvS;\n";
UJ = "\n  #ifdef USE_MAP\n      uvS = offsetAM + mod(vUv - offsetAM, sizeAM); // * scaleAM\n\n    vec4 texelColor = texture2D( map, uvS );\n    texelColor = mapTexelToLinear( texelColor );\n    diffuseColor *= texelColor;\n\n  #endif\n";
VJ = "\nfloat roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n  #ifdef USE_MAP\n    vec4 texelRoughness = texture2D( roughnessMap, uvS );\n  #else\n    vec4 texelRoughness = texture2D( roughnessMap, vUv );\n  #endif\n  roughnessFactor *= texelRoughness.g;\n#endif\n";
WJ = (BigInt(1) << BigInt(255)) - BigInt(1)