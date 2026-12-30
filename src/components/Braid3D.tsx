"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Braid() {
  const group = useRef<THREE.Group>(null);
  const strands = useMemo(() => [0, 1, 2].map((i) => new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(Array.from({ length: 120 }, (_, n) => {
      const t = n / 119, a = t * Math.PI * 10 + (i * Math.PI * 2) / 3, w = 1 - t * 0.5;
      return new THREE.Vector3(Math.sin(a) * 0.55 * w, 3 - t * 6, Math.sin(a * 2) * 0.25 * w);
    })), 240, 0.2, 12)), []);
  useFrame(({ pointer, clock }) => {
    if (group.current) group.current.rotation.y = pointer.x * 0.7 + Math.sin(clock.elapsedTime * 0.4) * 0.3;
  });
  return <group ref={group} rotation-z={0.2}>{strands.map((g, i) =>
    <mesh key={i} geometry={g}><meshStandardMaterial color="#c9a96a" metalness={0.6} roughness={0.35} /></mesh>)}</group>;
}
export default function Braid3D() {
  return <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 55 }} aria-hidden>
    <ambientLight intensity={0.8} /><directionalLight position={[3, 4, 5]} intensity={2.5} /><Braid />
  </Canvas>;
}
