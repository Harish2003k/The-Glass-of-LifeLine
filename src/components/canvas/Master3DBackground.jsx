import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Procedural High-Contrast Earth Texture with Cyber Bathymetric Styling
function createProceduralEarthTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Deep Abyssal Blue Gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, 1024);
  oceanGrad.addColorStop(0, '#010814');
  oceanGrad.addColorStop(0.5, '#031735');
  oceanGrad.addColorStop(1, '#010814');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, 2048, 1024);

  // Bathymetric Coordinate Grid Lines
  ctx.strokeStyle = 'rgba(6, 182, 212, 0.12)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 2048; x += 64) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1024); ctx.stroke();
  }
  for (let y = 0; y <= 1024; y += 64) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(2048, y); ctx.stroke();
  }

  // Continental Landmasses with Glowing Cyber-Edges
  ctx.fillStyle = '#062038';
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 2.5;
  ctx.shadowColor = '#38bdf8';
  ctx.shadowBlur = 10;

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
  // Japan Arc
  drawLand([[650, 320], [670, 330], [660, 380], [640, 360]]);
  // UK
  drawLand([[245, 230], [260, 225], [265, 260], [250, 265]]);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

export default function Master3DBackground({ scrollProgress = 0, currentDepth = 0, activeAct = 1 }) {
  const mountRef = useRef(null);
  const stateRef = useRef({ scrollProgress, currentDepth, activeAct, mouseX: 0, mouseY: 0 });

  useEffect(() => {
    stateRef.current.scrollProgress = scrollProgress;
    stateRef.current.currentDepth = currentDepth;
    stateRef.current.activeAct = activeAct;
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
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambientLight);

    const keySunLight = new THREE.DirectionalLight(0x38bdf8, 2.5);
    keySunLight.position.set(20, 15, 20);
    scene.add(keySunLight);

    const rimBlueLight = new THREE.DirectionalLight(0x06b6d4, 1.8);
    rimBlueLight.position.set(-20, -10, -15);
    scene.add(rimBlueLight);

    // ==========================================
    // 🌍 3D GLOBE GROUP
    // ==========================================
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const globeRadius = 8.6;

    // 1. Earth Sphere
    const earthTexture = createProceduralEarthTexture();
    const earthGeo = new THREE.SphereGeometry(globeRadius, 64, 64);
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTexture,
      roughness: 0.35,
      metalness: 0.3,
      emissive: 0x02172d,
      emissiveIntensity: 0.7
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);

    // 2. Atmospheric Halo
    const atmoGeo = new THREE.SphereGeometry(globeRadius * 1.05, 36, 36);
    const atmoMat = new THREE.MeshBasicMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.22,
      side: THREE.BackSide
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    globeGroup.add(atmoMesh);

    // 3. Helper: Lat/Lon -> Vector3
    const latLonToVector3 = (lat, lon, radius = globeRadius) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -(radius * Math.sin(phi) * Math.cos(theta)),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    };

    // ==========================================
    // 🛰️ LEO SATELLITE CONSTELLATION SHELL (Act I Contrast)
    // ==========================================
    const satelliteGroup = new THREE.Group();
    const satCount = 90;
    const satGeo = new THREE.BufferGeometry();
    const satPos = new Float32Array(satCount * 3);
    for (let i = 0; i < satCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = globeRadius * 1.35; // 550km LEO orbit scale
      satPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      satPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      satPos[i * 3 + 2] = r * Math.cos(phi);
    }
    satGeo.setAttribute('position', new THREE.BufferAttribute(satPos, 3));
    const satMat = new THREE.PointsMaterial({
      size: 0.35,
      color: 0xeab308,
      transparent: true,
      opacity: 0.6
    });
    const satPoints = new THREE.Points(satGeo, satMat);
    satelliteGroup.add(satPoints);

    // Thin Orbital Track Rings
    for (let i = 0; i < 3; i++) {
      const ringGeo = new THREE.RingGeometry(globeRadius * 1.34, globeRadius * 1.35, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xeab308,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.15
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI * (0.2 + i * 0.3);
      ring.rotation.y = Math.PI * (0.1 + i * 0.25);
      satelliteGroup.add(ring);
    }
    globeGroup.add(satelliteGroup);

    // ==========================================
    // 🔴 CHOKEPOINTS & RADAR PULSE SHOCKWAVES
    // ==========================================
    const CHOKEPOINTS = [
      { name: 'Malacca Strait', lat: 1.35, lon: 103.82, risk: 'Critical' },
      { name: 'Red Sea / Suez', lat: 27.8, lon: 34.3, risk: 'Sever Risk' },
      { name: 'Luzon Strait', lat: 20.5, lon: 121.5, risk: 'Seismic' },
      { name: 'Dover Strait', lat: 50.9, lon: 1.3, risk: 'Congestion' }
    ];

    const radarRings = [];
    CHOKEPOINTS.forEach((cp) => {
      const pos = latLonToVector3(cp.lat, cp.lon, globeRadius * 1.015);
      
      // Chokepoint Red Core
      const beaconGeo = new THREE.SphereGeometry(0.28, 16, 16);
      const beaconMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e });
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.copy(pos);
      globeGroup.add(beacon);

      // Expanding Radar Shockwave
      const shockGeo = new THREE.RingGeometry(0.2, 0.7, 32);
      const shockMat = new THREE.MeshBasicMaterial({
        color: 0xf43f5e,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9
      });
      const shockMesh = new THREE.Mesh(shockGeo, shockMat);
      shockMesh.position.copy(pos);
      shockMesh.lookAt(new THREE.Vector3(0, 0, 0));
      globeGroup.add(shockMesh);

      radarRings.push({
        mesh: shockMesh,
        scale: Math.random() * 1.5,
        baseScale: 1.0
      });
    });

    // ==========================================
    // 🌊 SUBSEA CABLES & MULTI-WAVELENGTH DATA FLOW
    // ==========================================
    const CABLE_ROUTES = [
      { from: [36.85, -75.97], to: [43.26, -2.93], color: 0x06b6d4, name: 'MAREA' },
      { from: [40.71, -74.00], to: [50.82, -4.54], color: 0x38bdf8, name: 'Grace Hopper' },
      { from: [36.85, -75.97], to: [43.29, 5.37], color: 0x0ea5e9, name: 'Dunant' },
      { from: [34.05, -118.24], to: [35.67, 139.65], color: 0x06b6d4, name: 'Unity' },
      { from: [1.35, 103.82], to: [27.8, 34.3], color: 0xf43f5e, isSeverRoute: true, name: 'SEA-ME-WE' },
      { from: [27.8, 34.3], to: [43.29, 5.37], color: 0xf59e0b, name: 'Red Sea Gateway' },
      { from: [-3.73, -38.52], to: [36.85, -75.97], color: 0x10b981, name: 'Brusa' },
      { from: [43.26, -2.93], to: [-33.92, 18.42], color: 0x10b981, name: 'Equiano' },
      { from: [-33.86, 151.20], to: [34.05, -118.24], color: 0x38bdf8, name: 'Southern Cross NEXT' },
      { from: [35.67, 139.65], to: [1.35, 103.82], color: 0xa855f7, name: 'APCN 2' }
    ];

    const packetSystems = [];
    let severCableMesh = null;

    CABLE_ROUTES.forEach((route) => {
      const p1 = latLonToVector3(route.from[0], route.from[1], globeRadius);
      const p2 = latLonToVector3(route.to[0], route.to[1], globeRadius);

      const distance = p1.distanceTo(p2);
      const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
      const archFactor = 1.0 + Math.min(0.28, distance * 0.018);
      mid.normalize().multiplyScalar(globeRadius * archFactor);

      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);

      // Glowing 3D Cable Pipeline
      const tubeGeo = new THREE.TubeGeometry(curve, 52, 0.05, 8, false);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: route.color,
        emissive: route.color,
        emissiveIntensity: 0.8,
        roughness: 0.2,
        metalness: 0.8
      });
      const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
      globeGroup.add(tubeMesh);

      if (route.isSeverRoute) {
        severCableMesh = tubeMesh;
      }

      // High-Speed DWDM Laser Photons
      const numPackets = 20;
      const packetGeo = new THREE.BufferGeometry();
      const packetPos = new Float32Array(numPackets * 3);
      const packetColors = new Float32Array(numPackets * 3);

      const colorPalette = [
        [1.0, 1.0, 1.0], // Laser White
        [0.02, 0.71, 0.83], // Cyan
        [0.06, 0.72, 0.51], // Emerald
        [0.66, 0.33, 0.97]  // Violet
      ];

      for (let i = 0; i < numPackets; i++) {
        const c = colorPalette[i % colorPalette.length];
        packetColors[i * 3] = c[0];
        packetColors[i * 3 + 1] = c[1];
        packetColors[i * 3 + 2] = c[2];
      }

      packetGeo.setAttribute('position', new THREE.BufferAttribute(packetPos, 3));
      packetGeo.setAttribute('color', new THREE.BufferAttribute(packetColors, 3));

      const packetMat = new THREE.PointsMaterial({
        size: 0.5,
        vertexColors: true,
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
        baseSpeed: 0.004 + Math.random() * 0.002,
        isSeverRoute: route.isSeverRoute
      });
    });

    // ==========================================
    // 💥 ACT IV KINETIC SEVER SPARK PARTICLES
    // ==========================================
    const severSparksCount = 45;
    const severSparksGeo = new THREE.BufferGeometry();
    const severSparksPos = new Float32Array(severSparksCount * 3);
    severSparksGeo.setAttribute('position', new THREE.BufferAttribute(severSparksPos, 3));
    const severSparksMat = new THREE.PointsMaterial({
      size: 0.45,
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending
    });
    const severSparks = new THREE.Points(severSparksGeo, severSparksMat);
    const severLoc = latLonToVector3(20.0, 38.0, globeRadius * 1.02);
    severSparks.position.copy(severLoc);
    globeGroup.add(severSparks);

    // ==========================================
    // 🌌 PARALLAX MOUSE LISTENER
    // ==========================================
    const handlePointerMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      stateRef.current.mouseX = x;
      stateRef.current.mouseY = y;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // ==========================================
    // 🔄 MAIN 60FPS ANIMATION LOOP
    // ==========================================
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();
      const { scrollProgress, activeAct, mouseX, mouseY } = stateRef.current;

      // 1. Interactive Parallax Tilt + Time Rotation
      const targetRotY = elapsedTime * 0.07 + scrollProgress * Math.PI * 2.2 + mouseX * 0.35;
      const targetRotX = 0.25 + Math.sin(elapsedTime * 0.4) * 0.04 + scrollProgress * 0.2 - mouseY * 0.25;

      globeGroup.rotation.y += (targetRotY - globeGroup.rotation.y) * 0.08;
      globeGroup.rotation.x += (targetRotX - globeGroup.rotation.x) * 0.08;

      // 2. Camera tracking
      const targetZ = 24 - Math.sin(scrollProgress * Math.PI) * 4;
      camera.position.z += (targetZ - camera.position.z) * 0.05;

      // 3. Orbiting Satellite Layer
      satelliteGroup.rotation.y = -elapsedTime * 0.04;

      // 4. Radar Chokepoint Shockwaves Animation
      radarRings.forEach((ring) => {
        ring.scale += 0.015;
        if (ring.scale > 2.5) ring.scale = 0.8;
        ring.mesh.scale.set(ring.scale, ring.scale, 1);
        ring.mesh.material.opacity = Math.max(0, 1 - (ring.scale - 0.8) / 1.7);
      });

      // 5. Laser Photon Propagation & Act-Specific Speed Scaling
      const speedMultiplier = activeAct === 5 ? 2.5 : 1.0;
      packetSystems.forEach((sys) => {
        // If in Act IV sever mode and this is the severed route, halt/scatter data
        const isDamaged = activeAct === 4 && sys.isSeverRoute;
        const currentSpeed = isDamaged ? 0 : sys.baseSpeed * speedMultiplier;

        const posArr = sys.points.geometry.attributes.position.array;
        for (let i = 0; i < sys.speeds.length; i++) {
          sys.speeds[i] = (sys.speeds[i] + currentSpeed) % 1.0;
          const pt = sys.curve.getPointAt(sys.speeds[i]);
          posArr[i * 3] = pt.x;
          posArr[i * 3 + 1] = pt.y;
          posArr[i * 3 + 2] = pt.z;
        }
        sys.points.geometry.attributes.position.needsUpdate = true;
      });

      // 6. Act IV Kinetic Sever Electrical Discharge Sparks
      if (activeAct === 4) {
        severSparksMat.opacity = 0.95;
        const sArr = severSparks.geometry.attributes.position.array;
        for (let i = 0; i < severSparksCount; i++) {
          sArr[i * 3] = (Math.random() - 0.5) * 0.8;
          sArr[i * 3 + 1] = (Math.random() - 0.5) * 0.8;
          sArr[i * 3 + 2] = (Math.random() - 0.5) * 0.8;
        }
        severSparks.geometry.attributes.position.needsUpdate = true;
        if (severCableMesh) {
          severCableMesh.material.emissiveIntensity = 0.3 + Math.sin(elapsedTime * 15) * 0.7; // Flashing hazard warning
        }
      } else {
        severSparksMat.opacity = 0.0;
        if (severCableMesh) {
          severCableMesh.material.emissiveIntensity = 0.8;
        }
      }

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
      window.removeEventListener('pointermove', handlePointerMove);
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
