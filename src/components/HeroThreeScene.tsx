import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const createGlowTexture = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const gradient = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  gradient.addColorStop(0, "rgba(255, 224, 130, 1)");
  gradient.addColorStop(0.35, "rgba(245, 184, 46, 0.7)");
  gradient.addColorStop(1, "rgba(245, 184, 46, 0)");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
};

const HeroThreeScene = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const goldLight = new THREE.PointLight(0xf5b82e, 28, 20);
    goldLight.position.set(4, 3.5, 4);
    scene.add(goldLight);

    const coolLight = new THREE.PointLight(0x60a5fa, 14, 20);
    coolLight.position.set(-4.5, -3, 3);
    scene.add(coolLight);

    const rimLight = new THREE.DirectionalLight(0xfde68a, 1.4);
    rimLight.position.set(0, 5, -4);
    scene.add(rimLight);

    // Master rotating group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Inner faceted core
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      emissive: 0x451a03,
      emissiveIntensity: 0.45,
      metalness: 0.85,
      roughness: 0.22,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // Bright inner glowing center sphere
    const innerGlowGeo = new THREE.SphereGeometry(0.55, 24, 24);
    const innerGlowMat = new THREE.MeshBasicMaterial({
      color: 0xf5b82e,
      transparent: true,
      opacity: 0.22,
    });
    const innerGlow = new THREE.Mesh(innerGlowGeo, innerGlowMat);
    rootGroup.add(innerGlow);

    // Outer wireframe geometric shell
    const wireGeo = new THREE.IcosahedronGeometry(1.62, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xf5b82e,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireMesh);

    // Subtle knot ring accent inside wireframe
    const knotGeo = new THREE.TorusKnotGeometry(0.88, 0.045, 110, 12);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0x92400e,
      emissiveIntensity: 0.35,
      metalness: 0.9,
      roughness: 0.2,
      transparent: true,
      opacity: 0.72,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    rootGroup.add(knotMesh);

    // Orbiting rings
    const ring1Geo = new THREE.TorusGeometry(2.15, 0.016, 16, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xf5b82e,
      transparent: true,
      opacity: 0.55,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.42;
    ring1.rotation.y = Math.PI * 0.14;
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.55, 0.011, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0.28,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.36;
    ring2.rotation.y = Math.PI * 0.28;
    rootGroup.add(ring2);

    // Orbiting glowing nodes on ring1 and ring2
    const nodeGeo = new THREE.SphereGeometry(0.075, 16, 16);
    const nodeMat1 = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    const nodeMat2 = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    const node1 = new THREE.Mesh(nodeGeo, nodeMat1);
    const node2 = new THREE.Mesh(nodeGeo, nodeMat2);
    const node3 = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), nodeMat1);
    ring1.add(node1);
    ring1.add(node3);
    ring2.add(node2);
    node1.position.set(2.15, 0, 0);
    node3.position.set(-2.15, 0, 0);
    node2.position.set(0, 2.55, 0);

    // Constellation particles
    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.0 + Math.random() * 2.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const glowTexture = createGlowTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.12,
      map: glowTexture ?? undefined,
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer parallax
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.targetX = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.targetY = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // Resize observer
    const handleResize = () => {
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation loop
    let rafId = 0;
    const clock = new THREE.Clock();
    const speed = prefersReducedMotion ? 0.18 : 1;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime() * speed;

      // Smooth pointer damping
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      // Gentle float & parallax tilt
      rootGroup.position.y = Math.sin(t * 1.1) * 0.14;
      rootGroup.rotation.y = t * 0.25 + pointer.x * 0.55;
      rootGroup.rotation.x = pointer.y * 0.35;

      coreMesh.rotation.y = -t * 0.35;
      coreMesh.rotation.x = t * 0.22;

      wireMesh.rotation.y = t * 0.3;
      wireMesh.rotation.z = -t * 0.18;

      knotMesh.rotation.x = t * 0.4;
      knotMesh.rotation.y = t * 0.3;

      ring1.rotation.z = t * 0.55;
      ring2.rotation.z = -t * 0.4;

      const pulse = 1 + Math.sin(t * 2.2) * 0.12;
      innerGlow.scale.set(pulse, pulse, pulse);

      particles.rotation.y = t * 0.08 + pointer.x * 0.15;
      particles.rotation.x = t * 0.04 + pointer.y * 0.1;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);

      coreGeo.dispose();
      coreMat.dispose();
      innerGlowGeo.dispose();
      innerGlowMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      nodeGeo.dispose();
      nodeMat1.dispose();
      nodeMat2.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      glowTexture?.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-56 h-56 rounded-full border-2 border-dashed border-primary/40 flex items-center justify-center bg-primary/5">
          <span className="font-display text-4xl font-bold gradient-text">
            &lt;MP/&gt;
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D geometric WebGL animation"
    />
  );
};

export default HeroThreeScene;
