import * as THREE from 'three';
import type { NeuralEdge, NeuronPoint } from '../../utils/brainAnatomy';

export interface NeuralConnectionsHandle {
  lines: THREE.LineSegments;
  update: (elapsed: number) => void;
  dispose: () => void;
}

const CONNECTIONS_VERTEX = /* glsl */ `
  attribute float aProgress;
  attribute float aPhase;
  attribute float aIsBridge;

  uniform float uTime;

  varying float vProgress;
  varying float vPhase;
  varying float vIsBridge;
  varying float vWave;
  varying float vPosterior;

  void main() {
    vProgress = aProgress;
    vPhase = aPhase;
    vIsBridge = aIsBridge;
    vPosterior = smoothstep(-0.3, 1.15, position.x);

    // Synchronized hemisphere light wave passing through neural axons
    vWave = pow(0.5 + 0.5 * sin(position.x * 2.1 - uTime * 1.45 + abs(position.z) * 0.7), 4.0);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CONNECTIONS_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorCyan;
  uniform vec3 uColorNeonBlue;
  uniform vec3 uColorViolet;

  varying float vProgress;
  varying float vPhase;
  varying float vIsBridge;
  varying float vWave;
  varying float vPosterior;

  void main() {
    // Electrical signal traveling smoothly along each axon segment
    float signalPos = fract(uTime * 0.42 + vPhase);
    float distToSignal = abs(vProgress - signalPos);
    float pulse = exp(-distToSignal * distToSignal * 42.0);

    vec3 baseCol = mix(uColorNeonBlue, uColorCyan, 0.55);
    baseCol = mix(baseCol, uColorViolet, vPosterior * 0.55 + vIsBridge * 0.35);
    vec3 col = mix(baseCol, vec3(0.92, 0.99, 1.0), pulse * 0.65);

    float alpha = 0.14 + pulse * 0.42 + vWave * 0.16;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.78));
  }
`;

/**
 * Renders thousands of intricate neural connections across the brain cortex using a single
 * efficient BufferGeometry LineSegments draw call with animated electrical conductance.
 */
export function createNeuralConnections(
  neurons: NeuronPoint[],
  edges: NeuralEdge[]
): NeuralConnectionsHandle {
  const edgeCount = edges.length;
  const positions = new Float32Array(edgeCount * 2 * 3);
  const progress = new Float32Array(edgeCount * 2);
  const phases = new Float32Array(edgeCount * 2);
  const bridges = new Float32Array(edgeCount * 2);

  for (let i = 0; i < edgeCount; i++) {
    const e = edges[i];
    const nA = neurons[e.a];
    const nB = neurons[e.b];
    const vIdx = i * 2;
    const pIdx = vIdx * 3;

    positions[pIdx] = nA.x;
    positions[pIdx + 1] = nA.y;
    positions[pIdx + 2] = nA.z;

    positions[pIdx + 3] = nB.x;
    positions[pIdx + 4] = nB.y;
    positions[pIdx + 5] = nB.z;

    progress[vIdx] = 0;
    progress[vIdx + 1] = 1;

    const edgePhase = (nA.phase + nB.phase) * 0.15915; // normalized seed phase
    phases[vIdx] = edgePhase;
    phases[vIdx + 1] = edgePhase;

    const bVal = e.isBridge ? 1 : 0;
    bridges[vIdx] = bVal;
    bridges[vIdx + 1] = bVal;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aProgress', new THREE.BufferAttribute(progress, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  geometry.setAttribute('aIsBridge', new THREE.BufferAttribute(bridges, 1));

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColorCyan: { value: new THREE.Color('#00E5FF') },
      uColorNeonBlue: { value: new THREE.Color('#168BFF') },
      uColorViolet: { value: new THREE.Color('#895CFF') },
    },
    vertexShader: CONNECTIONS_VERTEX,
    fragmentShader: CONNECTIONS_FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const lines = new THREE.LineSegments(geometry, material);
  lines.name = 'NeuralConnections';
  lines.renderOrder = 4;

  return {
    lines,
    update(elapsed: number) {
      material.uniforms.uTime.value = elapsed;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
