// Act 3-5: Interactive 3D submarine cable globe
import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import { GLOBAL_CHOKEPOINTS } from "../../data/chokepointsData";
import { SUBMARINE_CABLE_ROUTES } from "../../data/sandboxCitiesData";

// Helper: Convert Lat/Lng to 3D Cartesian coordinates on sphere of radius R
function latLngToVector3(lat, lng, radius = 2.2) {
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
  const targetRotationRef = useRef({ x: 0.3, y: -0.8 });

  // Update target globe rotation when user scrolls through Chokepoints (Act 3) or selects a Sandbox route (Act 5)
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
    camera.position.set(0, 0, 6.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    // Shift globe slightly right on desktop so left-aligned scroll cards don't block it
    if (window.innerWidth > 1024) {
      globeGroup.position.x = 1.1;
    }
    scene.add(globeGroup);

    // 1. Bathymetric Dark Ocean Sphere
    const RADIUS = 2.15;
    const sphereGeo = new THREE.SphereGeometry(RADIUS, 64, 64);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0x040d21,
      roughness: 0.7,
      metalness: 0.25
    });
    const earthMesh = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(earthMesh);

    // 2. Subtle Lat/Lng Graticule Grid
    const wireGeo = new THREE.SphereGeometry(RADIUS + 0.008, 32, 24);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x0d2b57,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // 3. Draw Global Submarine Cable Backbone Arcs
    SUBMARINE_CABLE_ROUTES.forEach((route) => {
      const points = [];
      for (let i = 0; i < route.waypoints.length - 1; i++) {
        const [lat1, lng1] = route.waypoints[i];
        const [lat2, lng2] = route.waypoints[i + 1];
        const v1 = latLngToVector3(lat1, lng1, RADIUS + 0.02);
        const v2 = latLngToVector3(lat2, lng2, RADIUS + 0.02);

        for (let s = 0; s <= 16; s++) {
          const interp = new THREE.Vector3().lerpVectors(v1, v2, s / 16).normalize();
          const lift = RADIUS + 0.02 + Math.sin((s / 16) * Math.PI) * 0.04;
          points.push(interp.multiplyScalar(lift));
        }
      }
      const curve = new THREE.CatmullRomCurve3(points);
      const tubeGeo = new THREE.TubeGeometry(curve, 64, 0.012, 8, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: 0x00f2fe,
        transparent: true,
        opacity: 0.75
      });
      globeGroup.add(new THREE.Mesh(tubeGeo, tubeMat));
    });

    // 4. Add Pulsing Crimson Chokepoint Beacons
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

    // 5. Lighting
    scene.add(new THREE.AmbientLight(0x38bdf8, 1.5));
    const sunLight = new THREE.DirectionalLight(0xffffff, 2.0);
    sunLight.position.set(5, 4, 6);
    scene.add(sunLight);

    // 6. Render Loop
    let animId;
    let clock = 0;
    const animate = () => {
      clock += 0.03;

      // Smoothly slerp globe rotation toward target chokepoint or slowly auto-rotate
      globeGroup.rotation.x +=
        (targetRotationRef.current.x - globeGroup.rotation.x) * 0.05;
      globeGroup.rotation.y +=
        (targetRotationRef.current.y - globeGroup.rotation.y) * 0.05;
      targetRotationRef.current.y += 0.0008;

      // Pulse chokepoint beacons
      beaconMeshes.forEach((b, i) => {
        const s = 1 + Math.sin(clock * 3 + i) * 0.35;
        b.scale.setScalar(s);
      });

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
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
}