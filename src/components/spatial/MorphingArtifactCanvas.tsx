"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useStageStore, type SectionId } from "@/store/useStageStore";

interface SectionMorphTarget {
  morphStrength: number;
  wireScale: number;
  ringTilt: number;
  spinSpeed: number;
  coreColor: number;
  accentColor: number;
}

const MORPH_TARGETS: Record<SectionId, SectionMorphTarget> = {
  overview: {
    morphStrength: 0.22,
    wireScale: 1.24,
    ringTilt: 0.45,
    spinSpeed: 0.35,
    coreColor: 0x24160b,
    accentColor: 0xf59e0b,
  },
  about: {
    morphStrength: 0.14,
    wireScale: 1.38,
    ringTilt: 0.85,
    spinSpeed: 0.48,
    coreColor: 0x1c140d,
    accentColor: 0xfde68a,
  },
  projects: {
    morphStrength: 0.34,
    wireScale: 1.5,
    ringTilt: 1.25,
    spinSpeed: 0.62,
    coreColor: 0x29180a,
    accentColor: 0xf59e0b,
  },
  films: {
    morphStrength: 0.28,
    wireScale: 1.32,
    ringTilt: 0.2,
    spinSpeed: 0.72,
    coreColor: 0x20130a,
    accentColor: 0xfbbf24,
  },
  reels: {
    morphStrength: 0.38,
    wireScale: 1.42,
    ringTilt: 1.05,
    spinSpeed: 0.8,
    coreColor: 0x1f140d,
    accentColor: 0xfde68a,
  },
  education: {
    morphStrength: 0.18,
    wireScale: 1.28,
    ringTilt: 0.6,
    spinSpeed: 0.38,
    coreColor: 0x1b120b,
    accentColor: 0xf59e0b,
  },
  certifications: {
    morphStrength: 0.16,
    wireScale: 1.36,
    ringTilt: 0.95,
    spinSpeed: 0.44,
    coreColor: 0x24170c,
    accentColor: 0xfbbf24,
  },
  achievements: {
    morphStrength: 0.26,
    wireScale: 1.46,
    ringTilt: 0.35,
    spinSpeed: 0.56,
    coreColor: 0x26170b,
    accentColor: 0xf59e0b,
  },
  contact: {
    morphStrength: 0.12,
    wireScale: 1.22,
    ringTilt: 0.5,
    spinSpeed: 0.3,
    coreColor: 0x1e130b,
    accentColor: 0xfde68a,
  },
};

function canRunWebGL(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  if (nav.connection?.saveData) return false;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) {
    return false;
  }
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function MorphingArtifactCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeSection = useStageStore((s) => s.activeSection);
  const activeSectionRef = useRef<SectionId>("overview");
  const [readyToMount, setReadyToMount] = useState(false);

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  // Mount WebGL cleanly once dynamically loaded
  useEffect(() => {
    if (!canRunWebGL()) return;
    const id = requestAnimationFrame(() => setReadyToMount(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!readyToMount) return;
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x150d07, 0.085);

    const camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / window.innerHeight,
      0.1,
      50
    );
    camera.position.set(0, 0.2, 6.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: isMobile ? "low-power" : "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xfde68a, 0.7);
    scene.add(ambient);

    const goldLight = new THREE.PointLight(0xf59e0b, 4.5, 18);
    goldLight.position.set(3.2, 2.5, 3.8);
    scene.add(goldLight);

    const coolRim = new THREE.PointLight(0xf8fafc, 2.4, 16);
    coolRim.position.set(-3.5, -1.8, 2.5);
    scene.add(coolRim);

    // Artifact Root Group (offset right on desktop so left reading column stays super crisp)
    const artifactGroup = new THREE.Group();
    const updateGroupOffset = () => {
      const wide = window.innerWidth >= 1024;
      artifactGroup.position.set(wide ? 1.9 : 0, wide ? 0.05 : 0.2, -0.4);
      artifactGroup.scale.setScalar(wide ? 1.0 : 0.74);
    };
    updateGroupOffset();
    scene.add(artifactGroup);

    // 1. Morphing Liquid-Gold & Obsidian Core
    const detail = isMobile ? 2 : 4;
    const coreGeo = new THREE.IcosahedronGeometry(1.22, detail);
    const basePositions = new Float32Array(
      coreGeo.attributes.position.array.length
    );
    basePositions.set(coreGeo.attributes.position.array);

    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x24160b,
      emissive: 0x451a03,
      emissiveIntensity: 0.45,
      metalness: 0.88,
      roughness: 0.2,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    artifactGroup.add(coreMesh);

    // 2. Outer Wireframe Crystal Lattice
    const wireGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      wireframe: true,
      transparent: true,
      opacity: 0.26,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    artifactGroup.add(wireMesh);

    // 3. Dual Kinetic Orbital Rings
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0.35,
    });
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.88, 0.012, 8, 72),
      ring1Mat
    );
    ring1.rotation.x = 1.1;
    artifactGroup.add(ring1);

    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xf8fafc,
      transparent: true,
      opacity: 0.18,
    });
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.22, 0.009, 8, 72),
      ring2Mat
    );
    ring2.rotation.y = 0.7;
    artifactGroup.add(ring2);

    // 4. Stardust Field
    const starCount = isMobile ? 90 : 210;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233 + 1.7) * 28411.12;
      const s3 = Math.sin(i * 41.13 + 3.1) * 19384.42;
      starPositions[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 14;
      starPositions[i * 3 + 1] = ((s2 - Math.floor(s2)) - 0.5) * 9;
      starPositions[i * 3 + 2] = ((s3 - Math.floor(s3)) - 0.5) * 7 - 1.5;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(starPositions, 3)
    );
    const starMat = new THREE.PointsMaterial({
      color: 0xfde68a,
      size: 0.04,
      transparent: true,
      opacity: 0.45,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Smooth interpolated state
    let pointerX = 0;
    let pointerY = 0;
    let smoothPX = 0;
    let smoothPY = 0;
    let currentMorph = 0.22;
    let currentWireScale = 1.24;
    let currentRingTilt = 0.45;
    let currentSpin = 0.35;
    let isVisible = true;
    let rafId = 0;
    const clock = new THREE.Clock();

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      updateGroupOffset();
    };

    const onVisibility = () => {
      isVisible = !document.hidden;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      // Keep GPU calm while inside top frames of the 400dvh video intro
      const heroThreshold = window.innerHeight * 2.1;
      const inPortfolio = window.scrollY >= heroThreshold;
      const fadeAlpha = inPortfolio
        ? Math.min(1, (window.scrollY - heroThreshold) / (window.innerHeight * 0.8))
        : 0;

      if (container) {
        container.style.opacity = String(fadeAlpha);
      }
      if (fadeAlpha <= 0.01) return;

      const t = clock.getElapsedTime();
      const target = MORPH_TARGETS[activeSectionRef.current];

      currentMorph += (target.morphStrength - currentMorph) * 0.05;
      currentWireScale += (target.wireScale - currentWireScale) * 0.05;
      currentRingTilt += (target.ringTilt - currentRingTilt) * 0.05;
      currentSpin += (target.spinSpeed - currentSpin) * 0.05;
      smoothPX += (pointerX - smoothPX) * 0.06;
      smoothPY += (pointerY - smoothPY) * 0.06;

      // Real-time liquid-metal vertex displacement
      const pos = coreGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const bx = basePositions[i * 3];
        const by = basePositions[i * 3 + 1];
        const bz = basePositions[i * 3 + 2];
        const wave =
          Math.sin(bx * 2.1 + t * 1.35) *
          Math.cos(by * 2.3 + t * 1.15) *
          Math.sin(bz * 2.0 + t * 0.9);
        const factor = 1 + wave * currentMorph;
        pos.setXYZ(i, bx * factor, by * factor, bz * factor);
      }
      pos.needsUpdate = true;
      coreGeo.computeVertexNormals();

      coreMesh.rotation.y += 0.004 * currentSpin;
      coreMesh.rotation.x = smoothPY * 0.25;

      wireMesh.scale.setScalar(currentWireScale);
      wireMesh.rotation.y -= 0.003 * currentSpin;
      wireMesh.rotation.x += 0.002 * currentSpin;

      ring1.rotation.x = currentRingTilt + Math.sin(t * 0.4) * 0.15;
      ring1.rotation.z += 0.005 * currentSpin;
      ring2.rotation.y = currentRingTilt * 0.7 + t * 0.18;

      stars.rotation.y = smoothPX * 0.12 + t * 0.015;
      stars.rotation.x = smoothPY * 0.08;

      camera.position.x = smoothPX * 0.35;
      camera.position.y = 0.2 - smoothPY * 0.25;
      camera.lookAt(artifactGroup.position.x * 0.4, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ring1.geometry.dispose();
      ring1Mat.dispose();
      ring2.geometry.dispose();
      ring2Mat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [readyToMount]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-500"
    />
  );
}
