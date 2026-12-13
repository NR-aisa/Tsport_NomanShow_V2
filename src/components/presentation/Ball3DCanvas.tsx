import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';

export const Ball3DCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.01,
      100
    );
    camera.position.set(0, 0.02, 0.22);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(2, 3, 4);
    scene.add(keyLight);

    const goldRim = new THREE.PointLight(0xffae00, 3.8, 5);
    goldRim.position.set(-0.2, 0.15, 0.15);
    scene.add(goldRim);

    let ballGroup: THREE.Object3D | null = null;
    let animStart: number | null = null;
    let frameId = 0;

    const loader = new OBJLoader();
    loader.load('/models/tt-ball-3d.obj', (obj) => {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xfafafa,
        roughness: 0.26,
        metalness: 0.06,
      });
      obj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          (child as THREE.Mesh).material = mat;
        }
      });
      obj.scale.setScalar(1.35);
      // Start at the exact center where the video's ball was
      obj.position.set(0, 0.01, -0.04);
      scene.add(obj);
      ballGroup = obj;
      animStart = performance.now();
    });

    const animate = (now: number) => {
      frameId = requestAnimationFrame(animate);

      if (ballGroup && animStart !== null) {
        const t = Math.min((now - animStart) / 2200, 1);

        // Roll to the right (0 -> +0.11) then settle in center (0.0)
        if (t < 0.55) {
          const p = t / 0.55;
          ballGroup.position.x = 0.11 * Math.sin(p * Math.PI * 0.5);
        } else {
          const p = (t - 0.55) / 0.45;
          ballGroup.position.x = 0.11 * (1 - p);
        }

        ballGroup.position.y = 0.01 * (1 - t);
        ballGroup.position.z = -0.04 + 0.04 * t;

        ballGroup.rotation.z -= 0.11;
        ballGroup.rotation.y += 0.05;
      }

      renderer.render(scene, camera);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
};
