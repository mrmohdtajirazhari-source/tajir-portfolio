import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildNeuralConnections,
  computeCorticalFolding,
  generateBrainNeurons,
  generateEnergySphereData,
  getNeuralQualityBudget,
  sculptBrainstemPoint,
  sculptCerebellumPoint,
  sculptCerebralHemispherePoint,
} from './brainAnatomy';

test('sculptCerebralHemispherePoint cleanly separates left and right hemispheres across longitudinal fissure', () => {
  const leftPt = sculptCerebralHemispherePoint(0, 0.7, -0.7, -1);
  const rightPt = sculptCerebralHemispherePoint(0, 0.7, 0.7, 1);

  assert.ok(leftPt.z < -0.05, 'left hemisphere vertex must reside in negative Z');
  assert.ok(rightPt.z > 0.05, 'right hemisphere vertex must reside in positive Z');
  assert.equal(leftPt.hemisphere, -1);
  assert.equal(rightPt.hemisphere, 1);
  assert.ok(leftPt.sulcusDepth >= 0 && leftPt.sulcusDepth <= 1);
});

test('computeCorticalFolding stays bounded in [0, 1] and varies across cortex', () => {
  const samples = [
    computeCorticalFolding(-0.5, 0.4, 0.3),
    computeCorticalFolding(0.2, 0.6, -0.4),
    computeCorticalFolding(0.8, 0.1, 0.25),
    computeCorticalFolding(-0.2, -0.3, 0.5),
  ];
  for (const val of samples) {
    assert.ok(Number.isFinite(val));
    assert.ok(val >= 0 && val <= 1);
  }
  const spread = Math.max(...samples) - Math.min(...samples);
  assert.ok(spread > 0.05, 'cortical folding must produce non-flat gyri/sulci variation');
});

test('cerebellum and brainstem points produce finite anatomical coordinates below occipital cortex', () => {
  const cb = sculptCerebellumPoint(0.2, -0.3, 0.4);
  const stem = sculptBrainstemPoint(0.5, 0.8);

  assert.ok(Number.isFinite(cb.x) && Number.isFinite(cb.y) && Number.isFinite(cb.z));
  assert.ok(cb.x > 0 && cb.y < 0, 'cerebellum should sit posterior-inferior');
  assert.ok(stem.y < cb.y, 'lower brainstem should extend below cerebellum');
});

test('generateBrainNeurons and buildNeuralConnections produce valid indices and finite coordinates', () => {
  const neurons = generateBrainNeurons(1200, 9021);
  assert.equal(neurons.length, 1200);
  assert.ok(neurons.some((n) => n.hemisphere === -1));
  assert.ok(neurons.some((n) => n.hemisphere === 1));
  assert.ok(neurons.every((n) => Number.isFinite(n.x) && Number.isFinite(n.y) && Number.isFinite(n.z)));

  const edges = buildNeuralConnections(neurons, 900, 31415);
  assert.ok(edges.length > 300, 'should construct dense neural network pathways');
  assert.ok(edges.length <= 900);
  for (const edge of edges) {
    assert.ok(edge.a >= 0 && edge.a < neurons.length);
    assert.ok(edge.b >= 0 && edge.b < neurons.length);
    assert.notEqual(edge.a, edge.b);
  }
});

test('getNeuralQualityBudget reduces particle counts on mobile viewports', () => {
  const desktop = getNeuralQualityBudget(1440);
  const mobile = getNeuralQualityBudget(390);
  assert.equal(desktop.isMobile, false);
  assert.equal(mobile.isMobile, true);
  assert.ok(mobile.cortexParticles < desktop.cortexParticles);
  assert.ok(mobile.maxConnections < desktop.maxConnections);
});

test('generateEnergySphereData creates spherical lattice at requested radius', () => {
  const { nodes, edges } = generateEnergySphereData(64, 2.3);
  assert.equal(nodes.length, 64);
  assert.ok(edges.length > 64);
  for (const n of nodes) {
    const r = Math.hypot(n.x, n.y, n.z);
    assert.ok(Math.abs(r - 2.3) < 1e-4);
  }
});
