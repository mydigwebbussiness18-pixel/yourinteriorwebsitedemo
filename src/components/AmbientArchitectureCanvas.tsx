import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { afterDraw, detectSoftwareWebGL, disposeSceneResources } from '../utils/webglUtils';

interface AmbientArchitectureCanvasProps {
  className?: string;
}

/**
 * Subtle, luxury Three.js architectural layer featuring floating brushed champagne
 * brass geometric frames, architectural ribs, and sunlit dust motes with smooth
 * pointer & scroll parallax.
 */
export const AmbientArchitectureCanvas: React.FC<AmbientArchitectureCanvasProps> = ({
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareWebGL();
    const isMobile = window.innerWidth < 768;

    const scene = new THREE.Scene();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0, 11);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2)
    );
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Studio environment reflection for brushed brass highlights
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Warm key light + cool sky/ground fill
    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(0xeef4ff, 0x5c422c, 0.8);
    scene.add(hemiLight);

    // Composite architectural sculpture group (champagne brass + warm travertine arcs)
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    const brassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xd4b98c,
      metalness: 0.92,
      roughness: 0.22,
      anisotropy: 0.75,
      transparent: true,
      opacity: 0.72,
    });

    const hairlineGoldMat = new THREE.MeshStandardMaterial({
      color: 0xc9a978,
      metalness: 0.85,
      roughness: 0.28,
      transparent: true,
      opacity: 0.48,
    });

    // 1. Primary sculpted architectural portal ring (right-side composition anchor)
    const outerRingGeo = new THREE.TorusGeometry(2.6, 0.022, 16, 96);
    const outerRing = new THREE.Mesh(outerRingGeo, brassMaterial);
    outerRing.position.set(3.4, 0.3, -1.2);
    outerRing.rotation.set(0.25, -0.45, 0.1);
    sculptureGroup.add(outerRing);

    // 2. Inner intersecting brass ring
    const innerRingGeo = new THREE.TorusGeometry(1.85, 0.014, 14, 80);
    const innerRing = new THREE.Mesh(innerRingGeo, hairlineGoldMat);
    innerRing.position.set(3.4, 0.3, -1.2);
    innerRing.rotation.set(-0.4, 0.35, 0.2);
    sculptureGroup.add(innerRing);

    // 3. Beveled rectangular architectural frame on upper left
    const frameShape = new THREE.Shape();
    frameShape.moveTo(-1.3, -1.8);
    frameShape.lineTo(1.3, -1.8);
    frameShape.lineTo(1.3, 1.8);
    frameShape.lineTo(-1.3, 1.8);
    frameShape.closePath();

    const holePath = new THREE.Path();
    holePath.moveTo(-1.26, -1.76);
    holePath.lineTo(1.26, -1.76);
    holePath.lineTo(1.26, 1.76);
    holePath.lineTo(-1.26, 1.76);
    holePath.closePath();
    frameShape.holes.push(holePath);

    const frameGeo = new THREE.ExtrudeGeometry(frameShape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });
    frameGeo.center();
    const archFrame = new THREE.Mesh(frameGeo, hairlineGoldMat);
    archFrame.position.set(-4.1, 0.6, -2.5);
    archFrame.rotation.set(0.12, 0.38, -0.06);
    sculptureGroup.add(archFrame);

    // 4. Subtle sunlit architectural dust motes
    const moteCount = isMobile ? 45 : 90;
    const moteGeo = new THREE.BufferGeometry();
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * 16;
      motePositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      motePositions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));

    const moteMat = new THREE.PointsMaterial({
      color: 0xf4dec0,
      size: 0.042,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // Pointer and scroll state (zero-GC pre-allocated state)
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let targetScrollY = 0;
    let smoothScrollY = 0;

    let isVisible = true;
    let isDocumentHidden = document.hidden;

    const handlePointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      if (!isVisible) return;
      targetScrollY = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    const clock = new THREE.Clock();
    let rafId = 0;
    let timerId = 0;
    let disposed = false;
    let running = false;

    const scheduleNext = () => {
      if (disposed || prefersReducedMotion || !isVisible || isDocumentHidden) {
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

      smoothMouseX = THREE.MathUtils.damp(smoothMouseX, targetMouseX, 3.2, delta);
      smoothMouseY = THREE.MathUtils.damp(smoothMouseY, targetMouseY, 3.2, delta);
      smoothScrollY = THREE.MathUtils.damp(smoothScrollY, targetScrollY, 4.0, delta);

      if (!prefersReducedMotion) {
        outerRing.rotation.y = -0.45 + Math.sin(elapsed * 0.22) * 0.14 + smoothMouseX * 0.18;
        outerRing.rotation.x = 0.25 + Math.cos(elapsed * 0.18) * 0.08 - smoothMouseY * 0.12;

        innerRing.rotation.z = 0.2 + elapsed * 0.06;
        innerRing.rotation.y = 0.35 - smoothMouseX * 0.14;

        archFrame.rotation.y = 0.38 + Math.sin(elapsed * 0.16) * 0.06 + smoothMouseX * 0.1;
        archFrame.position.y = 0.6 + Math.sin(elapsed * 0.4) * 0.12 + smoothScrollY * 1.1;

        motes.rotation.y = elapsed * 0.025 + smoothMouseX * 0.06;
        motes.position.y = smoothScrollY * 0.8;
      }

      camera.position.x = smoothMouseX * 0.35;
      camera.position.y = -smoothMouseY * 0.22 - smoothScrollY * 0.65;
      camera.lookAt(0, -smoothScrollY * 0.3, 0);

      renderer.render(scene, camera);

      if (prefersReducedMotion) {
        running = false;
        return;
      }
      scheduleNext();
    };

    const resumeIfNeeded = () => {
      if (disposed || running || !isVisible || isDocumentHidden) return;
      clock.getDelta();
      handleScroll();
      tick();
    };

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = entry?.isIntersecting ?? true;
        if (isVisible) {
          resumeIfNeeded();
        } else {
          cancelAnimationFrame(rafId);
          clearTimeout(timerId);
          running = false;
        }
      },
      { threshold: 0.01 }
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
    tick();

    return () => {
      disposed = true;
      running = false;
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      envTex.dispose();
      disposeSceneResources(scene);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
};
