export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface BrainVertexSample {
  x: number;
  y: number;
  z: number;
  sulcusDepth: number; // 0 = deep dark sulcus groove, 1 = bright raised gyrus crest
  hemisphere: -1 | 0 | 1; // -1 left, 1 right, 0 midline/stem
}

export interface NeuronPoint {
  x: number;
  y: number;
  z: number;
  hemisphere: -1 | 0 | 1;
  ridgeFactor: number;
  phase: number;
  size: number;
  colorMix: number; // 0 = electric cyan, 0.5 = neon blue, 0.8 = violet, 1 = white spark
}

export interface NeuralEdge {
  a: number;
  b: number;
  isBridge: boolean;
}

export interface QualityBudget {
  isMobile: boolean;
  cortexParticles: number;
  maxConnections: number;
  lightPulseCount: number;
  hemisphereDetail: number;
  sphereNodes: number;
  sphereDust: number;
}

/**
 * Deterministic PRNG (Mulberry32) so brain anatomy and synapse layout are reproducible.
 */
export function createSeededRandom(seed: number): () => number {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Computes responsive particle and geometry budgets for desktop vs mobile devices.
 */
export function getNeuralQualityBudget(viewportWidth: number): QualityBudget {
  const isMobile = viewportWidth < 768;
  if (isMobile) {
    return {
      isMobile: true,
      cortexParticles: 1150,
      maxConnections: 1100,
      lightPulseCount: 110,
      hemisphereDetail: 36,
      sphereNodes: 54,
      sphereDust: 220,
    };
  }
  return {
    isMobile: false,
    cortexParticles: 2800,
    maxConnections: 2600,
    lightPulseCount: 240,
    hemisphereDetail: 52,
    sphereNodes: 84,
    sphereDust: 420,
  };
}

/**
 * Smooth 3D domain-warped ridged gyri/sulci folding field.
 * Returns a value in [0, 1] where 0 = sharp sulcus valley and 1 = rounded gyrus crest.
 */
export function computeCorticalFolding(x: number, y: number, z: number): number {
  // Domain warp creates organic meandering worm-like brain gyri instead of regular stripes
  const wx = x + 0.16 * Math.sin(y * 5.2 + z * 4.1) + 0.08 * Math.cos(z * 7.3 - x * 3.8);
  const wy = y + 0.16 * Math.sin(z * 5.6 + x * 4.4) + 0.08 * Math.cos(x * 6.9 + y * 4.2);
  const wz = z + 0.16 * Math.sin(x * 5.1 - y * 4.8) + 0.08 * Math.cos(y * 6.5 - z * 5.1);

  // Primary serpentine sulci waves
  const w1 = Math.sin(wx * 9.2 + Math.cos(wy * 7.6 + wz * 4.2) * 1.45);
  const w2 = Math.sin(wy * 8.4 - Math.sin(wx * 6.8 - wz * 5.4) * 1.35);
  const w3 = Math.sin((wx + wz) * 11.4 + Math.cos(wy * 9.8) * 1.15);
  const combined = w1 * 0.48 + w2 * 0.34 + w3 * 0.18;

  // Ridged shaping: sharp grooves (sulci) around 0, plump rounded crowns (gyri) near 1
  const absVal = Math.abs(combined);
  const ridge = 1.0 - Math.exp(-absVal * 2.9);
  return Math.max(0, Math.min(1, ridge));
}

/**
 * Sculpts a unit-sphere direction (ux, uy, uz) onto an anatomically accurate human cerebral hemisphere.
 * Convention:
 * - X: Anterior (-X = frontal pole) to Posterior (+X = occipital pole)
 * - Y: Superior (+Y = parietal crown) to Inferior (-Y = temporal/basal surface)
 * - Z: Medial (0 = longitudinal fissure) to Lateral (+/-Z = temporal/parietal side)
 */
export function sculptCerebralHemispherePoint(
  ux: number,
  uy: number,
  uz: number,
  hemisphere: -1 | 1
): BrainVertexSample {
  // Map sphere's local Z onto one hemisphere: flatten the medial wall facing the midline
  const medialFactor = uz * hemisphere; // < 0 means facing the longitudinal fissure
  let zLocal = uz;
  if (medialFactor < 0) {
    // Flatten medial wall cleanly against the interhemispheric fissure
    zLocal = uz * 0.24;
  }

  // Base anatomical proportions of a single hemisphere
  let x = ux * 1.34; // anterior-posterior length
  let y = uy * 0.94; // superior-inferior height
  let z = zLocal * 0.68 + hemisphere * 0.24; // lateral breadth + separation from fissure

  // 1. Frontal lobe rounding & slight anterior narrowing
  if (x < 0) {
    const frontT = Math.min(1, -x / 1.34);
    z *= 1.0 - 0.18 * frontT * frontT;
    y += 0.08 * Math.sin(frontT * Math.PI);
  }

  // 2. Parietal superior arch (highest crown slightly behind center)
  const crownBoost = Math.exp(-Math.pow((x - 0.12) * 1.1, 2)) * Math.max(0, uy) * 0.18;
  y += crownBoost;

  // 3. Occipital lobe slight posterior taper & upward tuck (makes room for cerebellum below)
  if (x > 0.35) {
    const occT = Math.min(1, (x - 0.35) / 1.0);
    z *= 1.0 - 0.22 * occT * occT;
    if (uy < 0) {
      y += occT * (-uy) * 0.34; // concave cerebellar tentorium recess
    }
  }

  // 4. Temporal lobe lateral-inferior bulge + Sylvian fissure indentation
  const temporalMask =
    Math.exp(-Math.pow((x + 0.06) / 0.62, 2)) *
    Math.exp(-Math.pow((uy + 0.42) / 0.38, 2)) *
    Math.max(0, medialFactor);
  z += hemisphere * temporalMask * 0.14;
  y -= temporalMask * 0.16;

  // Lateral Sylvian fissure crease running diagonally above temporal lobe
  const sylvianLine = (x + 0.25) * 0.32 - 0.14;
  const sylvianDist = Math.abs(y - sylvianLine);
  const sylvianCrease =
    Math.exp(-Math.pow(sylvianDist / 0.11, 2)) *
    Math.exp(-Math.pow((x + 0.05) / 0.58, 2)) *
    Math.max(0, medialFactor);

  // 5. Longitudinal fissure bevel along top midline so left & right hemispheres read unmistakably
  const absZ = Math.abs(z);
  const fissureDepth = Math.exp(-Math.pow(absZ / 0.11, 2)) * Math.max(0, uy + 0.2);
  y -= fissureDepth * 0.12;
  // Ensure clean separation gap on medial wall
  if (absZ < 0.055) {
    z = hemisphere * 0.055;
  }

  // 6. Basal flatness under frontal lobe
  if (y < -0.34 && x < 0.2) {
    y = -0.34 + (y + 0.34) * 0.45;
  }

  // 7. Detailed cerebral gyri and sulci relief
  const folding = computeCorticalFolding(x, y, z);
  const sulcusFactor = Math.max(0, Math.min(1, folding * (1.0 - sylvianCrease * 0.72)));

  // Displace slightly outward along approximate normal for crisp 3D gyri silhouette
  const disp = (sulcusFactor - 0.45) * 0.082;
  const radialLen = Math.hypot(x, y, z - hemisphere * 0.22) || 1;
  x += (x / radialLen) * disp;
  y += (y / radialLen) * disp;
  z += ((z - hemisphere * 0.22) / radialLen) * disp;

  return {
    x,
    y: y + 0.14,
    z,
    sulcusDepth: sulcusFactor,
    hemisphere,
  };
}

/**
 * Sculpts a unit-sphere point onto the posterior-inferior cerebellum with fine horizontal folia ridges.
 */
export function sculptCerebellumPoint(ux: number, uy: number, uz: number): BrainVertexSample {
  const lobeSplit = Math.abs(uz) < 0.14 ? 0.88 : 1.0;
  let x = ux * 0.46 + 0.62;
  let y = uy * 0.31 - 0.42;
  let z = uz * 0.66 * lobeSplit;

  // Fine horizontal cerebellar folia striations
  const folia = 0.5 + 0.5 * Math.sin(y * 44.0 + Math.cos(z * 6.0) * 1.4);
  const disp = (folia - 0.5) * 0.028;
  x += ux * disp;
  y += uy * disp * 0.6;
  z += uz * disp;

  return {
    x,
    y,
    z,
    sulcusDepth: 0.35 + folia * 0.65,
    hemisphere: uz < 0 ? -1 : 1,
  };
}

/**
 * Sculpts a point along the brainstem (pons + tapering medulla oblongata).
 */
export function sculptBrainstemPoint(uAngle: number, vHeight: number): BrainVertexSample {
  // vHeight in [0, 1] from top (midbrain) down to bottom (spinal exit)
  const ponsBulge = Math.exp(-Math.pow((vHeight - 0.32) / 0.22, 2)) * 0.095;
  const radiusX = 0.21 * (1 - vHeight * 0.46) + ponsBulge;
  const radiusZ = 0.20 * (1 - vHeight * 0.44) + ponsBulge * 0.7;

  const y = -0.26 - vHeight * 0.82;
  const xCenter = 0.22 + vHeight * 0.22 + Math.sin(vHeight * Math.PI) * 0.05;
  const x = xCenter + Math.cos(uAngle) * radiusX;
  const z = Math.sin(uAngle) * radiusZ;

  const fiber = 0.5 + 0.5 * Math.sin(uAngle * 8.0 + vHeight * 14.0);
  return {
    x,
    y,
    z,
    sulcusDepth: 0.45 + fiber * 0.45,
    hemisphere: 0,
  };
}

/**
 * Generates thousands of anatomically placed glowing neural nodes across both hemispheres,
 * cerebellum, brainstem, and deep white-matter bridges.
 */
export function generateBrainNeurons(count: number, seed: number = 9021): NeuronPoint[] {
  const rand = createSeededRandom(seed);
  const neurons: NeuronPoint[] = [];

  const cortexCount = Math.floor(count * 0.78);
  const cerebellumCount = Math.floor(count * 0.11);
  const stemCount = Math.floor(count * 0.05);
  const coreCount = count - cortexCount - cerebellumCount - stemCount;

  // 1. Cerebral Cortex (left & right hemispheres)
  for (let i = 0; i < cortexCount; i++) {
    const hemisphere: -1 | 1 = i % 2 === 0 ? -1 : 1;
    const u = rand() * Math.PI * 2;
    const cosPhi = 2 * rand() - 1;
    const sinPhi = Math.sqrt(Math.max(0, 1 - cosPhi * cosPhi));
    const ux = sinPhi * Math.cos(u);
    const uy = cosPhi;
    const uz = sinPhi * Math.sin(u);

    const pt = sculptCerebralHemispherePoint(ux, uy, uz, hemisphere);
    // Slight volumetric depth jitter just inside/on the cortex
    const depthScale = 0.94 + rand() * 0.085;
    const isWhiteSpark = rand() > 0.89;
    const isViolet = !isWhiteSpark && (pt.x > 0.35 ? rand() > 0.52 : rand() > 0.82);

    neurons.push({
      x: pt.x * depthScale,
      y: pt.y * depthScale,
      z: pt.z * depthScale,
      hemisphere,
      ridgeFactor: pt.sulcusDepth,
      phase: rand() * Math.PI * 2,
      size: (isWhiteSpark ? 1.35 : 0.65 + pt.sulcusDepth * 0.55) * (0.85 + rand() * 0.4),
      colorMix: isWhiteSpark ? 1.0 : isViolet ? 0.78 : rand() * 0.42,
    });
  }

  // 2. Cerebellum neurons
  for (let i = 0; i < cerebellumCount; i++) {
    const u = rand() * Math.PI * 2;
    const cosPhi = 2 * rand() - 1;
    const sinPhi = Math.sqrt(Math.max(0, 1 - cosPhi * cosPhi));
    const pt = sculptCerebellumPoint(sinPhi * Math.cos(u), cosPhi, sinPhi * Math.sin(u));
    neurons.push({
      x: pt.x,
      y: pt.y,
      z: pt.z,
      hemisphere: pt.hemisphere,
      ridgeFactor: pt.sulcusDepth,
      phase: rand() * Math.PI * 2,
      size: 0.62 + rand() * 0.45,
      colorMix: 0.45 + rand() * 0.4,
    });
  }

  // 3. Brainstem neurons
  for (let i = 0; i < stemCount; i++) {
    const pt = sculptBrainstemPoint(rand() * Math.PI * 2, rand());
    neurons.push({
      x: pt.x,
      y: pt.y,
      z: pt.z,
      hemisphere: 0,
      ridgeFactor: pt.sulcusDepth,
      phase: rand() * Math.PI * 2,
      size: 0.65 + rand() * 0.45,
      colorMix: 0.15 + rand() * 0.45,
    });
  }

  // 4. Deep internal corpus callosum & thalamic volumetric core neurons
  for (let i = 0; i < coreCount; i++) {
    const u = rand() * Math.PI * 2;
    const cosPhi = 2 * rand() - 1;
    const sinPhi = Math.sqrt(Math.max(0, 1 - cosPhi * cosPhi));
    const rad = Math.cbrt(rand()) * 0.68;
    const x = sinPhi * Math.cos(u) * rad * 1.25;
    const y = cosPhi * rad * 0.72 + 0.08;
    const z = sinPhi * Math.sin(u) * rad * 0.85;
    neurons.push({
      x,
      y,
      z,
      hemisphere: z < -0.05 ? -1 : z > 0.05 ? 1 : 0,
      ridgeFactor: 0.75,
      phase: rand() * Math.PI * 2,
      size: 0.72 + rand() * 0.55,
      colorMix: rand() > 0.65 ? 0.78 : 0.12,
    });
  }

  return neurons;
}

/**
 * Spatial hash grid builder that connects nearby neurons into an intricate cortical network
 * plus inter-hemispheric corpus callosum bridges in O(N) time.
 */
export function buildNeuralConnections(
  neurons: NeuronPoint[],
  maxConnections: number,
  seed: number = 31415
): NeuralEdge[] {
  const cellSize = 0.24;
  const grid = new Map<string, number[]>();

  const keyFor = (cx: number, cy: number, cz: number) => `${cx},${cy},${cz}`;
  for (let i = 0; i < neurons.length; i++) {
    const n = neurons[i];
    const cx = Math.floor(n.x / cellSize);
    const cy = Math.floor(n.y / cellSize);
    const cz = Math.floor(n.z / cellSize);
    const k = keyFor(cx, cy, cz);
    const bucket = grid.get(k);
    if (bucket) bucket.push(i);
    else grid.set(k, [i]);
  }

  const rand = createSeededRandom(seed);
  const edges: NeuralEdge[] = [];
  const seen = new Set<string>();
  const maxDistSq = 0.22 * 0.22;
  const minDistSq = 0.045 * 0.045;

  const stride = Math.max(1, Math.floor(neurons.length / Math.max(1, Math.floor(maxConnections * 0.72))));

  for (let i = 0; i < neurons.length && edges.length < maxConnections; i += stride) {
    const a = neurons[i];
    const cx = Math.floor(a.x / cellSize);
    const cy = Math.floor(a.y / cellSize);
    const cz = Math.floor(a.z / cellSize);

    let linked = 0;
    for (let dx = -1; dx <= 1 && linked < 3; dx++) {
      for (let dy = -1; dy <= 1 && linked < 3; dy++) {
        for (let dz = -1; dz <= 1 && linked < 3; dz++) {
          const bucket = grid.get(keyFor(cx + dx, cy + dy, cz + dz));
          if (!bucket) continue;
          for (let bIdx = 0; bIdx < bucket.length && linked < 3; bIdx++) {
            const j = bucket[bIdx];
            if (j <= i) continue;
            const b = neurons[j];
            const distSq =
              (a.x - b.x) * (a.x - b.x) +
              (a.y - b.y) * (a.y - b.y) +
              (a.z - b.z) * (a.z - b.z);
            if (distSq >= minDistSq && distSq <= maxDistSq) {
              const pairKey = `${i}:${j}`;
              if (!seen.has(pairKey)) {
                seen.add(pairKey);
                edges.push({
                  a: i,
                  b: j,
                  isBridge: a.hemisphere !== 0 && b.hemisphere !== 0 && a.hemisphere !== b.hemisphere,
                });
                linked++;
                if (edges.length >= maxConnections) break;
              }
            }
          }
        }
      }
    }
  }

  // Add subtle longer-range synaptic pathways inside the cortex for visual flow
  const longRangeTarget = Math.min(maxConnections, edges.length + Math.floor(maxConnections * 0.08));
  let attempts = 0;
  while (edges.length < longRangeTarget && attempts < longRangeTarget * 4 && neurons.length > 2) {
    attempts++;
    const i = Math.floor(rand() * neurons.length);
    const j = Math.floor(rand() * neurons.length);
    if (i === j) continue;
    const a = neurons[i];
    const b = neurons[j];
    const d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
    if (d > 0.25 && d < 0.56) {
      const lo = Math.min(i, j);
      const hi = Math.max(i, j);
      const pairKey = `${lo}:${hi}`;
      if (!seen.has(pairKey)) {
        seen.add(pairKey);
        edges.push({
          a: lo,
          b: hi,
          isBridge: a.hemisphere !== b.hemisphere,
        });
      }
    }
  }

  return edges;
}

/**
 * Generates evenly distributed nodes on the outer spherical energy field (Fibonacci lattice)
 * along with geodesic neighbor edge pairs.
 */
export function generateEnergySphereData(nodeCount: number, radius: number) {
  const nodes: Vec3[] = [];
  for (let i = 0; i < nodeCount; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    nodes.push({
      x: Math.sin(phi) * Math.cos(theta) * radius,
      y: Math.cos(phi) * radius,
      z: Math.sin(phi) * Math.sin(theta) * radius,
    });
  }

  const edges: [number, number][] = [];
  const threshold = radius * (nodeCount > 70 ? 0.58 : 0.72);
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const d = Math.hypot(
        nodes[i].x - nodes[j].x,
        nodes[i].y - nodes[j].y,
        nodes[i].z - nodes[j].z
      );
      if (d < threshold) {
        edges.push([i, j]);
      }
    }
  }

  return { nodes, edges };
}
