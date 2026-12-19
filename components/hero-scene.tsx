'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.rotation.x = 0.18;
    group.rotation.z = -0.12;
    scene.add(group);

    const count = window.innerWidth < 768 ? 900 : 1800;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const violet = new THREE.Color('#8b7cff');
    const lavender = new THREE.Color('#d8ceff');
    const lime = new THREE.Color('#c8ff5a');
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let index = 0; index < count; index += 1) {
      const y = 1 - (index / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * index;
      const radius = 1.68 + Math.sin(index * 2.17) * 0.055;
      const x = Math.cos(theta) * radiusAtY * radius;
      const z = Math.sin(theta) * radiusAtY * radius;
      const positionIndex = index * 3;
      positions[positionIndex] = x;
      positions[positionIndex + 1] = y * radius;
      positions[positionIndex + 2] = z;

      const mixed = violet.clone().lerp(lavender, (y + 1) / 2);
      if (index % 17 === 0) mixed.lerp(lime, 0.85);
      colors[positionIndex] = mixed.r;
      colors[positionIndex + 1] = mixed.g;
      colors[positionIndex + 2] = mixed.b;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particleMaterial = new THREE.PointsMaterial({
      size: 0.026,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);

    const wireGeometry = new THREE.IcosahedronGeometry(1.74, 2);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: '#a99bff',
      wireframe: true,
      transparent: true,
      opacity: 0.045,
    });
    const wireframe = new THREE.Mesh(wireGeometry, wireMaterial);
    group.add(wireframe);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 0.5;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 0.35;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      if (reduceMotion) renderer.render(scene, camera);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    let frame = 0;
    let active = !reduceMotion && !document.hidden;
    const animate = (time: number) => {
      if (!active) return;
      group.rotation.y = time * 0.00012 + pointerX;
      group.rotation.x += (0.18 + pointerY - group.rotation.x) * 0.025;
      group.position.y = Math.sin(time * 0.00055) * 0.08;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    const onVisibilityChange = () => {
      active = !reduceMotion && !document.hidden;
      cancelAnimationFrame(frame);
      if (active) frame = requestAnimationFrame(animate);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    if (active) frame = requestAnimationFrame(animate);
    else renderer.render(scene, camera);

    return () => {
      active = false;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      particleGeometry.dispose();
      particleMaterial.dispose();
      wireGeometry.dispose();
      wireMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} aria-hidden="true" className="absolute inset-0" />;
}
