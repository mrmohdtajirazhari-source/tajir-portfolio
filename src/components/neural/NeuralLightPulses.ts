import * as THREE from 'three';
import { createSeededRandom, type NeuralEdge, type NeuronPoint } from '../../utils/brainAnatomy';

export interface NeuralLightPulsesHandle {
  mesh: THREE.Mesh;
  update: (elapsed: number) => void;
  dispose: () => void;
}

const LIGHT_PULSE_VERTEX = /* glsl */ `
  attribute vec3 aStart;
  attribute vec3 aEnd;
  attribute float aSpeed;
  attribute float aPhase;
  attribute float aColorMix;

  uniform float uTime;

  varying vec2 vUv;
  varying float vFade;
  varying float vColorMix;

  void main() {
    vUv = uv;
    vColorMix = aColorMix;

    // Continuous traveling electrical impulse from neuron A to neuron B
    float t = fract(uTime * aSpeed + aPhase);
    vec3 worldPos = mix(aStart, aEnd, t);

    // Smooth entry/exit synaptic glow envelope
    float envelope = sin(t * 3.14159265);
    vFade = pow(envelope, 0.75);

    float size = 0.048 + 0.032 * vFade;

    vec4 mvCenter = modelViewMatrix * vec4(worldPos, 1.0);
    mvCenter.xy += position.xy * size;
    gl_Position = projectionMatrix * mvCenter;
  }
`;

const LIGHT_PULSE_FRAGMENT = /* glsl */ `
  uniform vec3 uColorCyan;
  uniform vec3 uColorViolet;

  varying vec2 vUv;
  varying float vFade;
  varying float vColorMix;

  void main() {
    float dist = length(vUv - vec2(0.5)) * 2.0;
    if (dist > 1.0) discard;

    float core = exp(-dist * dist * 11.0);
    float halo = pow(1.0 - dist, 2.2) * 0.65;

    vec3 tint = mix(uColorCyan, uColorViolet, vColorMix);
    vec3 col = mix(tint, vec3(1.0), core * 0.85);

    float alpha = (core + halo) * vFade * 0.95;
    gl_FragColor = vec4(col * 1.25, clamp(alpha, 0.0, 1.0));
  }
`;

/**
 * Renders glowing data light pulses racing along actual neural pathways using InstancedBufferGeometry.
 * 100% GPU-animated in the vertex shader with zero per-frame CPU buffer uploads.
 */
export function createNeuralLightPulses(
  neurons: NeuronPoint[],
  edges: NeuralEdge[],
  pulseCount: number
): NeuralLightPulsesHandle {
  const count = Math.min(pulseCount, Math.max(1, edges.length));
  const rand = createSeededRandom(7731);
  const quad = new THREE.PlaneGeometry(1, 1);

  const geometry = new THREE.InstancedBufferGeometry();
  geometry.index = quad.index;
  geometry.attributes.position = quad.attributes.position;
  geometry.attributes.uv = quad.attributes.uv;
  geometry.instanceCount = count;

  const starts = new Float32Array(count * 3);
  const ends = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  const phases = new Float32Array(count);
  const colorMixes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const edge = edges[Math.floor(rand() * edges.length)];
    const reverse = rand() > 0.5;
    const nStart = neurons[reverse ? edge.b : edge.a];
    const nEnd = neurons[reverse ? edge.a : edge.b];

    starts[i * 3] = nStart.x;
    starts[i * 3 + 1] = nStart.y;
    starts[i * 3 + 2] = nStart.z;

    ends[i * 3] = nEnd.x;
    ends[i * 3 + 1] = nEnd.y;
    ends[i * 3 + 2] = nEnd.z;

    speeds[i] = 0.28 + rand() * 0.52;
    phases[i] = rand();
    colorMixes[i] = edge.isBridge || rand() > 0.72 ? 0.85 : 0.1;
  }

  geometry.setAttribute('aStart', new THREE.InstancedBufferAttribute(starts, 3));
  geometry.setAttribute('aEnd', new THREE.InstancedBufferAttribute(ends, 3));
  geometry.setAttribute('aSpeed', new THREE.InstancedBufferAttribute(speeds, 1));
  geometry.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phases, 1));
  geometry.setAttribute('aColorMix', new THREE.InstancedBufferAttribute(colorMixes, 1));
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 3.2);

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColorCyan: { value: new THREE.Color('#00E5FF') },
      uColorViolet: { value: new THREE.Color('#895CFF') },
    },
    vertexShader: LIGHT_PULSE_VERTEX,
    fragmentShader: LIGHT_PULSE_FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = 'NeuralLightPulses';
  mesh.frustumCulled = false;
  mesh.renderOrder = 6;

  return {
    mesh,
    update(elapsed: number) {
      material.uniforms.uTime.value = elapsed;
    },
    dispose() {
      quad.dispose();
      geometry.dispose();
      material.dispose();
    },
  };
}
