import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Neural Network 3D Background
 * Creates an interactive particle network that responds to mouse movement
 */
const NeuralNetwork = () => {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const particlesRef = useRef(null);
  const linesRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Scene setup
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 100;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      precision: 'highp',
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Particle creation
    const particleCount = 150;
    const particles = new THREE.BufferGeometry();
    const positionArray = new Float32Array(particleCount * 3);
    const particleData = [];

    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 200;
      const y = (Math.random() - 0.5) * 200;
      const z = (Math.random() - 0.5) * 200;

      positionArray[i * 3] = x;
      positionArray[i * 3 + 1] = y;
      positionArray[i * 3 + 2] = z;

      particleData.push({
        x,
        y,
        z,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        vz: (Math.random() - 0.5) * 0.2,
        size: Math.random() * 2 + 1,
      });
    }

    particles.setAttribute(
      'position',
      new THREE.BufferAttribute(positionArray, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      size: 2,
      sizeAttenuation: true,
      color: 0x00d9ff,
      transparent: true,
      opacity: 0.8,
    });

    const particlesMesh = new THREE.Points(particles, particleMaterial);
    scene.add(particlesMesh);
    particlesRef.current = { mesh: particlesMesh, data: particleData, geometry: particles };

    // Create lines between particles
    const lineGeometry = new THREE.BufferGeometry();
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xb800e6,
      transparent: true,
      opacity: 0.3,
      linewidth: 1,
    });
    const lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lineSegments);
    linesRef.current = { mesh: lineSegments, geometry: lineGeometry };

    // Update lines between nearby particles
    const updateLines = () => {
      const positions = [];
      const maxDistance = 50;

      for (let i = 0; i < particleData.length; i++) {
        for (let j = i + 1; j < particleData.length; j++) {
          const dx = particleData[i].x - particleData[j].x;
          const dy = particleData[i].y - particleData[j].y;
          const dz = particleData[i].z - particleData[j].z;
          const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (distance < maxDistance) {
            positions.push(
              particleData[i].x,
              particleData[i].y,
              particleData[i].z
            );
            positions.push(
              particleData[j].x,
              particleData[j].y,
              particleData[j].z
            );
          }
        }
      }

      lineGeometry.setAttribute(
        'position',
        new THREE.BufferAttribute(new Float32Array(positions), 3)
      );
    };

    // Mouse interaction
    const handleMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      const positions = particlesRef.current.geometry.attributes.position.array;

      // Update particle positions
      for (let i = 0; i < particleData.length; i++) {
        particleData[i].vx += (Math.random() - 0.5) * 0.01;
        particleData[i].vy += (Math.random() - 0.5) * 0.01;
        particleData[i].vz += (Math.random() - 0.5) * 0.01;

        // Add mouse influence
        const dx = mouseRef.current.x * 100 - particleData[i].x;
        const dy = mouseRef.current.y * 100 - particleData[i].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 50) {
          particleData[i].vx += (dx / distance) * 0.5;
          particleData[i].vy += (dy / distance) * 0.5;
        }

        // Damping
        particleData[i].vx *= 0.98;
        particleData[i].vy *= 0.98;
        particleData[i].vz *= 0.98;

        particleData[i].x += particleData[i].vx;
        particleData[i].y += particleData[i].vy;
        particleData[i].z += particleData[i].vz;

        // Boundary conditions
        const boundary = 100;
        if (Math.abs(particleData[i].x) > boundary) {
          particleData[i].vx *= -0.5;
          particleData[i].x = Math.sign(particleData[i].x) * boundary;
        }
        if (Math.abs(particleData[i].y) > boundary) {
          particleData[i].vy *= -0.5;
          particleData[i].y = Math.sign(particleData[i].y) * boundary;
        }
        if (Math.abs(particleData[i].z) > boundary) {
          particleData[i].vz *= -0.5;
          particleData[i].z = Math.sign(particleData[i].z) * boundary;
        }

        positions[i * 3] = particleData[i].x;
        positions[i * 3 + 1] = particleData[i].y;
        positions[i * 3 + 2] = particleData[i].z;
      }

      particlesRef.current.geometry.attributes.position.needsUpdate = true;
      updateLines();

      renderer.render(scene, camera);
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      container.removeChild(renderer.domElement);
      renderer.dispose();
      particles.dispose();
      particleMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
};

export default NeuralNetwork;
