import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, Eye, Sun, Moon, Layers } from 'lucide-react';
import { afterDraw, detectSoftwareWebGL, disposeSceneResources } from '../utils/webglUtils';
import { useLanguage } from '../i18n/LanguageContext';

export type CameraPreset = 'overview' | 'louvers' | 'plinth';
export type LightingMood = 'golden' | 'evening';

interface SpatialSculptureCanvasProps {
  activePreset: CameraPreset;
  activeMood: LightingMood;
  onPresetChange: (preset: CameraPreset) => void;
  onMoodChange: (mood: LightingMood) => void;
}

// Pre-allocated camera presets (module scope, zero GC)
const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number]; label: string }
> = {
  overview: {
    pos: [5.4, 3.2, 6.2],
    target: [0, 1.15, 0],
    label: 'Atrium Overview',
  },
  louvers: {
    pos: [-3.4, 2.3, 4.4],
    target: [0.4, 1.4, -0.6],
    label: 'Walnut Louvers',
  },
  plinth: {
    pos: [2.6, 1.35, 3.8],
    target: [0, 0.75, 0.2],
    label: 'Travertine Plinth',
  },
};

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

/**
 * Interactive 3D Architectural Pavilion for the Design Process & 3D Visualization showcase.
 * Composite 10-part procedural interior vignette with Studio PBR reflections,
 * smooth exponential camera damping, and a collapsible bottom control dock.
 */
export const SpatialSculptureCanvas: React.FC<SpatialSculptureCanvasProps> = ({
  activePreset,
  activeMood,
  onPresetChange,
  onMoodChange,
}) => {
  const { t } = useLanguage();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [wireframeMode, setWireframeMode] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const presetRef = useRef<CameraPreset>(activePreset);
  const moodRef = useRef<LightingMood>(activeMood);
  const wireframeRef = useRef<boolean>(wireframeMode);
  const transitionActiveRef = useRef<boolean>(false);

  // Sync props to mutable refs without tearing down WebGL context
  useEffect(() => {
    presetRef.current = activePreset;
    transitionActiveRef.current = true;
  }, [activePreset]);

  useEffect(() => {
    moodRef.current = activeMood;
  }, [activeMood]);

  useEffect(() => {
    wireframeRef.current = wireframeMode;
  }, [wireframeMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x181615);
    scene.fog = new THREE.FogExp2(0x181615, 0.045);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(...CAMERA_PRESETS.overview.pos);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.overview.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.minDistance = 3.2;
    controls.maxDistance = 11.5;
    controls.enablePan = false;
    controls.addEventListener('start', () => {
      transitionActiveRef.current = false;
    });

    // Procedural travertine grain canvas texture (SRGBColorSpace)
    const createTravertineTexture = () => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#E5DDD0';
        ctx.fillRect(0, 0, 256, 256);
        for (let i = 0; i < 60; i++) {
          const y = Math.random() * 256;
          ctx.fillStyle = i % 2 === 0 ? 'rgba(184, 151, 104, 0.12)' : 'rgba(110, 101, 94, 0.08)';
          ctx.fillRect(0, y, 256, 1 + Math.random() * 4);
        }
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      return tex;
    };

    const travertineTex = createTravertineTexture();

    // Lighting rig (warm key + cool hemisphere + cove accent)
    const keyLight = new THREE.DirectionalLight(0xffe8c8, 2.2);
    keyLight.position.set(5, 8, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(0xd9e4f5, 0x3b2b1e, 0.75);
    scene.add(hemiLight);

    const coveLight = new THREE.PointLight(0xffb978, 2.6, 9, 2);
    coveLight.position.set(0, 2.55, -1.2);
    scene.add(coveLight);

    // Materials library (varied roughness & metalness)
    const materialsList: THREE.MeshStandardMaterial[] = [];

    const travertineMat = new THREE.MeshStandardMaterial({
      map: travertineTex,
      color: 0xebe3d7,
      roughness: 0.72,
      metalness: 0.04,
    });
    const walnutMat = new THREE.MeshStandardMaterial({
      color: 0x4a3425,
      roughness: 0.52,
      metalness: 0.06,
    });
    const brassMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4b98c,
      metalness: 0.94,
      roughness: 0.18,
      anisotropy: 0.8,
    });
    const boucleMat = new THREE.MeshStandardMaterial({
      color: 0xf4efe6,
      roughness: 0.92,
      metalness: 0.0,
    });
    const charcoalFloorMat = new THREE.MeshStandardMaterial({
      color: 0x221f1d,
      roughness: 0.84,
      metalness: 0.05,
    });
    const glowMat = new THREE.MeshStandardMaterial({
      color: 0xffe4b8,
      emissive: 0xffc778,
      emissiveIntensity: 1.6,
      roughness: 0.3,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xeef2f5,
      metalness: 0,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.86,
      transparent: true,
      opacity: isSoftwareGl ? 0.35 : 1,
      ior: 1.5,
      thickness: 0.3,
    });

    materialsList.push(travertineMat, walnutMat, brassMat, boucleMat, charcoalFloorMat, glowMat, glassMat);

    // Pavilion Group (Composite 10-part architectural model)
    const pavilion = new THREE.Group();
    scene.add(pavilion);

    // 1. Ground plane
    const floor = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 0.08, 48), charcoalFloorMat);
    floor.position.y = -0.04;
    floor.receiveShadow = true;
    pavilion.add(floor);

    // 2. Contact shadow radial gradient beneath plinth
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(64, 64, 12, 64, 64, 64);
      grad.addColorStop(0, 'rgba(0,0,0,0.55)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 128, 128);
    }
    const contactTex = new THREE.CanvasTexture(shadowCanvas);
    const contactPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5.8, 4.4),
      new THREE.MeshBasicMaterial({
        map: contactTex,
        transparent: true,
        depthWrite: false,
      })
    );
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.y = 0.015;
    pavilion.add(contactPlane);

    // 3. Stepped Travertine Architectural Plinth
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.22, 3.0), travertineMat);
    plinth.position.set(0, 0.13, 0);
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    pavilion.add(plinth);

    // 4. Sculpted Travertine Hearth Wall
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.7, 0.28), travertineMat);
    backWall.position.set(0, 1.59, -1.15);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    pavilion.add(backWall);

    // 5. Recessed Illuminated Cove Strip
    const coveBar = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.05, 0.06), glowMat);
    coveBar.position.set(0, 2.75, -0.98);
    pavilion.add(coveBar);

    // 6. Fluted Walnut Timber Louver Screen (InstancedMesh for performance)
    const slatCount = 24;
    const slatGeo = new THREE.BoxGeometry(0.055, 2.65, 0.11);
    const slats = new THREE.InstancedMesh(slatGeo, walnutMat, slatCount);
    slats.castShadow = true;
    slats.receiveShadow = true;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < slatCount; i++) {
      const xPos = -1.75 + i * 0.15;
      dummy.position.set(xPos, 1.56, -0.95);
      dummy.rotation.set(0, 0.22, 0);
      dummy.updateMatrix();
      slats.setMatrixAt(i, dummy.matrix);
    }
    slats.instanceMatrix.needsUpdate = true;
    slats.computeBoundingSphere();
    pavilion.add(slats);

    // 7. Brushed Champagne Brass Portal Arch (Beveled ExtrudeGeometry)
    const archShape = new THREE.Shape();
    archShape.moveTo(-0.85, 0);
    archShape.lineTo(-0.85, 1.5);
    archShape.absarc(0, 1.5, 0.85, Math.PI, 0, true);
    archShape.lineTo(0.85, 0);
    archShape.lineTo(0.76, 0);
    archShape.lineTo(0.76, 1.5);
    archShape.absarc(0, 1.5, 0.76, 0, Math.PI, false);
    archShape.lineTo(-0.76, 0);
    archShape.closePath();

    const archGeo = new THREE.ExtrudeGeometry(archShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 3,
    });
    const brassArch = new THREE.Mesh(archGeo, brassMat);
    brassArch.position.set(0.85, 0.24, -0.25);
    brassArch.rotation.y = -0.35;
    brassArch.castShadow = true;
    pavilion.add(brassArch);

    // 8. Frosted Glass Partition Panel
    const glassPanel = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.2, 1.55), glassMat);
    glassPanel.position.set(-1.55, 1.34, 0.25);
    pavilion.add(glassPanel);

    // 9. Curved Ivory Bouclé Monolith Bench + Brass Legs
    const benchSeat = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.28, 0.68), boucleMat);
    benchSeat.position.set(-0.35, 0.56, 0.45);
    benchSeat.castShadow = true;
    benchSeat.receiveShadow = true;
    pavilion.add(benchSeat);

    const benchLegL = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 16), brassMat);
    benchLegL.position.set(-1.05, 0.35, 0.45);
    const benchLegR = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 16), brassMat);
    benchLegR.position.set(0.35, 0.35, 0.45);
    pavilion.add(benchLegL, benchLegR);

    // 10. Sculptural Suspended Brass Halo Chandelier
    const chandelierGroup = new THREE.Group();
    const haloRing = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.025, 16, 64), brassMat);
    haloRing.rotation.x = Math.PI / 2;
    const haloGlow = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.012, 12, 64), glowMat);
    haloGlow.rotation.x = Math.PI / 2;
    haloGlow.position.y = -0.02;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.9, 8), brassMat);
    stem.position.y = 0.45;
    chandelierGroup.add(haloRing, haloGlow, stem);
    chandelierGroup.position.set(-0.2, 2.35, 0.35);
    pavilion.add(chandelierGroup);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const clock = new THREE.Clock();
    let rafId = 0;
    let timerId = 0;
    let disposed = false;
    let isVisible = false;
    let isDocumentHidden = document.hidden;
    let running = false;

    const scheduleNext = () => {
      if (disposed || !isVisible || isDocumentHidden) {
        running = false;
        return;
      }
      running = true;
      if (isSoftwareGl) {
        afterDraw(renderer, tick, (id) => {
          timerId = id;
        });
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      if (disposed || !isVisible || isDocumentHidden) {
        running = false;
        return;
      }
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Update wireframe state smoothly
      const wf = wireframeRef.current;
      materialsList.forEach((m) => {
        if (m.wireframe !== wf) m.wireframe = wf;
      });

      // Mood lighting interpolation
      const isGolden = moodRef.current === 'golden';
      keyLight.intensity = THREE.MathUtils.damp(keyLight.intensity, isGolden ? 2.4 : 0.75, 4, delta);
      coveLight.intensity = THREE.MathUtils.damp(coveLight.intensity, isGolden ? 1.8 : 4.2, 4, delta);
      glowMat.emissiveIntensity = THREE.MathUtils.damp(
        glowMat.emissiveIntensity,
        isGolden ? 1.2 : 2.5,
        4,
        delta
      );

      // Gentle halo chandelier float
      chandelierGroup.position.y = 2.35 + Math.sin(elapsed * 0.9) * 0.025;
      chandelierGroup.rotation.y = elapsed * 0.12;

      // Smooth damped camera preset transition
      if (transitionActiveRef.current) {
        const preset = CAMERA_PRESETS[presetRef.current];
        _targetPos.set(...preset.pos);
        _targetLook.set(...preset.target);
        const alpha = 1 - Math.exp(-4.5 * delta);
        camera.position.lerp(_targetPos, alpha);
        controls.target.lerp(_targetLook, alpha);
        if (camera.position.distanceTo(_targetPos) < 0.02) {
          transitionActiveRef.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      scheduleNext();
    };

    const resumeIfNeeded = () => {
      if (disposed || running || !isVisible || isDocumentHidden) return;
      clock.getDelta();
      tick();
    };

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = entry?.isIntersecting ?? false;
        if (isVisible) {
          resumeIfNeeded();
        } else {
          cancelAnimationFrame(rafId);
          clearTimeout(timerId);
          running = false;
        }
      },
      { rootMargin: '120px 0px', threshold: 0.01 }
    );
    visibilityObserver.observe(container);

    const handleVisibilityChange = () => {
      isDocumentHidden = document.hidden;
      if (isDocumentHidden) {
        cancelAnimationFrame(rafId);
        clearTimeout(timerId);
        running = false;
      } else {
        resumeIfNeeded();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    // Render one initial frame so first scroll-in is instantaneous without pop-in
    renderer.render(scene, camera);

    return () => {
      disposed = true;
      running = false;
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      travertineTex.dispose();
      contactTex.dispose();
      envTex.dispose();
      disposeSceneResources(scene);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[380px] sm:h-[470px] lg:h-[520px] xl:h-[560px] rounded-xl overflow-hidden bg-[#181615] border border-[#2A2624]">
      {/* Isolated WebGL mount container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top-Left Minimal Spec Label (No backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between">
        <div className="bg-[#181615]/85 border border-white/10 px-3 sm:px-3.5 py-2 rounded-lg text-[11px] sm:text-xs text-[#F7F4EF] max-w-full leading-snug">
          <span className="font-mono text-[#D4B98C] mr-2">
            {t.visualization.studyTag}
          </span>
          <span>{t.visualization.canvasDragLabel}</span>
        </div>
      </div>

      {/* Collapsible Bottom Control Dock (Solid/RGBA surfaces, zero backdrop-filter) */}
      <div className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] max-w-2xl flex flex-col items-center pointer-events-none">
        <button
          type="button"
          onClick={() => setDockCollapsed((prev) => !prev)}
          className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#181615]/90 border border-white/15 text-[11px] font-medium text-[#EAE3D8] hover:text-[#D4B98C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>{t.visualization.showControls}</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>{t.visualization.hideControls}</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="pointer-events-auto w-full bg-[#181615]/92 border border-white/15 rounded-xl p-1.5 sm:p-2.5 flex flex-wrap items-center justify-center sm:justify-between gap-1.5 sm:gap-2 shadow-xl">
            {/* Camera Presets */}
            <div className="flex items-center justify-center gap-1 flex-wrap max-w-full">
              {(Object.keys(CAMERA_PRESETS) as CameraPreset[]).map((key) => {
                const isActive = activePreset === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onPresetChange(key)}
                    className={`inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#B89768] text-[#181615]'
                        : 'text-[#EAE3D8]/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.visualization.presets[key]}</span>
                  </button>
                );
              })}
            </div>

            {/* Lighting & Wireframe Controls */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-full">
              <button
                type="button"
                onClick={() =>
                  onMoodChange(activeMood === 'golden' ? 'evening' : 'golden')
                }
                className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium bg-white/8 text-[#EAE3D8] hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {activeMood === 'golden' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-[#D4B98C] shrink-0" />
                    <span>{t.visualization.moods.golden}</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[#D4B98C] shrink-0" />
                    <span>{t.visualization.moods.evening}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setWireframeMode((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  wireframeMode
                    ? 'bg-[#D4B98C] text-[#181615]'
                    : 'bg-white/8 text-[#EAE3D8] hover:bg-white/15'
                }`}
              >
                <Layers className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {wireframeMode
                    ? t.visualization.wireframeMaterials
                    : t.visualization.wireframeCad}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
