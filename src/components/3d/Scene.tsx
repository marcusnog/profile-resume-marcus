"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Sphere,
  MeshDistortMaterial,
  Float,
  Stars,
  Trail,
  OrbitControls,
} from "@react-three/drei";
import { EffectComposer, Bloom, ChromaticAberration } from "@react-three/postprocessing";
import * as THREE from "three";

function FloatingOrb({
  position,
  color,
  size,
  speed,
}: {
  position: [number, number, number];
  color: string;
  size: number;
  speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y =
      position[1] + Math.sin(clock.elapsedTime * speed) * 0.4;
    ref.current.rotation.x = clock.elapsedTime * 0.3;
    ref.current.rotation.z = clock.elapsedTime * 0.2;
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[size, 32, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.4}
        roughness={0.1}
        metalness={0.9}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

function ParticleField() {
  const count = 200;
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.02;
    ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.01) * 0.1;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#00d4ff"
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

function MainSphere() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.1;
    ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.05) * 0.1;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <Sphere ref={ref} args={[1.5, 64, 64]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#0a1628"
          emissive="#00d4ff"
          emissiveIntensity={0.15}
          roughness={0.1}
          metalness={1}
          distort={0.35}
          speed={2}
          wireframe={false}
        />
      </Sphere>

      {/* Wireframe overlay */}
      <Sphere args={[1.52, 16, 16]} position={[0, 0, 0]}>
        <meshBasicMaterial
          color="#00d4ff"
          wireframe
          transparent
          opacity={0.12}
        />
      </Sphere>
    </Float>
  );
}

function TechRing({
  radius,
  speed,
  color,
  tilt,
}: {
  radius: number;
  speed: number;
  color: string;
  tilt: number;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * speed;
  });

  return (
    <group ref={ref} rotation={[tilt, 0, 0]}>
      <mesh>
        <torusGeometry args={[radius, 0.01, 8, 80]} />
        <meshBasicMaterial color={color} transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

function CodeCubes() {
  const positions: [number, number, number][] = [
    [3.5, 1, -1],
    [-3.2, -1, 0.5],
    [2.8, -2, 1],
    [-2.5, 2, -0.5],
    [4, -0.5, -2],
  ];

  return (
    <>
      {positions.map((pos, i) => (
        <Float
          key={i}
          speed={1 + i * 0.3}
          rotationIntensity={1}
          floatIntensity={0.5}
        >
          <Trail
            width={0.5}
            length={4}
            color={i % 2 === 0 ? "#00d4ff" : "#7c3aed"}
            attenuation={(t) => t * t}
          >
            <mesh position={pos}>
              <boxGeometry args={[0.18, 0.18, 0.18]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? "#00d4ff" : "#7c3aed"}
                emissive={i % 2 === 0 ? "#00d4ff" : "#7c3aed"}
                emissiveIntensity={1}
                roughness={0}
                metalness={1}
              />
            </mesh>
          </Trail>
        </Float>
      ))}
    </>
  );
}

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#00d4ff" />
      <pointLight position={[-5, -5, -5]} intensity={1} color="#7c3aed" />
      <pointLight position={[0, 5, 0]} intensity={0.8} color="#f59e0b" />

      <Stars
        radius={80}
        depth={60}
        count={3000}
        factor={2}
        saturation={0.5}
        fade
        speed={0.5}
      />

      <ParticleField />
      <MainSphere />

      <TechRing radius={2.5} speed={0.4} color="#00d4ff" tilt={0.3} />
      <TechRing radius={3.2} speed={-0.3} color="#7c3aed" tilt={-0.5} />
      <TechRing radius={2.8} speed={0.2} color="#f59e0b" tilt={1.2} />

      <FloatingOrb position={[3.5, 0.5, -2]} color="#00d4ff" size={0.3} speed={0.8} />
      <FloatingOrb position={[-3, -0.5, -1]} color="#7c3aed" size={0.25} speed={1.1} />
      <FloatingOrb position={[2, -2, 0.5]} color="#f59e0b" size={0.2} speed={0.6} />

      <CodeCubes />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 1.8}
        minPolarAngle={Math.PI / 3}
      />

      <EffectComposer>
        <Bloom
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          intensity={1.5}
          mipmapBlur
        />
        <ChromaticAberration offset={new THREE.Vector2(0.0005, 0.0005)} radialModulation={false} modulationOffset={0} />
      </EffectComposer>
    </Canvas>
  );
}
