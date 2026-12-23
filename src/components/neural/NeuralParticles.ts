import * as THREE from 'three';
import type { NeuronPoint } from '../../utils/brainAnatomy';

export interface NeuralParticlesHandle {
  mesh: THREE.Mesh;
  update: (elapsed: number, pointerWorld: THREE.Vector3) => void;
  dispose: () => void;
}

const NEURAL_PARTICLES_VERTEX = /* glsl */ `
  attribute vec3 aOffset;
  attribute float aScale;
  attribute float aPhase;
  attribute float aColorMix;
  attribute float aHemisphere;

  uniform float uTime;
  uniform vec3 uPointer;

  varying vec2 vUv;
  varying float vColorMix;
  varying float vSpark;
  varying float vWave;
  varying float vPointerBoost;

  void main() {
    vUv = uv;
    vColorMix = aColorMix;

    // Independent subtle micro-drift for organic neural liveliness
    vec3 pos = aOffset;
    pos.x += sin(uTime * 0.8 + aPhase) * 0.008;
    pos.y += cos(uTime * 0.72 + aPhase * 1.3) * 0.008;
    pos.z += sin(uTime * 0.65 + aPhase * 0.7) * 0.008;

    // Interactive subtle particle response near cursor
    float ptrDist = distance(pos, uPointer);
    float ptrBoost = smoothstep(1.15, 0.12, ptrDist);
    vPointerBoost = ptrBoost;
    pos += normalize(pos + vec3(0.0001)) * ptrBoost * 0.045;

    // Synchronized dual-hemisphere cortical light wave
    float wave = pow(0.5 + 0.5 * sin(pos.x * 2.1 - uTime * 1.45 + abs(pos.z) * 0.7), 5.0);
    vWave = wave;

    // Occasional independent synaptic firing flash per neuron
    float flashCycle = sin(uTime * (1.35 + fract(aPhase) * 1.6) + aPhase * 6.2831);
    float spark = pow(max(0.0, flashCycle), 14.0);
    vSpark = spark;

    float particleSize = aScale * (0.032 + 0.024 * spark + 0.016 * wave + 0.018 * ptrBoost);

    // Camera-aligned billboard expansion in view space (single instanced draw call)
    vec4 mvCenter = modelViewMatrix * vec4(pos, 1.0);
    mvCenter.xy += position.xy * particleSize;
    gl_Position = projectionMatrix * mvCenter;
  }
`;

const NEURAL_PARTICLES_FRAGMENT = /* glsl */ `
  uniform vec3 uColorCyan;
  uniform vec3 uColorNeonBlue;
  uniform vec3 uColorViolet;

  varying vec2 vUv;
  varying float vColorMix;
  varying float vSpark;
  varying float vWave;
  varying float vPointerBoost;

  void main() {
    float dist = length(vUv - vec2(0.5)) * 2.0;
    if (dist > 1.0) discard;

    // Crisp luminous core + soft volumetric radial halo
    float core = exp(-dist * dist * 9.0);
    float halo = pow(1.0 - dist, 2.4) * 0.58;
    float intensity = core + halo;

    // Palette blend: Electric Cyan (#00E5FF), Neon Blue (#168BFF), Violet (#895CFF), White sparks
    vec3 col = mix(uColorCyan, uColorNeonBlue, smoothstep(0.0, 0.52, vColorMix));
    col = mix(col, uColorViolet, smoothstep(0.55, 0.85, vColorMix));
    col = mix(col, vec3(0.95, 0.99, 1.0), smoothstep(0.88, 1.0, vColorMix));

    // Brighten cleanly on synaptic pulse, hemisphere wave, or cursor interaction
    col = mix(col, vec3(1.0), clamp(vSpark * 0.75 + vWave * 0.25 + vPointerBoost * 0.35, 0.0, 0.85));

    float alpha = intensity * (0.48 + 0.52 * vSpark + 0.32 * vWave + 0.25 * vPointerBoost);
    gl_FragColor = vec4(col * (1.05 + vSpark * 0.75 + vWave * 0.3), clamp(alpha, 0.0, 1.0));
  }
`;

/**
 * Renders thousands of glowing neural nodes across the 3D brain using InstancedBufferGeometry
 * in a single high-performance GPU draw call.
 */
export function createNeuralParticles(neurons: NeuronPoint[]): NeuralParticlesHandle {
  const count = neurons.length;
  const quad = new THREE.PlaneGeometry(1, 1);

  const geometry = new THREE.InstancedBufferGeometry();
  geometry.index = quad.index;
  geometry.attributes.position = quad.attributes.position;
  geometry.attributes.uv = quad.attributes.uv;
  geometry.instanceCount = count;

  const offsets = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const phases = new Float32Array(count);
  const colorMixes = new Float32Array(count);
  const hemispheres = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const n = neurons[i];
    offsets[i * 3] = n.x;
    offsets[i * 3 + 1] = n.y;
    offsets[i * 3 + 2] = n.z;
    scales[i] = n.size;
    phases[i] = n.phase;
    colorMixes[i] = n.colorMix;
    hemispheres[i] = n.hemisphere;
  }

  geometry.setAttribute('aOffset', new THREE.InstancedBufferAttribute(offsets, 3));
  geometry.setAttribute('aScale', new THREE.InstancedBufferAttribute(scales, 1));
  geometry.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phases, 1));
  geometry.setAttribute('aColorMix', new THREE.InstancedBufferAttribute(colorMixes, 1));
  geometry.setAttribute('aHemisphere', new THREE.InstancedBufferAttribute(hemispheres, 1));

  // Explicit bounding sphere so instanced particles never get frustum-culled incorrectly
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 3.2);

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector3(99, 99, 99) },
      uColorCyan: { value: new THREE.Color('#00E5FF') },
      uColorNeonBlue: { value: new THREE.Color('#168BFF') },
      uColorViolet: { value: new THREE.Color('#895CFF') },
    },
    vertexShader: NEURAL_PARTICLES_VERTEX,
    fragmentShader: NEURAL_PARTICLES_FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = 'NeuralParticles';
  mesh.frustumCulled = false;
  mesh.renderOrder = 5;

  return {
    mesh,
    update(elapsed: number, pointerWorld: THREE.Vector3) {
      material.uniforms.uTime.value = elapsed;
      material.uniforms.uPointer.value.copy(pointerWorld);
    },
    dispose() {
      quad.dispose();
      geometry.dispose();
      material.dispose();
    },
  };
}
