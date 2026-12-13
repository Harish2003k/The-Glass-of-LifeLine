// Act 2: Interactive 3D Three.js cable cross-section
import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import { CABLE_LAYERS } from "../../data/cableAnatomyData";

export default function Cable3DDissector({ activeStepIndex = 0 }) {
  const mountRef = useRef(null);
  const layerMeshesRef = useRef([]);
  const activeStepRef = useRef(activeStepIndex);

  useEffect(() => {
    activeStepRef.current = activeStepIndex;
  }, [activeStepIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene, Camera & Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(4.5, 2.8, 7.5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // 2. Studio & Deep-Sea Rim Lighting
    const ambientLight = new THREE.AmbientLight(0x94a3b8, 1.3);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.2);
    dirLight1.position.set(6, 8, 6);
    scene.add(dirLight1);

    const cyanRimLight = new THREE.PointLight(0x00f2fe, 4, 18);
    cyanRimLight.position.set(-4, -2, 3);
    scene.add(cyanRimLight);

    // 3. Build Telescopic 8-Layer Subsea Cable Group
    const cableGroup = new THREE.Group();
    // Tilt cable horizontally across screen
    cableGroup.rotation.z = Math.PI / 2.3;
    cableGroup.rotation.y = -0.35;
    scene.add(cableGroup);

    const meshes = [];
    CABLE_LAYERS.forEach((layer, idx) => {
      const radius = (layer.outerDiameterMm / 69.0) * 1.45;
      const length = 3.6 + idx * 0.45;
      const geometry = new THREE.CylinderGeometry(radius, radius, length, 48, 1, false);

      const isCoreGlass = idx === CABLE_LAYERS.length - 1;
      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(layer.color),
        emissive: new THREE.Color(layer.emissive),
        emissiveIntensity: isCoreGlass ? 2.2 : 0.25,
        metalness: idx === 2 || idx === 3 || idx === 5 ? 0.85 : 0.2,
        roughness: isCoreGlass ? 0.1 : 0.45,
        transparent: idx === 6 || isCoreGlass,
        opacity: idx === 6 ? 0.65 : 1.0
      });

      const mesh = new THREE.Mesh(geometry, material);
      // Base telescopic offset
      mesh.userData = {
        baseY: (idx - 3.5) * 0.55,
        layerIndex: idx
      };
      mesh.position.y = mesh.userData.baseY;
      cableGroup.add(mesh);
      meshes.push(mesh);
    });

    layerMeshesRef.current = meshes;

    // 4. Add Glowing Optical Laser Rings along the Core
    const pulseGeo = new THREE.TorusGeometry(0.16, 0.03, 16, 32);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0x00f2fe });
    const laserRing = new THREE.Mesh(pulseGeo, pulseMat);
    laserRing.rotation.x = Math.PI / 2;
    cableGroup.add(laserRing);

    // 5. Animation Loop
    let animId;
    let clock = 0;

    const animate = () => {
      clock += 0.02;
      const focusedIdx = activeStepRef.current;

      // Gently rotate cable assembly
      cableGroup.rotation.x = Math.sin(clock * 0.5) * 0.15;
      cableGroup.rotation.y = -0.35 + Math.cos(clock * 0.35) * 0.18;

      // Animate laser pulse shooting through core
      laserRing.position.y = ((clock * 3.5) % 7) - 3.5;

      // Telescopically expand/highlight the active layer based on scroll step
      meshes.forEach((mesh, idx) => {
        const peelOffset = idx < focusedIdx ? -1.4 : idx === focusedIdx ? 0.3 : 0.8;
        const targetY = (idx - 3.5) * 0.68 + peelOffset;
        mesh.position.y += (targetY - mesh.position.y) * 0.08;

        // Highlight active layer
        if (idx === focusedIdx) {
          mesh.scale.setScalar(1.06 + Math.sin(clock * 4) * 0.02);
        } else {
          mesh.scale.setScalar(1.0);
        }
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

  const activeLayer =
    CABLE_LAYERS[Math.min(CABLE_LAYERS.length - 1, activeStepIndex)] || CABLE_LAYERS[0];

  return (
    <div className="relative w-full h-full">
      <div ref={mountRef} className="w-full h-full" />

      {/* Bottom-Left Active Layer Engineering Spec Card */}
      <div className="absolute bottom-6 left-6 z-20 hidden md:block pointer-events-none">
        <div className="glass-panel px-5 py-4 rounded-2xl border border-laser-cyan/30 max-w-sm">
          <div className="flex items-center justify-between text-xs font-mono text-laser-cyan mb-1">
            <span>LAYER 0{activeLayer.layerNumber} / 08</span>
            <span>Ø {activeLayer.outerDiameterMm} mm</span>
          </div>
          <div className="font-display font-bold text-white text-base">
            {activeLayer.name}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Material: <span className="text-slate-200">{activeLayer.material}</span>
          </div>
        </div>
      </div>
    </div>
  );
}