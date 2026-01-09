import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

export const FloatingGeometry = () => {
  const mesh1 = useRef<THREE.Mesh>(null);
  const mesh2 = useRef<THREE.Mesh>(null);
  const mesh3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    
    if (mesh1.current) {
      mesh1.current.rotation.x = t * 0.1;
      mesh1.current.rotation.y = t * 0.15;
      mesh1.current.position.y = Math.sin(t * 0.5) * 0.5;
    }
    
    if (mesh2.current) {
      mesh2.current.rotation.x = t * 0.12;
      mesh2.current.rotation.z = t * 0.1;
      mesh2.current.position.y = Math.sin(t * 0.5 + 1) * 0.3;
    }
    
    if (mesh3.current) {
      mesh3.current.rotation.y = t * 0.08;
      mesh3.current.rotation.z = t * 0.12;
      mesh3.current.position.y = Math.sin(t * 0.5 + 2) * 0.4;
    }
  });

  return (
    <>
      {/* Main sphere */}
      <mesh ref={mesh1} position={[3, 0, -2]}>
        <icosahedronGeometry args={[1.5, 1]} />
        <MeshDistortMaterial
          color="#00d4ff"
          transparent
          opacity={0.4}
          distort={0.3}
          speed={2}
          roughness={0.2}
        />
      </mesh>
      
      {/* Torus */}
      <mesh ref={mesh2} position={[-4, 1, -3]}>
        <torusGeometry args={[1, 0.4, 16, 100]} />
        <meshStandardMaterial
          color="#8b5cf6"
          transparent
          opacity={0.5}
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>
      
      {/* Octahedron */}
      <mesh ref={mesh3} position={[0, -2, -4]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#ec4899"
          transparent
          opacity={0.4}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>
    </>
  );
};
