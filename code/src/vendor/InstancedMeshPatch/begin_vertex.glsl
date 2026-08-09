#ifdef INSTANCE_TRANSFORM
#ifndef INSTANCE_MATRIX
mat4 _instanceMatrix = getInstanceMatrix();
#define INSTANCE_MATRIX
#endif
vec3 transformed = ( _instanceMatrix * vec4( position , 1. )).xyz;
#else
vec3 transformed = vec3( position );
#endif