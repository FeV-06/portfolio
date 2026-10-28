"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";

export interface Waypoint {
  id: string;
  name: string;
  tagline: string;
  badge: string;
  lat: number;
  lng: number;
  color: string; // hex
  desc: string;
  link?: string;
  slug?: string;
}

export const WAYPOINTS: Waypoint[] = [
  {
    id: "amritsar",
    name: "Base Node // Amritsar",
    tagline: "GNDU ECM '28 · Home Base",
    badge: "● ACTIVE NODE",
    lat: 31.634,
    lng: 74.8723,
    color: "#f0f0f0",
    desc: "Arch Linux daily driver, local Ollama gateways, self-hosted AI telemetry, and systems core.",
    link: "/about",
  },
  {
    id: "blinky",
    name: "Blinky: AI Desktop Tutor & Agent",
    tagline: "1st Global Overall — Namespace HACKHAZARDS' 2026",
    badge: "🏆 1ST GLOBAL",
    lat: 15.2993,
    lng: 74.124,
    color: "#a78bfa",
    desc: "Agentic tool loop with MCP schema normalization, circuit breakers, and Windows-to-Linux port across X11 & Wayland.",
    link: "https://github.com/KingSahil/Blinky",
    slug: "blinky",
  },
  {
    id: "fermas",
    name: "Fermas-VSCode: In-Editor DSA Visualizer",
    tagline: "1st Place — Velocity Hackathon 2026",
    badge: "🥇 1ST PLACE",
    lat: 28.6139,
    lng: 77.209,
    color: "#3b82f6",
    desc: "Built within 4 hours. In-editor AST step interpreter for JS/TS, Python, and Rust with zero host toolchains.",
    link: "https://github.com/Aizen-sys957/fermas-vscode",
    slug: "fermas-vscode",
  },
  {
    id: "voicenotes",
    name: "VoiceNotes: Local-First AI Voice Platform",
    tagline: "100% Offline AI Voice Notes & RAG",
    badge: "122+ TESTS PASSING",
    lat: 37.7749,
    lng: -122.4194,
    color: "#22c55e",
    desc: "Offline-first sync queue, 4-field intent router RAG gate, multi-model Ollama ladder, and Tailscale Funnel streaming.",
    slug: "voicenotes",
  },
  {
    id: "raintrace",
    name: "RainTrace: Flood & Weather Mesh",
    tagline: "Computer Vision Precipitation Telemetry",
    badge: "CV LATTICE",
    lat: 30.7333,
    lng: 76.7794,
    color: "#22d3ee",
    desc: "MobileNetV2 + GRU turns municipal traffic cameras into optical rain gauges feeding a 100m street flood mesh.",
    slug: "raintrace",
  },
];

interface GlobeScene3DProps {
  className?: string;
  activeWaypointId: string | null;
  onSelectWaypoint: (waypoint: Waypoint | null) => void;
  onWaypointScreenPos?: (pos: { x: number; y: number; visible: boolean } | null) => void;
}

// Convert Lat/Lng to Vector3 on sphere of given radius
function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return new THREE.Vector3(x, y, z);
}

// Procedural check if lat/lng is approximately land
function isLandCoordinate(lat: number, lng: number): boolean {
  // India & South Asia
  if (lat >= 6 && lat <= 36 && lng >= 68 && lng <= 95) return true;
  // East Asia & SE Asia
  if (lat >= 10 && lat <= 55 && lng >= 95 && lng <= 145) return true;
  // Central Asia & Middle East
  if (lat >= 15 && lat <= 60 && lng >= 35 && lng <= 68) return true;
  // Europe
  if (lat >= 36 && lat <= 70 && lng >= -10 && lng <= 40) return true;
  // Northern Eurasia / Russia
  if (lat >= 50 && lat <= 75 && lng >= 30 && lng <= 180) return true;
  // Africa
  if (lat >= -35 && lat <= 37 && lng >= -18 && lng <= 52) return true;
  // North America
  if (lat >= 15 && lat <= 72 && lng >= -168 && lng <= -52) return true;
  // South America
  if (lat >= -56 && lat <= 12 && lng >= -82 && lng <= -34) return true;
  // Australia & New Zealand
  if (lat >= -44 && lat <= -10 && lng >= 112 && lng <= 154) return true;
  if (lat >= -47 && lat <= -34 && lng >= 166 && lng <= 178) return true;
  // UK & Ireland
  if (lat >= 50 && lat <= 60 && lng >= -11 && lng <= 2) return true;
  // Japan
  if (lat >= 30 && lat <= 45 && lng >= 129 && lng <= 146) return true;
  return false;
}

export function GlobeScene3D({
  className = "",
  activeWaypointId,
  onSelectWaypoint,
  onWaypointScreenPos,
}: GlobeScene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeWaypointRef = useRef<string | null>(activeWaypointId);
  activeWaypointRef.current = activeWaypointId;

  const targetRotationRef = useRef<{ x: number; y: number } | null>(null);
  const currentRotationRef = useRef<{ x: number; y: number }>({ x: 0.25, y: -1.2 });
  const isDraggingRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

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

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const aspect = width / height;
    const camera = new THREE.PerspectiveCamera(40, aspect, 0.1, 100);

    const updateCameraPosition = (w: number, h: number) => {
      const asp = w / h;
      if (asp < 1.0) {
        camera.position.set(0, 0, 6.2); // Mobile portrait
      } else if (asp < 1.4) {
        camera.position.set(0, 0, 5.2); // Tablet
      } else {
        camera.position.set(0, 0, 4.6); // Desktop
      }
    };
    updateCameraPosition(width, height);

    const globeRadius = 1.75;
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Initial orientation so India / Asia faces forward
    rootGroup.rotation.x = currentRotationRef.current.x;
    rootGroup.rotation.y = currentRotationRef.current.y;

    // ── 1. Base Obsidian Sphere ──
    const sphereGeo = new THREE.SphereGeometry(globeRadius * 0.992, 64, 64);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0x05070d,
      roughness: 0.65,
      metalness: 0.2,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
      reflectivity: 0.5,
    });
    const baseSphere = new THREE.Mesh(sphereGeo, sphereMat);
    rootGroup.add(baseSphere);

    // ── 2. Latitude / Longitude Delicate Grid Lines ──
    const gridMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.07,
    });

    // Parallels (Latitudes)
    for (let lat = -60; lat <= 60; lat += 30) {
      const r = globeRadius * Math.cos((lat * Math.PI) / 180);
      const y = globeRadius * Math.sin((lat * Math.PI) / 180);
      const circleGeo = new THREE.BufferGeometry();
      const points: number[] = [];
      for (let i = 0; i <= 64; i++) {
        const theta = (i / 64) * Math.PI * 2;
        points.push(r * Math.cos(theta), y, r * Math.sin(theta));
      }
      circleGeo.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
      rootGroup.add(new THREE.Line(circleGeo, gridMat));
    }

    // Meridians (Longitudes)
    for (let lng = 0; lng < 360; lng += 45) {
      const circleGeo = new THREE.BufferGeometry();
      const points: number[] = [];
      const theta = (lng * Math.PI) / 180;
      for (let i = 0; i <= 64; i++) {
        const phi = (i / 64) * Math.PI * 2;
        points.push(
          globeRadius * Math.sin(phi) * Math.cos(theta),
          globeRadius * Math.cos(phi),
          globeRadius * Math.sin(phi) * Math.sin(theta)
        );
      }
      circleGeo.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
      rootGroup.add(new THREE.Line(circleGeo, gridMat));
    }

    // ── 3. High-Density Procedural Dot Matrix Landmasses ──
    const dotCoords: number[] = [];
    const dotColors: number[] = [];
    const baseColor = new THREE.Color(0xdbeafe);
    const faintColor = new THREE.Color(0x38bdf8);

    const latStep = 2.4;
    const lngStep = 2.4;

    for (let lat = -80; lat <= 80; lat += latStep) {
      const circumferenceAtLat = Math.cos((lat * Math.PI) / 180);
      const adjustedLngStep = lngStep / Math.max(circumferenceAtLat, 0.2);

      for (let lng = -180; lng < 180; lng += adjustedLngStep) {
        if (isLandCoordinate(lat, lng)) {
          // Add slight jitter for organic dot distribution
          const jLat = lat + (Math.random() - 0.5) * 0.8;
          const jLng = lng + (Math.random() - 0.5) * 0.8;
          const pos = latLngToVector3(jLat, jLng, globeRadius * 1.002);

          dotCoords.push(pos.x, pos.y, pos.z);

          // Subtle gradient in brightness
          const isIndia = lat >= 8 && lat <= 32 && lng >= 68 && lng <= 88;
          const c = isIndia ? baseColor : Math.random() > 0.4 ? baseColor : faintColor;
          dotColors.push(c.r, c.g, c.b);
        }
      }
    }

    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute("position", new THREE.Float32BufferAttribute(dotCoords, 3));
    dotGeo.setAttribute("color", new THREE.Float32BufferAttribute(dotColors, 3));

    const dotMat = new THREE.PointsMaterial({
      size: 0.038,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
    });
    const landPoints = new THREE.Points(dotGeo, dotMat);
    rootGroup.add(landPoints);

    // ── 4. Glowing Atmosphere Rim Halo (Fresnel Outer Shell) ──
    const atmosGeo = new THREE.SphereGeometry(globeRadius * 1.22, 48, 48);
    const atmosMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.6);
          vec3 atmosphere = vec3(0.22, 0.74, 0.97) * intensity * 1.8;
          gl_FragColor = vec4(atmosphere, intensity * 0.65);
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
    const atmosphereMesh = new THREE.Mesh(atmosGeo, atmosMat);
    scene.add(atmosphereMesh);

    // ── 5. Waypoints & Pulsing Beacon Rings ──
    const waypointGroup = new THREE.Group();
    rootGroup.add(waypointGroup);

    interface WaypointObject {
      wp: Waypoint;
      position: THREE.Vector3;
      pulseRings: THREE.Mesh[];
      pinMesh: THREE.Mesh;
    }

    const waypointObjects: WaypointObject[] = [];

    WAYPOINTS.forEach((wp) => {
      const pos = latLngToVector3(wp.lat, wp.lng, globeRadius * 1.01);
      const normal = pos.clone().normalize();

      // Pin core sphere
      const pinGeo = new THREE.SphereGeometry(0.045, 16, 16);
      const pinMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(wp.color),
      });
      const pinMesh = new THREE.Mesh(pinGeo, pinMat);
      pinMesh.position.copy(pos);
      waypointGroup.add(pinMesh);

      // 2 Concentric Pulsing Beacon Rings
      const pulseRings: THREE.Mesh[] = [];
      for (let i = 0; i < 2; i++) {
        const ringGeo = new THREE.RingGeometry(0.05, 0.075, 32);
        const ringMat = new THREE.MeshBasicMaterial({
          color: new THREE.Color(wp.color),
          transparent: true,
          opacity: 0.8,
          side: THREE.DoubleSide,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.position.copy(pos.clone().add(normal.clone().multiplyScalar(0.005)));
        ringMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
        waypointGroup.add(ringMesh);
        pulseRings.push(ringMesh);
      }

      waypointObjects.push({ wp, position: pos, pulseRings, pinMesh });
    });

    // ── 6. Luminous Trajectory Spline Arcs ──
    // Connect Amritsar base to each project
    const amritsarPos = latLngToVector3(31.634, 74.8723, globeRadius * 1.01);
    const arcGroup = new THREE.Group();
    rootGroup.add(arcGroup);

    WAYPOINTS.filter((w) => w.id !== "amritsar").forEach((targetWp) => {
      const targetPos = latLngToVector3(targetWp.lat, targetWp.lng, globeRadius * 1.01);

      // Midpoint elevated above sphere
      const mid = new THREE.Vector3()
        .addVectors(amritsarPos, targetPos)
        .multiplyScalar(0.5);
      const distance = amritsarPos.distanceTo(targetPos);
      const elevation = Math.min(globeRadius + distance * 0.45, globeRadius * 1.6);
      mid.normalize().multiplyScalar(elevation);

      const curve = new THREE.QuadraticBezierCurve3(amritsarPos, mid, targetPos);
      const curvePoints = curve.getPoints(50);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(curvePoints);

      const arcMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(targetWp.color),
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
      });

      const arcLine = new THREE.Line(arcGeo, arcMat);
      arcGroup.add(arcLine);
    });

    // ── 7. Lighting ──
    const ambientLight = new THREE.AmbientLight(0x0a1020, 2.0);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.2);
    dirLight1.position.set(6, 4, 3);
    scene.add(dirLight1);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 3.2);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    // ── 8. Interaction: Dragging & Raycasting ──
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    let isPointerDown = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;

    const onPointerDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      isPointerDown = true;
      isDraggingRef.current = false;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: MouseEvent) => {
      if (!isPointerDown) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;

      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        isDraggingRef.current = true;
      }

      velX = dx * 0.005;
      velY = dy * 0.005;

      currentRotationRef.current.y += velX;
      currentRotationRef.current.x = Math.max(
        -Math.PI * 0.45,
        Math.min(Math.PI * 0.45, currentRotationRef.current.x + velY)
      );

      prevX = e.clientX;
      prevY = e.clientY;

      // User manual drag interrupts target rotation tween
      targetRotationRef.current = null;
    };

    const onPointerUp = (e: MouseEvent) => {
      isPointerDown = false;

      // If not dragging, check for click on waypoint pins
      if (!isDraggingRef.current && container) {
        const rect = container.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

        raycaster.setFromCamera(mouse, camera);

        const pinMeshes = waypointObjects.map((o) => o.pinMesh);
        const intersects = raycaster.intersectObjects(pinMeshes, false);

        if (intersects.length > 0) {
          const hit = intersects[0].object;
          const matched = waypointObjects.find((o) => o.pinMesh === hit);
          if (matched) {
            onSelectWaypoint(matched.wp);
          }
        }
      }
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    // ── 9. Resize Handling ──
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      updateCameraPosition(w, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // ── 10. Animation Loop ──
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.1);
      const time = clock.getElapsedTime();

      // Handle Target Rotation Interpolation (Slerp-style Tween)
      if (targetRotationRef.current) {
        const tr = targetRotationRef.current;
        const cr = currentRotationRef.current;
        const speed = 4.5 * delta;

        cr.x += (tr.x - cr.x) * speed;
        cr.y += (tr.y - cr.y) * speed;

        if (Math.abs(tr.x - cr.x) < 0.002 && Math.abs(tr.y - cr.y) < 0.002) {
          cr.x = tr.x;
          cr.y = tr.y;
          targetRotationRef.current = null;
        }
      } else if (!isPointerDown) {
        // Slow ambient rotation when idle
        currentRotationRef.current.y += 0.06 * delta;
      }

      rootGroup.rotation.x = currentRotationRef.current.x;
      rootGroup.rotation.y = currentRotationRef.current.y;

      // Animate Beacon Pulsing Rings
      waypointObjects.forEach(({ wp, pulseRings }) => {
        const isFocused = wp.id === activeWaypointRef.current;
        pulseRings.forEach((ring, idx) => {
          const phase = (time * (isFocused ? 2.2 : 1.4) + idx * 0.5) % 1.0;
          const scale = 1.0 + phase * (isFocused ? 2.4 : 1.6);
          ring.scale.set(scale, scale, scale);
          const mat = ring.material as THREE.MeshBasicMaterial;
          mat.opacity = (1.0 - phase) * (isFocused ? 0.95 : 0.6);
        });
      });

      // Project Active Waypoint to 2D Screen Space for HUD card
      if (activeWaypointRef.current && onWaypointScreenPos) {
        const activeObj = waypointObjects.find((o) => o.wp.id === activeWaypointRef.current);
        if (activeObj) {
          const worldPos = activeObj.position.clone();
          activeObj.pinMesh.getWorldPosition(worldPos);

          // Vector to camera to check front vs back of globe
          const toCamera = camera.position.clone().sub(worldPos).normalize();
          const normal = worldPos.clone().normalize();
          const dot = normal.dot(toCamera);
          const isFront = dot > 0.15;

          const screenPos = worldPos.clone().project(camera);
          const px = ((screenPos.x + 1) / 2) * width;
          const py = ((-screenPos.y + 1) / 2) * height;

          onWaypointScreenPos({
            x: px,
            y: py,
            visible: isFront,
          });
        }
      } else if (onWaypointScreenPos) {
        onWaypointScreenPos(null);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      resizeObserver.disconnect();
      if (renderer.domElement.parentElement) {
        renderer.domElement.parentElement.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [onSelectWaypoint, onWaypointScreenPos]);

  // When activeWaypointId prop changes, calculate target rotation to center it facing the camera
  useEffect(() => {
    if (!activeWaypointId) {
      targetRotationRef.current = null;
      return;
    }
    const wp = WAYPOINTS.find((w) => w.id === activeWaypointId);
    if (!wp) return;

    // Convert lat/lng to target rotation angles that bring point to (0, 0, radius)
    const phi = (90 - wp.lat) * (Math.PI / 180);
    const theta = (wp.lng + 180) * (Math.PI / 180);

    const targetY = -theta + Math.PI * 0.5;
    const targetX = phi - Math.PI * 0.5;

    // Normalize targetY to avoid multi-rotation spin
    let diffY = (targetY - (currentRotationRef.current.y % (Math.PI * 2))) % (Math.PI * 2);
    if (diffY > Math.PI) diffY -= Math.PI * 2;
    if (diffY < -Math.PI) diffY += Math.PI * 2;

    targetRotationRef.current = {
      x: targetX,
      y: currentRotationRef.current.y + diffY,
    };
  }, [activeWaypointId]);

  return <div ref={containerRef} className={`relative select-none ${className}`} />;
}
