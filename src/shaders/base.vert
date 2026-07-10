varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;

uniform float uTime;
uniform float uScrollProgress;

void main() {
  vUv = uv;
  vNormal = normalize(normalMatrix * normal);
  vPosition = position;

  // Example subtle wave deformation based on scroll progress and time
  vec3 pos = position;
  pos.z += sin(pos.x * 2.0 + uTime * 1.5) * 0.05 * uScrollProgress;
  pos.z += cos(pos.y * 2.0 + uTime * 1.0) * 0.05 * uScrollProgress;

  vec4 modelViewPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * modelViewPosition;
}
