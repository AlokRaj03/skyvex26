"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const ATMOSPHERE_VERTEX = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const ATMOSPHERE_FRAGMENT = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float rim = 1.0 - max(0.0, dot(vNormal, viewDir));
    float intensity = pow(smoothstep(0.45, 1.0, rim), 2.15) * 1.1;
    vec3 blueRim = mix(vec3(0.16, 0.46, 1.0), vec3(0.55, 0.85, 1.0), rim);
    gl_FragColor = vec4(blueRim, clamp(intensity, 0.0, 0.88));
  }
`;

export function AboutEarthCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const activeRenderer = renderer;
    activeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    activeRenderer.setClearColor(0x000000, 0);
    activeRenderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 40);
    camera.position.set(0, 0.04, 3.84);

    const earthPivot = new THREE.Group();
    scene.add(earthPivot);

    // Axial tilt & directional solar lighting
    const planetGroup = new THREE.Group();
    planetGroup.rotation.z = THREE.MathUtils.degToRad(-19);
    earthPivot.add(planetGroup);

    const earthGeom = new THREE.SphereGeometry(1.06, 48, 48);
    const texLoader = new THREE.TextureLoader();
    const earthTex = texLoader.load("/mission/earth-equirect.webp", () => {
      earthTex.colorSpace = THREE.SRGBColorSpace;
      earthTex.anisotropy = Math.min(
        4,
        activeRenderer.capabilities.getMaxAnisotropy()
      );
      earthMat.needsUpdate = true;
    });
    earthTex.colorSpace = THREE.SRGBColorSpace;

    const earthMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#ffffff"),
      map: earthTex,
      roughness: 0.58,
      metalness: 0.06,
      emissive: new THREE.Color("#425c9e"),
      emissiveMap: earthTex,
      emissiveIntensity: 0.42,
    });

    const earthMesh = new THREE.Mesh(earthGeom, earthMat);
    // Start facing Eurasia / India twilight limb and golden city lights cleanly
    earthMesh.rotation.y = -3.45;
    planetGroup.add(earthMesh);

    const atmoGeom = new THREE.SphereGeometry(1.125, 48, 48);
    const atmoMat = new THREE.ShaderMaterial({
      vertexShader: ATMOSPHERE_VERTEX,
      fragmentShader: ATMOSPHERE_FRAGMENT,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const atmoMesh = new THREE.Mesh(atmoGeom, atmoMat);
    planetGroup.add(atmoMesh);

    // Tilted orange primary trajectory & subtle atmospheric glow halo
    const orbitGroup = new THREE.Group();
    orbitGroup.rotation.set(
      THREE.MathUtils.degToRad(69),
      THREE.MathUtils.degToRad(-17),
      THREE.MathUtils.degToRad(14)
    );
    earthPivot.add(orbitGroup);

    const primaryRingGeom = new THREE.TorusGeometry(1.36, 0.0046, 16, 180);
    const primaryRingMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#ff8a3d"),
      transparent: true,
      opacity: 0.92,
    });
    const primaryRing = new THREE.Mesh(primaryRingGeom, primaryRingMat);
    orbitGroup.add(primaryRing);

    const ringGlowGeom = new THREE.TorusGeometry(1.36, 0.013, 12, 180);
    const ringGlowMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#ff7b29"),
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ringGlow = new THREE.Mesh(ringGlowGeom, ringGlowMat);
    orbitGroup.add(ringGlow);

    const secondaryRingGeom = new THREE.TorusGeometry(1.52, 0.003, 12, 180);
    const secondaryRingMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#5ca8ff"),
      transparent: true,
      opacity: 0.3,
    });
    const secondaryRing = new THREE.Mesh(secondaryRingGeom, secondaryRingMat);
    orbitGroup.add(secondaryRing);

    const beaconGeom = new THREE.SphereGeometry(0.028, 16, 16);
    const beaconMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#ffd8bc"),
    });
    const beaconMesh = new THREE.Mesh(beaconGeom, beaconMat);
    orbitGroup.add(beaconMesh);

    // Key sun light + blue cool atmospheric fill light with vivid day-night rim
    const sunLight = new THREE.DirectionalLight("#fff6eb", 2.85);
    sunLight.position.set(4.4, 2.4, 3.2);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight("#3b8eff", 1.25);
    rimLight.position.set(-4.2, -1.4, -2.0);
    scene.add(rimLight);

    const ambientLight = new THREE.AmbientLight("#1e2d5c", 0.42);
    scene.add(ambientLight);

    function syncSize() {
      const rect = container?.getBoundingClientRect();
      if (!rect || rect.width < 10 || rect.height < 10) return;
      activeRenderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    }

    syncSize();

    const resizeObserver = new ResizeObserver(syncSize);
    resizeObserver.observe(container);

    let rafId = 0;
    let isVisible = true;
    const startTime = performance.now();

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function startLoop() {
      if (!rafId && isVisible) {
        rafId = window.requestAnimationFrame(renderLoop);
      }
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: "200px" }
    );
    intersectionObserver.observe(container);

    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;

    function handlePointerMove(event: PointerEvent) {
      if (prefersReducedMotion || !isVisible) return;
      const nx = (event.clientX / window.innerWidth - 0.5) * 2;
      const ny = (event.clientY / window.innerHeight - 0.5) * 2;
      targetPointerX = THREE.MathUtils.clamp(nx, -1, 1);
      targetPointerY = THREE.MathUtils.clamp(ny, -1, 1);
    }

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    function renderLoop(now: number) {
      rafId = 0;
      if (!isVisible) return;

      const elapsed = (now - startTime) * 0.001;
      const sectionEl = container?.closest<HTMLElement>(".about-mission-section");
      const progressRaw = Number(sectionEl?.dataset.missionProgress ?? "0");
      const scrollProgress = Number.isFinite(progressRaw) ? progressRaw : 0;

      currentPointerX += (targetPointerX - currentPointerX) * 0.06;
      currentPointerY += (targetPointerY - currentPointerY) * 0.06;

      if (!prefersReducedMotion) {
        earthMesh.rotation.y = -3.45 + elapsed * 0.14 + scrollProgress * 1.45;
        orbitGroup.rotation.z =
          THREE.MathUtils.degToRad(12) + elapsed * 0.08 + scrollProgress * 0.4;
        const beaconAngle = elapsed * 0.72 + scrollProgress * Math.PI;
        beaconMesh.position.set(
          Math.cos(beaconAngle) * 1.36,
          Math.sin(beaconAngle) * 1.36,
          0
        );
      } else {
        beaconMesh.position.set(1.36, 0, 0);
      }

      earthPivot.rotation.y = currentPointerX * 0.14;
      earthPivot.rotation.x = currentPointerY * 0.09;

      activeRenderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderLoop);
    }

    startLoop();

    return () => {
      stopLoop();
      window.removeEventListener("pointermove", handlePointerMove);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      earthGeom.dispose();
      earthMat.dispose();
      earthTex.dispose();
      atmoGeom.dispose();
      atmoMat.dispose();
      primaryRingGeom.dispose();
      primaryRingMat.dispose();
      ringGlowGeom.dispose();
      ringGlowMat.dispose();
      secondaryRingGeom.dispose();
      secondaryRingMat.dispose();
      beaconGeom.dispose();
      beaconMat.dispose();
      activeRenderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="about-earth-canvas-wrap"
      data-webgl-ready={webglReady ? "true" : "false"}
    >
      <div className="about-earth-halo" aria-hidden="true" />
      <canvas ref={canvasRef} className="about-earth-canvas" />
      {!webglReady ? (
        <div className="about-earth-fallback" aria-hidden="true" />
      ) : null}
    </div>
  );
}
