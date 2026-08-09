#if defined( USE_MAP ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( USE_SPECULARMAP ) || defined( USE_ALPHAMAP ) || defined( USE_EMISSIVEMAP ) || defined( USE_ROUGHNESSMAP ) || defined( USE_METALNESSMAP )
varying vec2 vUv;
uniform mat3 uvTransform;
#endif
#ifdef INSTANCE_TRANSFORM
attribute mat4 instanceMatrixNew;
#ifndef INSTANCE_MATRIX_NORMAL_IN_SHADER
attribute mat3 instanceMatrixNormal;
#endif
attribute vec3 instancePosition;
attribute vec4 instanceQuaternion;
attribute vec3 instanceScale;
#if defined( INSTANCE_TEXTURE_ID )
attribute float instanceTextureId;
#endif
#if defined( INSTANCE_COLOR )
attribute vec3 instanceColor;
varying vec3 vInstanceColor;
#endif
#if defined( INSTANCE_OPACITY )
attribute float instanceOpacity;
varying float vInstanceOpacity;
#endif
mat4 getInstanceMatrix(){
return instanceMatrixNew;
}
#endif