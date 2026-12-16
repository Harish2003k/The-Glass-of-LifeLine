import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Utility: Generate high-contrast procedural Earth continent map canvas
function createProceduralEarthTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Deep Ocean Blue-Black Base
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, 1024);
  oceanGrad.addColorStop(0, '#020b18');
  oceanGrad.addColorStop(0.5, '#04152d');
  oceanGrad.addColorStop(1, '#020b18');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, 2048, 1024);

  // Bathymetric Latitude/Longitude coordinate grid lines
  ctx.strokeStyle = 'rgba(6, 182, 212, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 2048; x += 64) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1024); ctx.stroke();
  }
  for (let y = 0; y <= 1024; y += 64) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(2048, y); ctx.stroke();
  }

  // Draw procedural continental landmasses with neon cyber coastline aesthetics
  ctx.fillStyle = '#082f49';
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 2.5;
  ctx.shadowColor = '#38bdf8';
  ctx.shadowBlur = 8;

  const drawLand = (coords) => {
    ctx.beginPath();
    coords.forEach(([x, y], idx) => {
      const px = (x / 360) * 2048;
      const py = (y / 180) * 1024;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };

  // North America
  drawLand([[40, 120], [80, 100], [140, 100], [160, 180], [140, 260], [100, 320], [80, 420], [60, 480], [90, 520], [110, 480], [120, 360], [170, 340], [160, 420], [120, 540], [80, 600], [40, 500], [20, 300]]);
  // South America
  drawLand([[100, 560], [130, 540], [180, 600], [200, 680], [180, 800], [140, 920], [120, 900], [110, 720], [90, 620]]);
  // Europe
  drawLand([[260, 220], [320, 180], [380, 200], [390, 280], [360, 340], [300, 360], [270, 320], [250, 260]]);
  // Africa
  drawLand([[260, 360], [330, 360], [390, 440], [400, 560], [360, 740], [320, 820], [280, 720], [250, 540], [240, 420]]);
  // Asia & Eurasia
  drawLand([[380, 200], [540, 180], [620, 220], [680, 320], [640, 440], [560, 520], [480, 460], [420, 480], [390, 340]]);
  // Australia
  drawLand([[560, 680], [640, 660], [680, 740], [660, 840], [580, 840], [540, 760]]);
  // Japan & East Asia Island Arc
  drawLand([[650, 320], [670, 330], [660, 380], [640, 360]]);
  // UK & Ireland
  drawLand([[245, 230], [260, 225], [265, 260], [250, 265]]);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

export default function Master3DBackground({ scrollProgress = 0, currentDepth = 0, activeAct = 1 }) {
  const mountRef = useRef(null);
  const stateRef = useRef({ scrollProgress, currentDepth, activeAct });

  useEffect(() => {
    stateRef.current = { scrollProgress, currentDepth, activeAct };
  }, [scrollProgress, currentDepth, activeAct]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // --- SCENE & CAMERA ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020617, 0.012);

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 26);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x020617, 1);
    container.appendChild(renderer.domElement);

    // --- LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0x38bdf8, 2.2);
    sunLight.position.set(15, 12, 18);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x06b6d4, 1.8);
    rimLight.position.set(-15, -10, -10);
    scene.add(rimLight);

    // ==========================================
    // 🌍 THE 3D HOLOGRAPHIC DATA GLOBE
    // ==========================================
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const globeRadius = 8.5;

    // 1. Earth Textured Sphere
    const earthTexture = createProceduralEarthTexture();
    const earthGeo = new THREE.SphereGeometry(globeRadius, 64, 64);
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTexture,
      roughness: 0.35,
      metalness: 0.25,
      emissive: 0x02172d,
      emissiveIntensity: 0.6
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);

    // 2. Atmospheric Glowing Halo
    const atmosphereGeo = new THREE.SphereGeometry(globeRadius * 1.05, 32, 32);
    const atmosphereMat = new THREE.MeshBasicMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.18,
      side: THREE.BackSide
    });
    const atmosphereMesh = new THREE.Mesh(atmosphereGeo, atmosphereMat);
    globeGroup.add(atmosphereMesh);

    // 3. Coordinate mapping helper: (Lat, Lon) -> 3D Vector3
    const latLonToVector3 = (lat, lon, radius = globeRadius) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -(radius * Math.sin(phi) * Math.cos(theta)),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    };

    // Major Global Landing Hubs
    const HUBS = [
      { name: 'Virginia Beach (US)', lat: 36.85, lon: -75.97, color: 0x38bdf8 },
      { name: 'New York (US)', lat: 40.71, lon: -74.00, color: 0x38bdf8 },
      { name: 'Bude / London (UK)', lat: 50.82, lon: -4.54, color: 0x06b6d4 },
      { name: 'Bilbao (Spain)', lat: 43.26, lon: -2.93, color: 0x06b6d4 },
      { name: 'Marseille (France)', lat: 43.29, lon: 5.37, color: 0x38bdf8 },
      { name: 'Fortaleza (Brazil)', lat: -3.73, lon: -38.52, color: 0x10b981 },
      { name: 'Cape Town (South Africa)', lat: -33.92, lon: 18.42, color: 0x10b981 },
      { name: 'Singapore Hub', lat: 1.35, lon: 103.82, color: 0xf43f5e },
      { name: 'Tokyo / Chikura (Japan)', lat: 35.67, lon: 139.65, color: 0x38bdf8 },
      { name: 'Sydney (Australia)', lat: -33.86, lon: 151.20, color: 0x38bdf8 },
      { name: 'Los Angeles (US)', lat: 34.05, lon: -118.24, color: 0x38bdf8 },
      { name: 'Red Sea / Suez', lat: 27.8, lon: 34.3, color: 0xf43f5e }
    ];

    // Landing Hub Beacon Rings & Markers
    HUBS.forEach((hub) => {
      const pos = latLonToVector3(hub.lat, hub.lon, globeRadius * 1.01);
      
      // Node core
      const nodeGeo = new THREE.SphereGeometry(0.18, 16, 16);
      const nodeMat = new THREE.MeshBasicMaterial({ color: hub.color });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.copy(pos);
      globeGroup.add(nodeMesh);

      // Node Pulse Ring
      const ringGeo = new THREE.RingGeometry(0.22, 0.35, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color: hub.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.copy(pos);
      ringMesh.lookAt(new THREE.Vector3(0, 0, 0));
      globeGroup.add(ringMesh);
    });

    // ==========================================
    // 🌊 SUBSEA CABLE CORRIDORS & ACTIVE DATA FLOW
    // ==========================================
    const CABLE_ROUTES = [
      { from: [36.85, -75.97], to: [43.26, -2.93], color: 0x06b6d4, name: 'MAREA (224 Tbps)' },
      { from: [40.71, -74.00], to: [50.82, -4.54], color: 0x38bdf8, name: 'Grace Hopper (350 Tbps)' },
      { from: [36.85, -75.97], to: [43.29, 5.37], color: 0x0ea5e9, name: 'Dunant (250 Tbps)' },
      { from: [34.05, -118.24], to: [35.67, 139.65], color: 0x06b6d4, name: 'Unity / Pacific (60 Tbps)' },
      { from: [1.35, 103.82], to: [27.8, 34.3], color: 0xf43f5e, name: 'SEA-ME-WE (Chokepoint)' },
      { from: [27.8, 34.3], to: [43.29, 5.37], color: 0xf43f5e, name: 'Red Sea Gateway' },
      { from: [-3.73, -38.52], to: [36.85, -75.97], color: 0x10b981, name: 'Brusa (160 Tbps)' },
      { from: [43.26, -2.93], to: [-33.92, 18.42], color: 0x10b981, name: 'Equiano / 2Africa' },
      { from: [-33.86, 151.20], to: [34.05, -118.24], color: 0x38bdf8, name: 'Southern Cross NEXT' },
      { from: [35.67, 139.65], to: [1.35, 103.82], color: 0x06b6d4, name: 'APCN 2 Trans-Asia' }
    ];

    const cableCurves = [];
    const packetSystems = [];

    CABLE_ROUTES.forEach((route) => {
      const p1 = latLonToVector3(route.from[0], route.from[1], globeRadius);
      const p2 = latLonToVector3(route.to[0], route.to[1], globeRadius);

      // Midpoint arched slightly above the globe curvature
      const distance = p1.distanceTo(p2);
      const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
      const archFactor = 1.0 + Math.min(0.28, distance * 0.018);
      mid.normalize().multiplyScalar(globeRadius * archFactor);

      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
      cableCurves.push(curve);

      // 1. Draw glowing 3D cable pipeline
      const tubeGeo = new THREE.TubeGeometry(curve, 48, 0.045, 8, false);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: route.color,
        emissive: route.color,
        emissiveIntensity: 0.7,
        roughness: 0.2,
        metalness: 0.8
      });
      const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
      globeGroup.add(tubeMesh);

      // 2. Data Flow Photons (Laser Pulses streaming along the cable)
      const numPackets = 16;
      const packetGeo = new THREE.BufferGeometry();
      const packetPos = new Float32Array(numPackets * 3);
      packetGeo.setAttribute('position', new THREE.BufferAttribute(packetPos, 3));
      
      const packetMat = new THREE.PointsMaterial({
        size: 0.45,
        color: 0xffffff,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending
      });
      const packetPoints = new THREE.Points(packetGeo, packetMat);
      globeGroup.add(packetPoints);

      packetSystems.push({
        curve,
        points: packetPoints,
        speeds: Array.from({ length: numPackets }, (_, i) => i / numPackets),
        baseSpeed: 0.0035 + Math.random() * 0.002
      });
    });

    // ==========================================
    // 🌌 SURROUNDING DEEP-OCEAN DATA PARTICLES
    // ==========================================
    const marineSnowGeo = new THREE.BufferGeometry();
    const snowCount = 600;
    const snowPositions = new Float32Array(snowCount * 3);
    for (let i = 0; i < snowCount; i++) {
      snowPositions[i * 3] = (Math.random() - 0.5) * 50;
      snowPositions[i * 3 + 1] = (Math.random() - 0.5) * 50;
      snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }
    marineSnowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
    const marineSnowMat = new THREE.PointsMaterial({
      size: 0.2,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.4
    });
    const marineSnow = new THREE.Points(marineSnowGeo, marineSnowMat);
    scene.add(marineSnow);

    // ==========================================
    // 🔄 ANIMATION & SCROLL DYNAMICS LOOP
    // ==========================================
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();
      const { scrollProgress } = stateRef.current;

      // 1. Globe dynamic rotation linked to time + scroll
      globeGroup.rotation.y = elapsedTime * 0.08 + scrollProgress * Math.PI * 2.2;
      globeGroup.rotation.x = 0.28 + Math.sin(elapsedTime * 0.4) * 0.04 + scrollProgress * 0.3;

      // 2. Camera tracking & depth immersion
      const targetZ = 24 - Math.sin(scrollProgress * Math.PI) * 4;
      const targetY = (0.5 - scrollProgress) * 3;
      camera.position.z += (targetZ - camera.position.z) * 0.05;
      camera.position.y += (targetY - camera.position.y) * 0.05;

      // 3. Flow data packets across each subsea fiber optic cable
      packetSystems.forEach((sys) => {
        const positions = sys.points.geometry.attributes.position.array;
        for (let i = 0; i < sys.speeds.length; i++) {
          sys.speeds[i] = (sys.speeds[i] + sys.baseSpeed) % 1.0;
          const pt = sys.curve.getPointAt(sys.speeds[i]);
          positions[i * 3] = pt.x;
          positions[i * 3 + 1] = pt.y;
          positions[i * 3 + 2] = pt.z;
        }
        sys.points.geometry.attributes.position.needsUpdate = true;
      });

      // 4. Marine snow slow drift
      marineSnow.rotation.y = elapsedTime * 0.015;

      renderer.render(scene, camera);
    };

    animate();

    // --- RESIZE HANDLER ---
    const handleResize = () => {
      if (!container) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden" 
      aria-hidden="true" 
    />
  );
}
