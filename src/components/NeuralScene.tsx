"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Line, Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

function NeuralCore() {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const { camera } = useThree();
  const points = useMemo(() => Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2;
    return new THREE.Vector3(Math.cos(a) * (1.45 + Math.cos(i * 2.2) * .18), Math.sin(i * 1.7) * 1.05, Math.sin(a) * (1.45 + Math.cos(i * 2.2) * .18));
  }), []);
  const links = useMemo(() => points.map((point, i) => [point, points[(i + 1) % points.length]]), [points]);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = (event: PointerEvent) => { mouse.current.x = (event.clientX / window.innerWidth - .5) * 2; mouse.current.y = (event.clientY / window.innerHeight - .5) * -2; };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * .18;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, mouse.current.y * .18, .04);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, mouse.current.x * -.12, .04);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.current.x * .35, .025);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouse.current.y * .22, .025);
    camera.lookAt(0, 0, 0);
    if (shell.current) { shell.current.rotation.y -= delta * .12; shell.current.rotation.x += delta * .06; }
  });

  return <group ref={group}>
    <mesh ref={shell}><icosahedronGeometry args={[1.12, 2]} /><meshPhysicalMaterial color="#172a55" emissive="#312e81" emissiveIntensity={.8} transparent opacity={.28} roughness={.12} metalness={.6} transmission={.65} thickness={.8} wireframe /></mesh>
    <mesh><sphereGeometry args={[.62, 32, 32]} /><meshStandardMaterial color="#67e8f9" emissive="#6366f1" emissiveIntensity={3.4} roughness={.25} metalness={.35} /></mesh>
    {points.map((point, i) => <mesh key={i} position={point}><sphereGeometry args={[.09 + (i % 3) * .025, 12, 12]} /><meshStandardMaterial color="#a5f3fc" emissive="#22d3ee" emissiveIntensity={4} /></mesh>)}
    {links.map((link, i) => <Line key={i} points={link} color={i % 2 ? "#8b5cf6" : "#67e8f9"} transparent opacity={.72} lineWidth={1.3} />)}
    {[1.55, 1.9, 2.25].map((radius, i) => <mesh key={radius} rotation={[i * .8, i * .55, i * .3]}><torusGeometry args={[radius, .009, 8, 128]} /><meshBasicMaterial color={i === 1 ? "#a78bfa" : "#67e8f9"} transparent opacity={.52} /></mesh>)}
  </group>;
}

export default function NeuralScene() {
  return <div className="neural-scene" aria-label="Interactive 3D neural network visualization" role="img">
    <Canvas camera={{ position: [0, 0, 5.4], fov: 42 }} dpr={[1, 1.7]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={.45} /><pointLight position={[3, 3, 4]} color="#67e8f9" intensity={18} distance={8} /><pointLight position={[-4, -2, 2]} color="#8b5cf6" intensity={14} distance={8} />
      <Float speed={1.2} rotationIntensity={.12} floatIntensity={.25}><NeuralCore /></Float>
      <Sparkles count={110} scale={[5.8, 5.8, 5.8]} size={1.3} speed={.25} color="#8b5cf6" /><Sparkles count={70} scale={[4.8, 4.8, 4.8]} size={1.8} speed={.4} color="#67e8f9" />
    </Canvas>
  </div>;
}
