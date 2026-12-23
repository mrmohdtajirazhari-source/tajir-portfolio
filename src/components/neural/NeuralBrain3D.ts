import * as THREE from 'three';
import {
  sculptBrainstemPoint,
  sculptCerebellumPoint,
  sculptCerebralHemispherePoint,
} from '../../utils/brainAnatomy';

export interface NeuralBrain3DHandle {
  group: THREE.Group;
  update: (elapsed: number, pointerWorld: THREE.Vector3) => void;
  dispose: () => void;
}

/**
 * Builds a high-detail sculpted hemisphere BufferGeometry with custom aSulcus & aHemisphere attributes.
 */
function buildHemisphereGeometry(hemisphere: -1 | 1, detail: number): THREE.BufferGeometry {
  const base = new THREE.SphereGeometry(1, detail, Math.floor(detail * 0.85));
  const posAttr = base.attributes.position as THREE.BufferAttribute;
  const count = posAttr.count;
  const sulcusAttr = new Float32Array(count);
  const hemiAttr = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const ux = posAttr.getX(i);
    const uy = posAttr.getY(i);
    const uz = posAttr.getZ(i);
    const len = Math.hypot(ux, uy, uz) || 1;

    const sample = sculptCerebralHemispherePoint(ux / len, uy / len, uz / len, hemisphere);
    posAttr.setXYZ(i, sample.x, sample.y, sample.z);
    sulcusAttr[i] = sample.sulcusDepth;
    hemiAttr[i] = hemisphere;
  }

  posAttr.needsUpdate = true;
  base.setAttribute('aSulcus', new THREE.BufferAttribute(sulcusAttr, 1));
  base.setAttribute('aHemisphere', new THREE.BufferAttribute(hemiAttr, 1));
  base.computeVertexNormals();
  return base;
}

/**
 * Builds the bilobed sculpted cerebellum geometry with horizontal folia ridges.
 */
function buildCerebellumGeometry(detail: number): THREE.BufferGeometry {
  const segs = Math.max(24, Math.floor(detail * 0.65));
  const base = new THREE.SphereGeometry(1, segs, Math.floor(segs * 0.75));
  const posAttr = base.attributes.position as THREE.BufferAttribute;
  const count = posAttr.count;
  const sulcusAttr = new Float32Array(count);
  const hemiAttr = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const ux = posAttr.getX(i);
    const uy = posAttr.getY(i);
    const uz = posAttr.getZ(i);
    const len = Math.hypot(ux, uy, uz) || 1;
    const sample = sculptCerebellumPoint(ux / len, uy / len, uz / len);
    posAttr.setXYZ(i, sample.x, sample.y, sample.z);
    sulcusAttr[i] = sample.sulcusDepth;
    hemiAttr[i] = sample.hemisphere;
  }

  posAttr.needsUpdate = true;
  base.setAttribute('aSulcus', new THREE.BufferAttribute(sulcusAttr, 1));
  base.setAttribute('aHemisphere', new THREE.BufferAttribute(hemiAttr, 1));
  base.computeVertexNormals();
  return base;
}

/**
 * Builds the tapering brainstem (pons + medulla) geometry.
 */
function buildBrainstemGeometry(): THREE.BufferGeometry {
  const radialSegs = 24;
  const heightSegs = 20;
  const positions: number[] = [];
  const sulcus: number[] = [];
  const hemi: number[] = [];
  const indices: number[] = [];

  for (let y = 0; y <= heightSegs; y++) {
    const v = y / heightSegs;
    for (let x = 0; x <= radialSegs; x++) {
      const u = (x / radialSegs) * Math.PI * 2;
      const pt = sculptBrainstemPoint(u, v);
      positions.push(pt.x, pt.y, pt.z);
      sulcus.push(pt.sulcusDepth);
      hemi.push(0);
    }
  }

  const row = radialSegs + 1;
  for (let y = 0; y < heightSegs; y++) {
    for (let x = 0; x < radialSegs; x++) {
      const a = y * row + x;
      const b = a + row;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('aSulcus', new THREE.Float32BufferAttribute(sulcus, 1));
  geo.setAttribute('aHemisphere', new THREE.Float32BufferAttribute(hemi, 1));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

const HOLOGRAPHIC_BRAIN_VERTEX = /* glsl */ `
  attribute float aSulcus;
  attribute float aHemisphere;

  uniform float uTime;
  uniform vec3 uPointer;

  varying float vSulcus;
  varying float vHemisphere;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying float vWave;
  varying float vPointerGlow;

  void main() {
    vSulcus = aSulcus;
    vHemisphere = aHemisphere;
    vLocalPos = position;

    // Synchronized dual-hemisphere traveling neural wave from frontal to occipital lobe
    float wavePhase = position.x * 2.1 - uTime * 1.45 + abs(position.z) * 0.7;
    float wavePulse = pow(0.5 + 0.5 * sin(wavePhase), 5.0);
    vWave = wavePulse;

    // Subtle organic breathing & micro-elevation on active wave crest
    vec3 displaced = position + normal * (0.008 * sin(uTime * 1.4 + position.y * 2.6) + 0.011 * wavePulse * aSulcus);

    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPosition.xyz);

    // Subtle interactive cursor proximity highlight
    float ptrDist = distance(displaced, uPointer);
    vPointerGlow = smoothstep(1.25, 0.15, ptrDist);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const HOLOGRAPHIC_BRAIN_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorCyan;
  uniform vec3 uColorNeonBlue;
  uniform vec3 uColorDeepBlue;
  uniform vec3 uColorViolet;

  varying float vSulcus;
  varying float vHemisphere;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying float vWave;
  varying float vPointerGlow;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewDir);
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);

    // Volumetric holographic Fresnel rim lighting
    float fresnel = pow(1.0 - ndotv, 2.35);
    float innerGlow = pow(1.0 - ndotv, 1.15);

    // Three-point directional studio specular reflection for realistic holographic glass depth
    vec3 keyLight = normalize(vec3(-0.6, 0.75, 0.85));
    vec3 rimLight = normalize(vec3(0.75, -0.25, -0.6));
    float keyDiff = max(dot(N, keyLight), 0.0);
    vec3 halfVec = normalize(keyLight + V);
    float spec = pow(max(dot(N, halfVec), 0.0), 28.0);
    float rimSpec = pow(max(dot(N, normalize(rimLight + V)), 0.0), 14.0);

    // Sulcus vs Gyrus anatomical shading:
    // Deep sulci crevices = rich deep cobalt (#063B83); raised gyri ridges = electric cyan (#00E5FF) & neon blue (#168BFF)
    float gyrusHighlight = smoothstep(0.28, 0.92, vSulcus);
    float posteriorBlend = smoothstep(-0.25, 1.15, vLocalPos.x);

    vec3 baseTone = mix(uColorDeepBlue, uColorNeonBlue, gyrusHighlight * 0.82);
    baseTone = mix(baseTone, uColorViolet, posteriorBlend * (0.34 + 0.22 * fresnel));

    // Rim & raised gyri glowing edge
    vec3 rimTone = mix(uColorCyan, uColorViolet, posteriorBlend * 0.45);
    vec3 color = baseTone * (0.48 + 0.55 * keyDiff);
    color += rimTone * fresnel * (0.78 + 0.48 * gyrusHighlight);
    color += uColorCyan * (vWave * gyrusHighlight * 0.42);
    color += vec3(0.88, 0.98, 1.0) * (spec * 0.32 * gyrusHighlight + rimSpec * 0.14);
    color += uColorCyan * vPointerGlow * 0.24;

    // Fine anatomical neural trace shimmer along gyri crests
    float microTrace = smoothstep(0.78, 0.97, vSulcus);
    color += mix(uColorCyan, vec3(1.0), 0.35) * microTrace * (0.22 + 0.25 * vWave);

    // Balanced holographic translucency: crisp folds without solid opaque plastic look
    float alpha = clamp(0.16 + innerGlow * 0.34 + fresnel * 0.46 + gyrusHighlight * 0.12 + vWave * 0.09, 0.14, 0.86);

    gl_FragColor = vec4(color, alpha);
  }
`;

/**
 * Creates the composite 3D anatomical human brain (left & right hemispheres, cerebellum, brainstem,
 * volumetric core aura, and subtle cortical contour wireframe).
 */
export function createNeuralBrain3D(hemisphereDetail: number): NeuralBrain3DHandle {
  const group = new THREE.Group();
  group.name = 'NeuralBrain3D';

  const leftGeo = buildHemisphereGeometry(-1, hemisphereDetail);
  const rightGeo = buildHemisphereGeometry(1, hemisphereDetail);
  const cerebellumGeo = buildCerebellumGeometry(hemisphereDetail);
  const brainstemGeo = buildBrainstemGeometry();

  // Shared holographic volumetric shader material
  const holographicMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector3(99, 99, 99) },
      uColorCyan: { value: new THREE.Color('#00E5FF') },
      uColorNeonBlue: { value: new THREE.Color('#168BFF') },
      uColorDeepBlue: { value: new THREE.Color('#063B83') },
      uColorViolet: { value: new THREE.Color('#895CFF') },
    },
    vertexShader: HOLOGRAPHIC_BRAIN_VERTEX,
    fragmentShader: HOLOGRAPHIC_BRAIN_FRAGMENT,
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    blending: THREE.NormalBlending,
  });

  // Subtle inner additive volumetric back-shell for deep translucent glass depth
  const innerCoreMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColorDeepBlue: { value: new THREE.Color('#063B83') },
      uColorCyan: { value: new THREE.Color('#00E5FF') },
      uColorViolet: { value: new THREE.Color('#895CFF') },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vPos;
      void main() {
        vPos = position;
        vec4 mvPosition = modelViewMatrix * vec4(position * 0.94, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColorDeepBlue;
      uniform vec3 uColorCyan;
      uniform vec3 uColorViolet;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vPos;
      void main() {
        float ndotv = clamp(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0, 1.0);
        float core = pow(ndotv, 1.5);
        float wave = 0.5 + 0.5 * sin(vPos.x * 2.1 - uTime * 1.45);
        vec3 col = mix(uColorDeepBlue, uColorCyan, 0.35 + 0.3 * wave);
        col = mix(col, uColorViolet, smoothstep(-0.1, 1.0, vPos.x) * 0.4);
        gl_FragColor = vec4(col, core * 0.22);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
  });

  // Delicate cortical sulci/gyri micro-wireframe mesh accent (very low opacity for scientific precision)
  const wireMaterial = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#168BFF'),
    wireframe: true,
    transparent: true,
    opacity: 0.085,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const leftInner = new THREE.Mesh(leftGeo, innerCoreMaterial);
  const rightInner = new THREE.Mesh(rightGeo, innerCoreMaterial);
  leftInner.renderOrder = 1;
  rightInner.renderOrder = 1;

  const leftMesh = new THREE.Mesh(leftGeo, holographicMaterial);
  const rightMesh = new THREE.Mesh(rightGeo, holographicMaterial);
  const cerebellumMesh = new THREE.Mesh(cerebellumGeo, holographicMaterial);
  const brainstemMesh = new THREE.Mesh(brainstemGeo, holographicMaterial);

  leftMesh.renderOrder = 2;
  rightMesh.renderOrder = 2;
  cerebellumMesh.renderOrder = 2;
  brainstemMesh.renderOrder = 2;

  const leftWire = new THREE.Mesh(leftGeo, wireMaterial);
  const rightWire = new THREE.Mesh(rightGeo, wireMaterial);
  const cerebellumWire = new THREE.Mesh(cerebellumGeo, wireMaterial);
  leftWire.scale.setScalar(1.004);
  rightWire.scale.setScalar(1.004);
  cerebellumWire.scale.setScalar(1.004);
  leftWire.renderOrder = 3;
  rightWire.renderOrder = 3;
  cerebellumWire.renderOrder = 3;

  group.add(
    leftInner,
    rightInner,
    leftMesh,
    rightMesh,
    cerebellumMesh,
    brainstemMesh,
    leftWire,
    rightWire,
    cerebellumWire
  );

  return {
    group,
    update(elapsed: number, pointerWorld: THREE.Vector3) {
      holographicMaterial.uniforms.uTime.value = elapsed;
      holographicMaterial.uniforms.uPointer.value.copy(pointerWorld);
      innerCoreMaterial.uniforms.uTime.value = elapsed;
    },
    dispose() {
      leftGeo.dispose();
      rightGeo.dispose();
      cerebellumGeo.dispose();
      brainstemGeo.dispose();
      holographicMaterial.dispose();
      innerCoreMaterial.dispose();
      wireMaterial.dispose();
    },
  };
}
