'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Props {
  enabled: boolean;
}

/**
 * Lightweight Three.js 3D cinema wireframe + monochrome/yellow particle depth
 * rendered behind the white-canvas Hero section.
 */
export default function HeroThreeAtmosphere({ enabled }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!enabled || !container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let pGeo: THREE.BufferGeometry | null = null;
    let pMat: THREE.PointsMaterial | null = null;
    let ringGeo: THREE.TorusGeometry | null = null;
    let ringMat: THREE.MeshBasicMaterial | null = null;
    let rafId = 0;
    let isVisible = true;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        50,
        container.clientWidth / Math.max(1, container.clientHeight),
        0.1,
        100
      );
      camera.position.z = 7;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(container.clientWidth, container.clientHeight);
      container.appendChild(renderer.domElement);

      // Architectural 3D cinema lens ring in subtle ink/yellow
      ringGeo = new THREE.TorusGeometry(2.6, 0.012, 16, 100);
      ringMat = new THREE.MeshBasicMaterial({
        color: '#0A0A0C',
        transparent: true,
        opacity: 0.14
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(1.6, 0.1, -1.5);
      scene.add(ring);

      const count = 90;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const blackInk = new THREE.Color('#0A0A0C');
      const yellow = new THREE.Color('#F2D024');

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 14;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
        const c = i % 5 === 0 ? yellow : blackInk;
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      pMat = new THREE.PointsMaterial({
        size: 0.055,
        vertexColors: true,
        transparent: true,
        opacity: 0.35
      });

      const points = new THREE.Points(pGeo, pMat);
      scene.add(points);

      let mouseX = 0;
      let mouseY = 0;
      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        mouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 0.4;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const onResize = () => {
        if (!renderer || !container) return;
        camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
      };
      window.addEventListener('resize', onResize);

      const io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      io.observe(container);

      const clock = new THREE.Clock();
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (!isVisible || !renderer) return;
        const t = clock.getElapsedTime();
        points.rotation.y = t * 0.025 + mouseX * 0.35;
        points.rotation.x = Math.sin(t * 0.14) * 0.04 - mouseY * 0.25;
        ring.rotation.x = 0.35 + mouseY * 0.5;
        ring.rotation.y = t * 0.12 + mouseX * 0.5;
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        io.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        pGeo?.dispose();
        pMat?.dispose();
        ringGeo?.dispose();
        ringMat?.dispose();
        renderer?.dispose();
        if (renderer?.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      return undefined;
    }
  }, [enabled]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1]"
    />
  );
}
