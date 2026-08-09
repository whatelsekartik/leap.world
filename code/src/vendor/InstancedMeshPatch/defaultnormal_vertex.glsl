#ifdef FLIP_SIDED
objectNormal = -objectNormal;
#endif
#ifdef INSTANCE_TRANSFORM
#ifndef INSTANCE_MATRIX 
mat4 _instanceMatrix = getInstanceMatrix();
#define INSTANCE_MATRIX
#endif
#ifdef INSTANCE_MATRIX_NORMAL_IN_SHADER
mat3 _normalTransformMatrix = modelViewMatrix3 * mat3(_instanceMatrix);
#else
mat3 _normalTransformMatrix = modelViewMatrix3 * instanceMatrixNormal;
#endif
#else
mat3 _normalTransformMatrix = normalMatrix;
#endif
vec3 transformedNormal = _normalTransformMatrix * objectNormal;
#ifdef USE_TANGENT
#ifdef FLIP_SIDED
objectTangent = -objectTangent;
#endif
vec3 transformedTangent = _normalTransformMatrix * objectTangent;
#endif