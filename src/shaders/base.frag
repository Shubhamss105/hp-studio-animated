varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;

uniform float uTime;
uniform float uScrollProgress;
uniform vec3 uColorBg;
uniform vec3 uColorAccent;

void main() {
  // Create a cinematic gradient that responds to scroll progress and time
  vec2 uv = vUv;
  
  // Dynamic color mix
  float factor = sin(uv.x * 3.0 + uTime * 0.5) * 0.5 + 0.5;
  factor = mix(factor, factor * uv.y, uScrollProgress);
  
  vec3 finalColor = mix(uColorBg, uColorAccent, factor);
  
  // Add subtle vignette
  float vignette = uv.x * (1.0 - uv.x) * uv.y * (1.0 - uv.y);
  vignette = clamp(pow(16.0 * vignette, 0.25), 0.0, 1.0);
  
  gl_FragColor = vec4(finalColor * vignette, 1.0);
}
