import * as THREE from 'three';
import { createSeededRandom, generateEnergySphereData } from '../../utils/brainAnatomy';

export interface NeuralEnergySphereHandle {
  group: THREE.Group;
  update: (elapsed: number, delta: number) => void;
  dispose: () => void;
}

/**
 * Creates the large transparent outer spherical neural energy field surrounding the brain:
 * - Interconnected glowing geodesic nodes & subtle thin web
 * - Thin curved tilted orbital paths with animated data streams
 * - Slowly drifting atmospheric energy particles
 * - Subtle cyan/violet electromagnetic wave rings
 */
export function createNeuralEnergySphere(
  nodeCount: number,
  dustCount: number
): NeuralEnergySphereHandle {
  const group = new THREE.Group();
  group.name = 'NeuralEnergySphere';

  const sphereRadius = 2.18;
  const { nodes, edges } = generateEnergySphereData(nodeCount, sphereRadius);
  const rand = createSeededRandom(5519);

  // 1. Subtle outer spherical neural network lines
  const linePositions = new Float32Array(edges.length * 2 * 3);
  for (let i = 0; i < edges.length; i++) {
    const [aIdx, bIdx] = edges[i];
    const a = nodes[aIdx];
    const b = nodes[bIdx];
    const offset = i * 6;
    linePositions[offset] = a.x;
    linePositions[offset + 1] = a.y;
    linePositions[offset + 2] = a.z;
    linePositions[offset + 3] = b.x;
    linePositions[offset + 4] = b.y;
    linePositions[offset + 5] = b.z;
  }

  const webGeo = new THREE.BufferGeometry();
  webGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
  const webMat = new THREE.LineBasicMaterial({
    color: new THREE.Color('#168BFF'),
    transparent: true,
    opacity: 0.17,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const webLines = new THREE.LineSegments(webGeo, webMat);
  webLines.renderOrder = 1;
  group.add(webLines);

  // 2. Interconnected glowing outer sphere nodes (InstancedBufferGeometry)
  const nodeQuad = new THREE.PlaneGeometry(1, 1);
  const nodeGeo = new THREE.InstancedBufferGeometry();
  nodeGeo.index = nodeQuad.index;
  nodeGeo.attributes.position = nodeQuad.attributes.position;
  nodeGeo.attributes.uv = nodeQuad.attributes.uv;
  nodeGeo.instanceCount = nodes.length;

  const nodeOffsets = new Float32Array(nodes.length * 3);
  const nodePhases = new Float32Array(nodes.length);
  for (let i = 0; i < nodes.length; i++) {
    nodeOffsets[i * 3] = nodes[i].x;
    nodeOffsets[i * 3 + 1] = nodes[i].y;
    nodeOffsets[i * 3 + 2] = nodes[i].z;
    nodePhases[i] = rand() * Math.PI * 2;
  }
  nodeGeo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(nodeOffsets, 3));
  nodeGeo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(nodePhases, 1));
  nodeGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), sphereRadius + 0.5);

  const nodeMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColorCyan: { value: new THREE.Color('#00E5FF') },
      uColorViolet: { value: new THREE.Color('#895CFF') },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aOffset;
      attribute float aPhase;
      uniform float uTime;
      varying vec2 vUv;
      varying float vPulse;
      void main() {
        vUv = uv;
        vPulse = 0.55 + 0.45 * sin(uTime * 1.4 + aPhase);
        float size = 0.048 + 0.022 * vPulse;
        vec4 mv = modelViewMatrix * vec4(aOffset, 1.0);
        mv.xy += position.xy * size;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColorCyan;
      uniform vec3 uColorViolet;
      varying vec2 vUv;
      varying float vPulse;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        if (d > 1.0) discard;
        float glow = exp(-d * d * 8.0) + pow(1.0 - d, 2.2) * 0.45;
        vec3 col = mix(uColorCyan, uColorViolet, 0.28);
        gl_FragColor = vec4(col, glow * (0.45 + 0.35 * vPulse));
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const sphereNodesMesh = new THREE.Mesh(nodeGeo, nodeMat);
  sphereNodesMesh.frustumCulled = false;
  sphereNodesMesh.renderOrder = 2;
  group.add(sphereNodesMesh);

  // 3. Curved orbital energy rings with animated electromagnetic data streams
  const ringConfigs = [
    { radius: 2.04, tube: 0.017, rx: Math.PI * 0.44, ry: -0.18, rz: 0.14, speed: 0.35, violetMix: 0.25 },
    { radius: 2.22, tube: 0.013, rx: Math.PI * 0.56, ry: 0.28, rz: -0.22, speed: -0.28, violetMix: 0.72 },
    { radius: 1.88, tube: 0.011, rx: Math.PI * 0.32, ry: 0.45, rz: 0.36, speed: 0.22, violetMix: 0.48 },
  ];

  const ringGeometries: THREE.BufferGeometry[] = [];
  const ringMaterials: THREE.ShaderMaterial[] = [];

  for (const cfg of ringConfigs) {
    const torusGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 10, 128);
    ringGeometries.push(torusGeo);

    const ringMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uSpeed: { value: cfg.speed },
        uVioletMix: { value: cfg.violetMix },
        uColorCyan: { value: new THREE.Color('#00E5FF') },
        uColorViolet: { value: new THREE.Color('#895CFF') },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uSpeed;
        uniform float uVioletMix;
        uniform vec3 uColorCyan;
        uniform vec3 uColorViolet;
        varying vec2 vUv;

        void main() {
          // Animated electromagnetic data streams racing around the orbital ring
          float stream1 = pow(0.5 + 0.5 * sin((vUv.x + uTime * uSpeed) * 6.283185 * 2.0), 5.0);
          float stream2 = pow(0.5 + 0.5 * sin((vUv.x - uTime * uSpeed * 0.7) * 6.283185 * 3.0), 7.0);
          float energy = 0.26 + stream1 * 0.72 + stream2 * 0.48;

          vec3 col = mix(uColorCyan, uColorViolet, clamp(uVioletMix + 0.35 * sin(vUv.x * 6.283185), 0.0, 1.0));
          col = mix(col, vec3(0.95, 0.99, 1.0), stream1 * 0.55);

          gl_FragColor = vec4(col, clamp(energy * 0.82, 0.0, 0.95));
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    ringMaterials.push(ringMat);

    const ringMesh = new THREE.Mesh(torusGeo, ringMat);
    ringMesh.rotation.set(cfg.rx, cfg.ry, cfg.rz);
    ringMesh.renderOrder = 3;
    group.add(ringMesh);
  }

  // 4. Slowly drifting ambient outer field data particles (InstancedBufferGeometry)
  const dustQuad = new THREE.PlaneGeometry(1, 1);
  const dustGeo = new THREE.InstancedBufferGeometry();
  dustGeo.index = dustQuad.index;
  dustGeo.attributes.position = dustQuad.attributes.position;
  dustGeo.attributes.uv = dustQuad.attributes.uv;
  dustGeo.instanceCount = dustCount;

  const dustRadii = new Float32Array(dustCount);
  const dustTheta = new Float32Array(dustCount);
  const dustPhi = new Float32Array(dustCount);
  const dustSpeed = new Float32Array(dustCount);
  const dustColor = new Float32Array(dustCount);

  for (let i = 0; i < dustCount; i++) {
    dustRadii[i] = 1.65 + rand() * 0.88;
    dustTheta[i] = rand() * Math.PI * 2;
    dustPhi[i] = Math.acos(2 * rand() - 1);
    dustSpeed[i] = (0.04 + rand() * 0.11) * (rand() > 0.5 ? 1 : -1);
    dustColor[i] = rand();
  }

  dustGeo.setAttribute('aRadius', new THREE.InstancedBufferAttribute(dustRadii, 1));
  dustGeo.setAttribute('aTheta', new THREE.InstancedBufferAttribute(dustTheta, 1));
  dustGeo.setAttribute('aPhi', new THREE.InstancedBufferAttribute(dustPhi, 1));
  dustGeo.setAttribute('aSpeed', new THREE.InstancedBufferAttribute(dustSpeed, 1));
  dustGeo.setAttribute('aColorMix', new THREE.InstancedBufferAttribute(dustColor, 1));
  dustGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 3.2);

  const dustMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColorCyan: { value: new THREE.Color('#00E5FF') },
      uColorNeonBlue: { value: new THREE.Color('#168BFF') },
      uColorViolet: { value: new THREE.Color('#895CFF') },
    },
    vertexShader: /* glsl */ `
      attribute float aRadius;
      attribute float aTheta;
      attribute float aPhi;
      attribute float aSpeed;
      attribute float aColorMix;

      uniform float uTime;

      varying vec2 vUv;
      varying float vColorMix;
      varying float vBlink;

      void main() {
        vUv = uv;
        vColorMix = aColorMix;
        float theta = aTheta + uTime * aSpeed;
        float phi = aPhi + sin(uTime * 0.25 + aTheta) * 0.08;
        vec3 pos = vec3(
          aRadius * sin(phi) * cos(theta),
          aRadius * cos(phi),
          aRadius * sin(phi) * sin(theta)
        );
        vBlink = 0.45 + 0.55 * sin(uTime * 1.8 + aTheta * 4.0);
        float size = 0.028 + 0.018 * vBlink;
        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        mv.xy += position.xy * size;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColorCyan;
      uniform vec3 uColorNeonBlue;
      uniform vec3 uColorViolet;
      varying vec2 vUv;
      varying float vColorMix;
      varying float vBlink;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        if (d > 1.0) discard;
        float glow = exp(-d * d * 8.0);
        vec3 col = mix(uColorCyan, uColorNeonBlue, smoothstep(0.0, 0.6, vColorMix));
        col = mix(col, uColorViolet, smoothstep(0.62, 1.0, vColorMix));
        gl_FragColor = vec4(col, glow * (0.28 + 0.42 * vBlink));
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const dustMesh = new THREE.Mesh(dustGeo, dustMat);
  dustMesh.frustumCulled = false;
  dustMesh.renderOrder = 2;
  group.add(dustMesh);

  return {
    group,
    update(elapsed: number, delta: number) {
      // Very slow serene sphere rotation around the brain
      group.rotation.y += delta * 0.075;
      group.rotation.x = Math.sin(elapsed * 0.18) * 0.06;

      nodeMat.uniforms.uTime.value = elapsed;
      dustMat.uniforms.uTime.value = elapsed;
      for (const m of ringMaterials) {
        m.uniforms.uTime.value = elapsed;
      }
    },
    dispose() {
      webGeo.dispose();
      webMat.dispose();
      nodeQuad.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      dustQuad.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      for (const g of ringGeometries) g.dispose();
      for (const m of ringMaterials) m.dispose();
    },
  };
}
