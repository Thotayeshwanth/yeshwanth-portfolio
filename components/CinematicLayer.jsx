'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function CinematicLayer() {
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    // --- 1. Scene & Camera Setup ---
    const scene = new THREE.Scene();
    
    // Perspective camera with soft depth of field feeling
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 30;

    // --- 2. Renderer Setup ---
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
      premultipliedAlpha: false
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // --- 3. Programmatic Glowing Circle Texture ---
    const createGlowingCircleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      // Draw beautiful multi-layered radial gradient
      const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
      gradient.addColorStop(0.15, 'rgba(255, 255, 255, 0.9)');
      gradient.addColorStop(0.4, 'rgba(255, 220, 180, 0.35)'); // Warm glow boundary
      gradient.addColorStop(0.7, 'rgba(255, 140, 40, 0.08)');  // Golden outer halo
      gradient.addColorStop(1, 'rgba(255, 140, 40, 0.0)');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 128, 128);

      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      return texture;
    };

    const particleTexture = createGlowingCircleTexture();

    // --- 4. Particles Setup ---
    // We will create three distinct layers of particles to create dramatic volumetric depth:
    // Background (small, slow, deep), Midground (medium, organic), Foreground (large, fast, close to camera, blurred)
    const layers = [
      { count: 65, size: 0.6, speed: 0.02, depth: -40, colorType: 'mixed' },
      { count: 45, size: 1.5, speed: 0.04, depth: -15, colorType: 'warm' },
      { count: 18, size: 3.5, speed: 0.07, depth: 10, colorType: 'orange' } // Large foreground bokeh
    ];

    const particleGroups = [];

    layers.forEach((layer) => {
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(layer.count * 3);
      const colors = new Float32Array(layer.count * 3);
      const scales = new Float32Array(layer.count);
      
      // Store seed and phase data for custom mathematical drift inside the animation loop
      const driftData = [];

      for (let i = 0; i < layer.count; i++) {
        // Spread particles across a wide 3D space
        const x = (Math.random() - 0.5) * 65;
        const y = (Math.random() - 0.5) * 45;
        const z = (Math.random() - 0.5) * 20 + layer.depth;

        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;

        // Establish cinematic color palette (Soft golden orange and vintage white)
        let r = 1.0;
        let g = 1.0;
        let b = 1.0;

        if (layer.colorType === 'orange') {
          // Warm orange / Amber glow
          r = 1.0;
          g = 0.55 + Math.random() * 0.15;
          b = 0.2 + Math.random() * 0.1;
        } else if (layer.colorType === 'warm') {
          // Soft golden cream or white
          if (Math.random() > 0.4) {
            r = 1.0;
            g = 0.88 + Math.random() * 0.07;
            b = 0.75 + Math.random() * 0.1;
          } else {
            r = 0.95;
            g = 0.95;
            b = 1.0; // Cool tint for variety
          }
        } else {
          // Background mix
          if (Math.random() > 0.5) {
            r = 1.0; g = 0.65; b = 0.3; // light orange
          } else {
            r = 0.9; g = 0.9; b = 0.95; // light gray-blue
          }
        }

        colors[i * 3] = r;
        colors[i * 3 + 1] = g;
        colors[i * 3 + 2] = b;

        // Individualized scale variation
        scales[i] = 0.3 + Math.random() * 0.7;

        driftData.push({
          x: x,
          y: y,
          z: z,
          angleX: Math.random() * Math.PI * 2,
          angleY: Math.random() * Math.PI * 2,
          speedX: (0.1 + Math.random() * 0.3) * layer.speed,
          speedY: (0.1 + Math.random() * 0.3) * layer.speed,
          amplitudeX: 1.5 + Math.random() * 2.0,
          amplitudeY: 1.5 + Math.random() * 2.0,
        });
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      
      // PointsMaterial with additive blending for gorgeous overlapping glow
      const material = new THREE.PointsMaterial({
        size: layer.size,
        map: particleTexture,
        vertexColors: true,
        transparent: true,
        opacity: layer.colorType === 'orange' ? 0.7 : 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);
      
      particleGroups.push({
        points,
        geometry,
        positions,
        driftData
      });
    });

    // --- 5. Mouse Interaction Listeners ---
    const handleMouseMove = (event) => {
      // Normalized coordinates from -1 to 1
      mouseRef.current.targetX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.targetY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // --- 6. Resize Listener ---
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    // --- 7. Animation Loop ---
    let animationFrameId;
    const startTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = (performance.now() - startTime) * 0.001;

      // Slow floating motion based on sine-wave oscillations
      particleGroups.forEach((group) => {
        const positionsAttr = group.geometry.attributes.position;
        const array = positionsAttr.array;
        const drift = group.driftData;

        for (let i = 0; i < drift.length; i++) {
          const item = drift[i];
          
          // Increment angles for smooth orbital drift
          item.angleX += item.speedX * 0.2;
          item.angleY += item.speedY * 0.2;

          // Apply slow natural drift to particle coordinates
          array[i * 3] = item.x + Math.sin(item.angleX) * item.amplitudeX;
          array[i * 3 + 1] = item.y + Math.cos(item.angleY) * item.amplitudeY;
          // Soft rise upwards to simulate rising heat/embers
          array[i * 3 + 1] += (elapsedTime * 0.15) % 15 - 7.5;
        }
        
        positionsAttr.needsUpdate = true;
      });

      // Mouse Parallax camera movement with smooth lag/damping
      const mouse = mouseRef.current;
      // Damping equation: value += (target - value) * speed
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      // Shift camera slightly based on mouse
      camera.position.x = mouse.x * 6;
      camera.position.y = mouse.y * 4;
      camera.lookAt(scene.position);

      // Rotate scene very subtly
      scene.rotation.y = elapsedTime * 0.015;

      renderer.render(scene, camera);
    };

    animate();

    // --- 8. Cleanup and Strict Resource Disposal ---
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);

      // Dispose resources
      particleGroups.forEach((group) => {
        group.geometry.dispose();
        group.points.material.dispose();
      });

      if (particleTexture) particleTexture.dispose();
      
      renderer.dispose();
      if (containerRef.current && renderer.domElement.parentNode) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none', // Allow clicking elements through the canvas
        zIndex: 2,
        overflow: 'hidden'
      }}
    />
  );
}
