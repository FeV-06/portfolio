"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface MirageScene3DProps {
  className?: string;
}

export function MirageScene3D({ className = "" }: MirageScene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL availability
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 4.2;

    // Root group for all 3D scene elements
    const sceneGroup = new THREE.Group();
    scene.add(sceneGroup);

    // ── 1. Central Celestial Core: Shaded Glass/Metallic Icosahedral Sphere ──
    const coreGeo = new THREE.IcosahedronGeometry(1.05, 32);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x08080a,
      emissive: 0x050508,
      roughness: 0.12,
      metalness: 0.88,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.95,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sceneGroup.add(coreMesh);

    // Inner wireframe lattice with faint amber tint
    const wireGeo = new THREE.IcosahedronGeometry(1.06, 4);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xca8a04,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    sceneGroup.add(wireMesh);

    // ── 2. Segmented Orbital Corona Rings ──
    const ringGroup = new THREE.Group();
    sceneGroup.add(ringGroup);

    const createDashedRing = (radius: number, segments: number, color: number, opacity: number) => {
      const ringGeo = new THREE.BufferGeometry();
      const positions: number[] = [];
      const step = (Math.PI * 2) / segments;

      for (let i = 0; i < segments; i++) {
        // Draw alternate dash segments
        if (i % 2 === 0) {
          const a1 = i * step;
          const a2 = (i + 0.7) * step;
          positions.push(Math.cos(a1) * radius, Math.sin(a1) * radius, 0);
          positions.push(Math.cos(a2) * radius, Math.sin(a2) * radius, 0);
        }
      }

      ringGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      const ringMat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity,
        linewidth: 1,
      });
      return new THREE.LineSegments(ringGeo, ringMat);
    };

    const ring1 = createDashedRing(1.45, 120, 0xf0f0f0, 0.45);
    ring1.rotation.x = Math.PI * 0.22;
    ringGroup.add(ring1);

    const ring2 = createDashedRing(1.68, 80, 0xca8a04, 0.35);
    ring2.rotation.x = -Math.PI * 0.18;
    ring2.rotation.y = Math.PI * 0.15;
    ringGroup.add(ring2);

    const ring3 = createDashedRing(1.92, 160, 0xffffff, 0.2);
    ring3.rotation.z = Math.PI * 0.3;
    ringGroup.add(ring3);

    // ── 3. Floating 3D Star / Dust Particle Field ──
    const particleCount = 450;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleScales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const radius = 1.3 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);
      particleScales[i] = Math.random() * 0.02 + 0.008;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xf5f5f5,
      size: 0.022,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    sceneGroup.add(particles);

    // ── 4. Cinematic Lighting Setup ──
    const ambientLight = new THREE.AmbientLight(0x0a0a10, 2.5);
    scene.add(ambientLight);

    // Main warm specular key light
    const keyLight = new THREE.DirectionalLight(0xfff4e0, 3.2);
    keyLight.position.set(4, 3, 4);
    scene.add(keyLight);

    // Cold rim backlight
    const rimLight = new THREE.DirectionalLight(0x38bdf8, 2.0);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    // Dynamic mouse cursor point light
    const cursorLight = new THREE.PointLight(0xca8a04, 3.0, 6);
    cursorLight.position.set(0, 0, 2.5);
    scene.add(cursorLight);

    // ── 5. Mouse Interaction & Inertia Physics ──
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let isDragging = false;
    let prevPointerX = 0;
    let prevPointerY = 0;
    let dragVelocityX = 0;
    let dragVelocityY = 0;

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      targetX = x * 0.45;
      targetY = y * 0.35;

      // Update cursor point light in 3D space
      cursorLight.position.x = x * 2.2;
      cursorLight.position.y = y * 2.2;

      if (isDragging) {
        const deltaX = e.clientX - prevPointerX;
        const deltaY = e.clientY - prevPointerY;
        dragVelocityX = deltaX * 0.006;
        dragVelocityY = deltaY * 0.006;
        sceneGroup.rotation.y += dragVelocityX;
        sceneGroup.rotation.x += dragVelocityY;
        prevPointerX = e.clientX;
        prevPointerY = e.clientY;
      }
    };

    const onPointerDown = (e: MouseEvent) => {
      isDragging = true;
      prevPointerX = e.clientX;
      prevPointerY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);

    // ── 6. Resize Observer ──
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // ── 7. Render Animation Loop ──
    let animId = 0;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Smooth inertia rotation
      if (!isDragging) {
        dragVelocityX *= 0.94;
        dragVelocityY *= 0.94;
        sceneGroup.rotation.y += dragVelocityX;
        sceneGroup.rotation.x += dragVelocityY;

        // Auto orbital drift
        sceneGroup.rotation.y += delta * 0.12;
      }

      // Parallax spring interpolation
      mouseX += (targetX - mouseX) * 0.06;
      mouseY += (targetY - mouseY) * 0.06;

      sceneGroup.position.x = mouseX * 0.6;
      sceneGroup.position.y = mouseY * 0.4;
      sceneGroup.rotation.z = mouseX * 0.15;

      // Independent corona ring counter-rotation
      ring1.rotation.z += delta * 0.25;
      ring2.rotation.z -= delta * 0.18;
      ring3.rotation.y += delta * 0.15;
      wireMesh.rotation.y -= delta * 0.08;

      // Gentle floating particle breathing
      particles.rotation.y += delta * 0.04;
      particles.rotation.x = Math.sin(time * 0.3) * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      resizeObserver.disconnect();

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none ${className}`}
      title="Drag to orbit 3D sphere"
    />
  );
}
