import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import { GLOBAL_CHOKEPOINTS } from "../../data/chokepointsData";
import { SUBMARINE_CABLE_ROUTES } from "../../data/sandboxCitiesData";

function latLngToVector3(lat, lng, radius = 2.15) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

export default function GlobeChokepoints({
  activeAct = 3,
  activeStepIndex = 0,
  selectedRoute = null
}) {
  const mountRef = useRef(null);
  const targetRotationRef = useRef({ x: 0.35, y: -0.8 });
  const activeRouteCurveRef = useRef(null);
  const activeRouteMeshRef = useRef(null);
  const globeGroupRef = useRef(null);

  // Sync camera target rotation with current Chokepoint (Act 3) or Sandbox Route (Act 5)
  useEffect(() => {
    if (activeAct === 3) {
      const cp =
        GLOBAL_CHOKEPOINTS[Math.min(GLOBAL_CHOKEPOINTS.length - 1, activeStepIndex)] ||
        GLOBAL_CHOKEPOINTS[0];
      targetRotationRef.current = {
        x: (cp.coordinates.lat * Math.PI) / 180 * 0.65,
        y: -((cp.coordinates.lng + 90) * Math.PI) / 180
      };
    } else if (activeAct === 5 && selectedRoute?.origin) {
      const midLat = (selectedRoute.origin.lat + selectedRoute.dest.lat) / 2;
      const midLng = (selectedRoute.origin.lng + selectedRoute.dest.lng) / 2;
      targetRotationRef.current = {
        x: (midLat * Math.PI) / 180 * 0.5,
        y: -((midLng + 90) * Math.PI) / 180
      };
    }
  }, [activeAct, activeStepIndex, selectedRoute]);

  // Dynamically draw highlighted active route & photon track when user changes Sandbox cities
  useEffect(() => {
    const globeGroup = globeGroupRef.current;
    if (!globeGroup || !selectedRoute?.waypoints) return;

    if (activeRouteMeshRef.current) {
      globeGroup.remove(activeRouteMeshRef.current);
      activeRouteMeshRef.current.geometry.dispose();
    }

    const RADIUS = 2.15;
    const pts = [];
    const wp = selectedRoute.waypoints;
    for (let i = 0; i < wp.length - 1; i++) {
      const v1 = latLngToVector3(wp[i][0], wp[i][1], RADIUS + 0.025);
      const v2 = latLngToVector3(wp[i + 1][0], wp[i + 1][1], RADIUS + 0.025);
      for (let s = 0; s <= 20; s++) {
        const interp = new THREE.Vector3().lerpVectors(v1, v2, s / 20).normalize();
        const lift = RADIUS + 0.03 + Math.sin((s / 20) * Math.PI) * 0.05;
        pts.push(interp.multiplyScalar(lift));
      }
    }

    if (pts.length > 1) {
      const curve = new THREE.CatmullRomCurve3(pts);
      activeRouteCurveRef.current = curve;
      const tubeGeo = new THREE.TubeGeometry(curve, 80, 0.022, 12, false);
      const tubeMat = new THREE.MeshBasicMaterial({ color: 0xff9a00 });
      const mesh = new THREE.Mesh(tubeGeo, tubeMat);
      globeGroup.add(mesh);
      activeRouteMeshRef.current = mesh;
    }
  }, [selectedRoute]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 6.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    if (window.innerWidth > 1024) {
      globeGroup.position.x = 1.05;
    }
    scene.add(globeGroup);
    globeGroupRef.current = globeGroup;

    // 1. Deep Bathymetric Ocean Sphere + Outer Atmosphere Halo
    const RADIUS = 2.15;
    const sphereGeo = new THREE.SphereGeometry(RADIUS, 64, 64);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0x030b1c,
      roughness: 0.65,
      metalness: 0.3
    });
    globeGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

    const haloGeo = new THREE.SphereGeometry(RADIUS + 0.09, 48, 48);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x00f2fe,
      transparent: true,
      opacity: 0.06,
      side: THREE.BackSide
    });
    globeGroup.add(new THREE.Mesh(haloGeo, haloMat));

    // 2. Subtle Bathymetric Graticule Wireframe
    const wireGeo = new THREE.SphereGeometry(RADIUS + 0.005, 36, 24);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x0d2b57,
      wireframe: true,
      transparent: true,
      opacity: 0.32
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // 3. Built-in Curated Submarine Cable Tubes
    SUBMARINE_CABLE_ROUTES.forEach((route) => {
      const points = [];
      for (let i = 0; i < route.waypoints.length - 1; i++) {
        const [lat1, lng1] = route.waypoints[i];
        const [lat2, lng2] = route.waypoints[i + 1];
        const v1 = latLngToVector3(lat1, lng1, RADIUS + 0.015);
        const v2 = latLngToVector3(lat2, lng2, RADIUS + 0.015);

        for (let s = 0; s <= 16; s++) {
          const interp = new THREE.Vector3().lerpVectors(v1, v2, s / 16).normalize();
          const lift = RADIUS + 0.015 + Math.sin((s / 16) * Math.PI) * 0.035;
          points.push(interp.multiplyScalar(lift));
        }
      }
      const curve = new THREE.CatmullRomCurve3(points);
      if (!activeRouteCurveRef.current) activeRouteCurveRef.current = curve;
      const tubeGeo = new THREE.TubeGeometry(curve, 64, 0.01, 8, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: 0x00f2fe,
        transparent: true,
        opacity: 0.6
      });
      globeGroup.add(new THREE.Mesh(tubeGeo, tubeMat));
    });

    // 4. Optional Live TeleGeography GeoJSON Loader (if user ran fetch_real_cable_data.py)
    fetch("/data/cables.geojson")
      .then((res) => (res.ok ? res.json() : null))
      .then((geojson) => {
        if (!geojson?.features) return;
        const lineMat = new THREE.LineBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.28
        });
        geojson.features.slice(0, 220).forEach((feature) => {
          const coordsList =
            feature.geometry?.type === "MultiLineString"
              ? feature.geometry.coordinates
              : [feature.geometry?.coordinates || []];
          coordsList.forEach((line) => {
            if (line.length < 2) return;
            const pts = line.map(([lng, lat]) => latLngToVector3(lat, lng, RADIUS + 0.01));
            const geo = new THREE.BufferGeometry().setFromPoints(pts);
            globeGroup.add(new THREE.Line(geo, lineMat));
          });
        });
      })
      .catch(() => {});

    // 5. Pulsing Chokepoint Beacons + Expanding Shockwave Rings
    const beaconMeshes = [];
    GLOBAL_CHOKEPOINTS.forEach((cp) => {
      const pos = latLngToVector3(cp.coordinates.lat, cp.coordinates.lng, RADIUS + 0.03);
      const dotGeo = new THREE.SphereGeometry(0.055, 16, 16);
      const dotMat = new THREE.MeshBasicMaterial({ color: 0xff2a5f });
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.copy(pos);
      globeGroup.add(dot);
      beaconMeshes.push(dot);
    });

    // 6. Racing Optical Laser Photon Sphere
    const photonGeo = new THREE.SphereGeometry(0.05, 16, 16);
    const photonMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const photonMesh = new THREE.Mesh(photonGeo, photonMat);
    globeGroup.add(photonMesh);

    // 7. Lighting
    scene.add(new THREE.AmbientLight(0x38bdf8, 1.6));
    const sunLight = new THREE.DirectionalLight(0xffffff, 2.2);
    sunLight.position.set(5, 4, 6);
    scene.add(sunLight);

    // 8. Mouse Drag Interactivity
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };

    const onPointerDown = (e) => {
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
    };
    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevMouse.x;
      const dy = e.clientY - prevMouse.y;
      targetRotationRef.current.y += dx * 0.005;
      targetRotationRef.current.x = Math.max(
        -1.2,
        Math.min(1.2, targetRotationRef.current.x + dy * 0.005)
      );
      prevMouse = { x: e.clientX, y: e.clientY };
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    // 9. Animation Loop
    let animId;
    let clock = 0;
    const animate = () => {
      clock += 0.018;

      globeGroup.rotation.x +=
        (targetRotationRef.current.x - globeGroup.rotation.x) * 0.06;
      globeGroup.rotation.y +=
        (targetRotationRef.current.y - globeGroup.rotation.y) * 0.06;

      if (!isDragging) {
        targetRotationRef.current.y += 0.0007;
      }

      // Pulse chokepoint beacons
      beaconMeshes.forEach((b, i) => {
        const s = 1 + Math.sin(clock * 4 + i) * 0.4;
        b.scale.setScalar(s);
      });

      // Race laser photon along active submarine cable curve
      if (activeRouteCurveRef.current) {
        const t = (clock * 0.35) % 1;
        const pos = activeRouteCurveRef.current.getPointAt(t);
        photonMesh.position.copy(pos);
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <div ref={mountRef} className="w-full h-full" />

      {/* Bottom-Left Interactive Globe Legend */}
      <div className="absolute bottom-6 left-6 z-20 hidden md:block pointer-events-none">
        <div className="glass-panel px-4 py-3 rounded-xl border border-slate-800/80 text-xs font-mono space-y-1.5">
          <div className="text-slate-400 uppercase text-[10px]">
            Interactive 3D Bathymetric Globe (Drag to Rotate)
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-laser-cyan">
              <span className="w-2.5 h-2.5 rounded-full bg-laser-cyan inline-block" /> Subsea
              Fiber Trunk
            </span>
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Active
              Packet Route
            </span>
            <span className="flex items-center gap-1.5 text-laser-crimson">
              <span className="w-2.5 h-2.5 rounded-full bg-laser-crimson inline-block" /> Critical
              Chokepoint
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}