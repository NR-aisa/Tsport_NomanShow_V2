import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader.js';

interface IPhone3DMockupProps {
  screenSrc?: string;
}

export const IPhone3DMockup: React.FC<IPhone3DMockupProps> = ({
  screenSrc = '/captures/mobile-entry.png',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 26.5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(5, 8, 10);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xffae00, 2.5, 30);
    rimLight.position.set(-8, 4, 8);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    rootGroup.rotation.set(0, 0, 0);
    scene.add(rootGroup);

    const mtlLoader = new MTLLoader();
    mtlLoader.load('/models/iphone-3d.mtl', (materials) => {
      materials.preload();
      const loader = new OBJLoader();
      loader.setMaterials(materials);
      loader.load('/models/iphone-3d.obj', (obj) => {
        rootGroup.add(obj);
      });
    });

    const texLoader = new THREE.TextureLoader();
    let visibleRatio = 1;
    const screenTex = texLoader.load(screenSrc, (tex) => {
      const img = tex.image as HTMLImageElement;
      if (img && img.width && img.height) {
        const viewportH = img.width * (844 / 390);
        visibleRatio = Math.min(1, viewportH / img.height);
        tex.repeat.set(1, visibleRatio);
        tex.offset.set(0, 1 - visibleRatio);
        tex.needsUpdate = true;
      }
    });
    screenTex.generateMipmaps = false;
    screenTex.minFilter = THREE.LinearFilter;
    screenTex.magFilter = THREE.LinearFilter;
    screenTex.colorSpace = THREE.SRGBColorSpace;
    // Rounded-rectangle screen geometry matching the iPhone bezel
    const w = 6.85;
    const h = 14.55;
    const r = 0.85;
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2 + r, -h / 2);
    shape.lineTo(w / 2 - r, -h / 2);
    shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    shape.lineTo(w / 2, h / 2 - r);
    shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    shape.lineTo(-w / 2 + r, h / 2);
    shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    shape.lineTo(-w / 2, -h / 2 + r);
    shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);

    const screenGeo = new THREE.ShapeGeometry(shape, 24);
    // Normalize UVs to [0, 1]
    const posAttr = screenGeo.attributes.position;
    const uvs = new Float32Array(posAttr.count * 2);
    for (let i = 0; i < posAttr.count; i++) {
      uvs[i * 2] = (posAttr.getX(i) + w / 2) / w;
      uvs[i * 2 + 1] = (posAttr.getY(i) + h / 2) / h;
    }
    screenGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

    const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 0, 0.55);
    screenMesh.renderOrder = 10;
    rootGroup.add(screenMesh);

    // Dynamic Island pill at top-center
    const islandGeo = new THREE.CapsuleGeometry(0.18, 1.35, 8, 16);
    islandGeo.rotateZ(Math.PI / 2);
    const islandMat = new THREE.MeshBasicMaterial({ color: 0x050507 });
    const islandMesh = new THREE.Mesh(islandGeo, islandMat);
    islandMesh.position.set(0, h / 2 - 0.55, 0.56);
    islandMesh.renderOrder = 11;
    rootGroup.add(islandMesh);

    const onWheel = (e: WheelEvent) => {
      if (visibleRatio >= 1) return;
      e.preventDefault();
      e.stopPropagation();
      const maxOffset = 1 - visibleRatio;
      const nextY = screenTex.offset.y - e.deltaY * 0.00045;
      screenTex.offset.y = Math.max(0, Math.min(maxOffset, nextY));
    };

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      container.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      rootGroup.rotation.y += dx * 0.01;
      rootGroup.rotation.x = Math.max(-0.6, Math.min(0.6, rootGroup.rotation.x + dy * 0.008));
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (container.hasPointerCapture(e.pointerId)) {
        container.releasePointerCapture(e.pointerId);
      }
    };

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointercancel', onPointerUp);
    container.addEventListener('wheel', onWheel, { passive: false });

    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isDragging) {
        rootGroup.rotation.x += (0 - rootGroup.rotation.x) * 0.08;
        rootGroup.rotation.y += (0 - rootGroup.rotation.y) * 0.08;
      }
      renderer.render(scene, camera);
    };
    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointercancel', onPointerUp);
      container.removeEventListener('wheel', onWheel);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [screenSrc]);

  return (
    <div className="flex flex-col items-center">
      <div
        ref={mountRef}
        className="w-[820px] h-[920px] cursor-grab active:cursor-grabbing select-none"
        title="Click and drag to rotate 3D iPhone"
      />
      <p className="text-sm text-[var(--pres-text-muted)] -mt-4">
        Click & drag to rotate 360° • Scroll wheel to browse landing page
      </p>
    </div>
  );
};
