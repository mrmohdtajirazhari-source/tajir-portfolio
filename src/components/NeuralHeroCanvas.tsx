import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import {
  buildNeuralConnections,
  generateBrainNeurons,
  getNeuralQualityBudget,
} from '../utils/brainAnatomy';
import { createNeuralBrain3D } from './neural/NeuralBrain3D';
import { createNeuralParticles } from './neural/NeuralParticles';
import { createNeuralConnections } from './neural/NeuralConnections';
import { createNeuralLightPulses } from './neural/NeuralLightPulses';
import { createNeuralEnergySphere } from './neural/NeuralEnergySphere';
import { FloatingTechIcons } from './neural/FloatingTechIcons';

interface NeuralHeroVisualProps {
  onSelectTech: (techName: string) => void;
}

// Reusable scratch vector outside render loop to guarantee zero per-frame allocations
const _pointerWorld = new THREE.Vector3(99, 99, 99);

function detectWebGLSupport(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      (probeCanvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (probeCanvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      return { supported: false, isSoftwareGl: false };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: false };
  }
}

/**
 * Graceful static holographic fallback rendered only when WebGL is unavailable.
 */
function WebGLFallbackBrain() {
  return (
    <div
      data-testid="neural-brain-fallback"
      aria-label="Holographic AI neural brain visual"
      className="flex h-full w-full items-center justify-center p-8"
    >
      <svg viewBox="0 0 320 260" className="h-full w-full max-w-[380px]" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="fallbackBrainGlow" cx="50%" cy="48%" r="52%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#168BFF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#895CFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="130" r="118" fill="url(#fallbackBrainGlow)" />
        <ellipse
          cx="160"
          cy="132"
          rx="116"
          ry="42"
          transform="rotate(-12 160 132)"
          stroke="#00E5FF"
          strokeOpacity="0.55"
          strokeWidth="1.6"
        />
        <ellipse
          cx="160"
          cy="132"
          rx="116"
          ry="42"
          transform="rotate(14 160 132)"
          stroke="#895CFF"
          strokeOpacity="0.5"
          strokeWidth="1.4"
        />
        <path
          d="M95 142C76 136 72 106 90 88C104 72 130 62 158 64C188 62 218 74 230 98C242 120 232 146 212 154C202 158 194 162 186 168C178 176 176 196 168 206C160 208 154 198 152 184C148 166 132 156 116 154C106 153 100 146 95 142Z"
          fill="#063B83"
          fillOpacity="0.52"
          stroke="#00E5FF"
          strokeWidth="2"
        />
        <path
          d="M158 64C156 92 158 122 162 158"
          stroke="#895CFF"
          strokeWidth="1.8"
          strokeDasharray="4 4"
        />
      </svg>
    </div>
  );
}

export function NeuralHeroVisual({ onSelectTech }: NeuralHeroVisualProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    active: false,
  });
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const mount = canvasMountRef.current;
    if (!container || !mount) return;

    const { supported, isSoftwareGl } = detectWebGLSupport();
    if (!supported) {
      setWebglUnavailable(true);
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const budget = getNeuralQualityBudget(window.innerWidth);

    let width = Math.max(260, mount.clientWidth || 560);
    let height = Math.max(260, mount.clientHeight || 390);

    // 1. Renderer setup with Three.js modern color pipeline & software-WebGL guard
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.shadowMap.enabled = false;

    const canvas = renderer.domElement;
    canvas.dataset.testid = 'neural-brain-canvas';
    canvas.setAttribute('aria-label', 'Interactive 3D holographic AI neural brain visualization');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';

    // When hardware GPU runs Bloom post-processing, blend cleanly onto the dark cosmic canvas
    const useBloomComposer = !isSoftwareGl;
    if (useBloomComposer) {
      renderer.setClearColor(0x030816, 1);
      canvas.style.mixBlendMode = 'screen';
    } else {
      renderer.setClearColor(0x000000, 0);
    }

    mount.innerHTML = '';
    mount.appendChild(canvas);

    // 2. Scene, Studio Environment (RoomEnvironment) & Camera
    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 40);
    camera.position.set(0, 0.15, 6.25);

    // Balanced 3-point atmospheric lighting
    const hemiLight = new THREE.HemisphereLight('#00E5FF', '#063B83', 0.9);
    const keyLight = new THREE.DirectionalLight('#168BFF', 1.35);
    keyLight.position.set(-4, 5, 5);
    const rimLight = new THREE.DirectionalLight('#895CFF', 1.2);
    rimLight.position.set(4.5, -1.5, -4);
    scene.add(hemiLight, keyLight, rimLight);

    // 3. Assemble modular 3D Neural Brain System
    const rootGroup = new THREE.Group();
    // Slight left balance inside right column so the 5 floating tech badges sit cleanly outside the sphere
    rootGroup.position.set(budget.isMobile ? 0 : -0.18, -0.02, 0);
    scene.add(rootGroup);

    const brainContainer = new THREE.Group();
    // Heroic 3/4 oblique anatomical angle: showcases both left/right hemispheres AND full lateral silhouette
    const baseRotY = -0.52;
    const baseRotX = 0.24;
    const baseRotZ = -0.05;
    brainContainer.rotation.set(baseRotX, baseRotY, baseRotZ);
    rootGroup.add(brainContainer);

    // Procedural cortical neurons & spatial-hashed connections shared across layers
    const neurons = generateBrainNeurons(budget.cortexParticles, 9021);
    const connections = buildNeuralConnections(neurons, budget.maxConnections, 31415);

    const brain3D = createNeuralBrain3D(budget.hemisphereDetail);
    const neuralParticles = createNeuralParticles(neurons);
    const neuralConnections = createNeuralConnections(neurons, connections);
    const neuralLightPulses = createNeuralLightPulses(neurons, connections, budget.lightPulseCount);
    const energySphere = createNeuralEnergySphere(budget.sphereNodes, budget.sphereDust);

    brainContainer.add(
      brain3D.group,
      neuralConnections.lines,
      neuralParticles.mesh,
      neuralLightPulses.mesh
    );
    rootGroup.add(energySphere.group);

    // 4. Restrained Bloom Post-Processing on Hardware GPU (skipped on Software WebGL per skill)
    let composer: EffectComposer | null = null;
    let bloomPass: UnrealBloomPass | null = null;
    if (useBloomComposer) {
      composer = new EffectComposer(renderer);
      const renderPass = new RenderPass(scene, camera);
      composer.addPass(renderPass);

      bloomPass = new UnrealBloomPass(
        new THREE.Vector2(Math.max(1, Math.floor(width * 0.5)), Math.max(1, Math.floor(height * 0.5))),
        0.48, // restrained premium bloom intensity
        0.45, // soft volumetric radius
        0.36  // selective threshold so dark blues stay clean
      );
      composer.addPass(bloomPass);
      renderer.compile(scene, camera);
    }

    // 5. Context loss recovery safety
    let contextLost = false;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      setWebglUnavailable(true);
    };
    const handleContextRestored = () => {
      contextLost = false;
      setWebglUnavailable(false);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost, false);
    canvas.addEventListener('webglcontextrestored', handleContextRestored, false);

    // 6. Responsive ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextW = Math.max(240, Math.floor(entry.contentRect.width));
      const nextH = Math.max(240, Math.floor(entry.contentRect.height));
      if (nextW === width && nextH === height) return;
      width = nextW;
      height = nextH;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      if (composer) {
        composer.setSize(width, height);
      }
      if (bloomPass) {
        bloomPass.resolution.set(Math.max(1, Math.floor(width * 0.5)), Math.max(1, Math.floor(height * 0.5)));
      }
      if (prefersReducedMotion) {
        renderFrame(1.4, 0);
      }
    });
    resizeObserver.observe(mount);

    // 7. Visibility Pause (IntersectionObserver) — pauses animation when scrolled off-screen
    let isVisible = true;
    let disposed = false;
    let frameId = 0;
    let isTimeoutId = false;
    let lastTimeMs = performance.now();
    let elapsedSec = 1.4; // start mid-wave for rich initial frame

    const clearScheduledFrame = () => {
      if (isTimeoutId) {
        window.clearTimeout(frameId);
      } else {
        window.cancelAnimationFrame(frameId);
      }
      frameId = 0;
    };

    // Software-WebGL fence pacing per threejs SKILL.md §2.3
    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            isTimeoutId = true;
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            isTimeoutId = true;
            frameId = window.setTimeout(cb, 80);
          }
        };
        isTimeoutId = true;
        frameId = window.setTimeout(poll, 5);
      } else {
        isTimeoutId = true;
        frameId = window.setTimeout(cb, 90);
      }
    };

    const renderFrame = (elapsed: number, dt: number) => {
      if (disposed || contextLost) return;

      const ptr = pointerRef.current;
      // Exponential frame-rate independent damping for silky parallax response
      const dampSpeed = 4.2;
      ptr.currentX = THREE.MathUtils.damp(ptr.currentX, isCoarsePointer ? 0 : ptr.targetX, dampSpeed, dt || 0.016);
      ptr.currentY = THREE.MathUtils.damp(ptr.currentY, isCoarsePointer ? 0 : ptr.targetY, dampSpeed, dt || 0.016);

      // Gentle floating levitation & natural organic idle rotation
      brainContainer.position.y = Math.sin(elapsed * 0.95) * 0.065;
      const idleYaw = Math.sin(elapsed * 0.34) * (budget.isMobile ? 0.24 : 0.16);
      const idlePitch = Math.cos(elapsed * 0.26) * 0.055;

      brainContainer.rotation.y = baseRotY + idleYaw + ptr.currentX * 0.32;
      brainContainer.rotation.x = baseRotX + idlePitch + ptr.currentY * 0.19;
      brainContainer.rotation.z = baseRotZ - ptr.currentX * 0.05;

      // Subtle camera parallax depth shift
      camera.position.x = THREE.MathUtils.damp(camera.position.x, ptr.currentX * 0.28, 3.2, dt || 0.016);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.15 - ptr.currentY * 0.18, 3.2, dt || 0.016);
      camera.lookAt(rootGroup.position.x, 0, 0);

      // Map normalized cursor onto approximate brain-space interaction point
      if (ptr.active && !isCoarsePointer) {
        _pointerWorld.set(ptr.currentX * 1.15, -ptr.currentY * 0.85, 0.72);
      } else {
        _pointerWorld.set(99, 99, 99);
      }

      // Advance all neural subsystems
      brain3D.update(elapsed, _pointerWorld);
      neuralParticles.update(elapsed, _pointerWorld);
      neuralConnections.update(elapsed);
      neuralLightPulses.update(elapsed);
      energySphere.update(elapsed, dt);

      if (composer && !isSoftwareGl) {
        composer.render();
      } else {
        renderer.render(scene, camera);
      }
    };

    const tick = () => {
      if (disposed || !isVisible || contextLost) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTimeMs) / 1000));
      lastTimeMs = now;
      elapsedSec += dt;

      renderFrame(elapsedSec, dt);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        isTimeoutId = false;
        frameId = window.requestAnimationFrame(tick);
      }
    };

    // Always render initial pristine frame immediately
    renderFrame(elapsedSec, 0.016);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const visibleNow = Boolean(entries[0]?.isIntersecting);
        if (visibleNow === isVisible) return;
        isVisible = visibleNow;
        if (isVisible && !prefersReducedMotion && !disposed) {
          lastTimeMs = performance.now();
          clearScheduledFrame();
          if (isSoftwareGl) afterDraw(tick);
          else {
            isTimeoutId = false;
            frameId = window.requestAnimationFrame(tick);
          }
        } else {
          clearScheduledFrame();
        }
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    if (!prefersReducedMotion) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        isTimeoutId = false;
        frameId = window.requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      clearScheduledFrame();
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      brain3D.dispose();
      neuralParticles.dispose();
      neuralConnections.dispose();
      neuralLightPulses.dispose();
      energySphere.dispose();
      envRT.dispose();
      if (composer) {
        composer.dispose();
      }
      renderer.dispose();
      if (canvas.parentElement === mount) {
        mount.removeChild(canvas);
      }
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerRef.current.active = true;
  };

  const handlePointerLeave = () => {
    pointerRef.current.targetX = 0;
    pointerRef.current.targetY = 0;
    pointerRef.current.active = false;
  };

  return (
    <div
      ref={containerRef}
      data-renderer={webglUnavailable ? 'fallback' : 'webgl'}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex h-[320px] w-full max-w-[610px] items-center justify-center sm:h-[370px] lg:h-[395px]"
    >
      {/* Soft Volumetric Atmospheric Backdrop Aura behind 3D Brain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full opacity-75"
        style={{
          background:
            'radial-gradient(circle at 47% 50%, rgba(0,229,255,0.18) 0%, rgba(22,139,255,0.12) 34%, rgba(137,92,255,0.09) 56%, rgba(3,8,22,0) 74%)',
        }}
      />

      {/* Dedicated Isolated WebGL Canvas Container (or graceful fallback if WebGL unavailable) */}
      {webglUnavailable ? (
        <WebGLFallbackBrain />
      ) : (
        <div
          ref={canvasMountRef}
          className="relative z-[2] h-full w-full"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 84% 84% at 48% 50%, black 66%, transparent 100%)',
            maskImage:
              'radial-gradient(ellipse 84% 84% at 48% 50%, black 66%, transparent 100%)',
          }}
        />
      )}

      {/* Floating Code Window & 5 Glowing Tech Badges positioned clear of brain & hero text */}
      <FloatingTechIcons onSelectTech={onSelectTech} />
    </div>
  );
}
