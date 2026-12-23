"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

interface ThreeAvatarProps {
  glbPath?: string;
  fallbackImage: string;
  name: string;
}

/**
 * Lightweight React 19-compatible Three.js GLB player for team member 3D avatars.
 * Shows an animated loader while the GLB model loads, and falls back to the
 * member's photo when no GLB model is available.
 */
export function ThreeAvatar({ glbPath, fallbackImage, name }: ThreeAvatarProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);

    if (!glbPath) return;
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 3.8);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(2, 4, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xfff5eb, 0.7);
    fillLight.position.set(-3, 2, 2);
    scene.add(fillLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minPolarAngle = Math.PI / 2.6;
    controls.maxPolarAngle = Math.PI / 1.85;

    let mixer: THREE.AnimationMixer | null = null;
    let lastTime = performance.now();

    const loader = new GLTFLoader();
    loader.load(
      glbPath,
      (gltf) => {
        if (disposed) return;

        const model = gltf.scene;

        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const targetHeight = 2.15;
        const scale = targetHeight / maxDim;
        model.scale.setScalar(scale);

        model.position.x = -center.x * scale;
        model.position.y = -center.y * scale + 0.1;
        model.position.z = -center.z * scale;

        scene.add(model);

        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(model);
          const action = mixer.clipAction(gltf.animations[0]);
          action.reset().fadeIn(0.4).play();
        }

        setLoaded(true);
      },
      undefined,
      () => {
        if (!disposed) setFailed(true);
      }
    );

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    const animate = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      if (mixer) mixer.update(delta);
      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      controls.dispose();
      renderer.dispose();
      if (container) container.innerHTML = "";
    };
  }, [glbPath]);

  const isLoading3D = Boolean(glbPath) && !failed && !loaded;
  const showPhoto = !glbPath || failed;

  return (
    <div className="relative flex h-[360px] w-full max-w-[340px] items-center justify-center md:h-[400px]">
      {glbPath && !failed && (
        <div
          ref={containerRef}
          aria-label={`${name} 3D avatar`}
          className={`size-full cursor-grab transition-opacity duration-300 active:cursor-grabbing ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Animated loader while 3D GLB character loads */}
      {isLoading3D && (
        <div
          role="status"
          aria-label={`Loading ${name} 3D avatar`}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3"
        >
          <span className="size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
          <span className="animate-pulse text-[12px] font-medium tracking-[0.5px] text-[#6f6f6f]">
            Loading 3D Avatar...
          </span>
        </div>
      )}

      {/* Fallback photo for members without a 3D GLB model */}
      {showPhoto && (
        <img
          src={fallbackImage}
          alt={name}
          className="h-full w-auto object-contain transition-opacity duration-300"
        />
      )}
    </div>
  );
}
