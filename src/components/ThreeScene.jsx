import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshReflectorMaterial, useGLTF } from "@react-three/drei";

export default function Scene() {
  const ref = useRef();

  // Load your scooter model (place it in public/models/scooter.glb)
  const { scene } = useGLTF("/models/vespa_scooty.glb");

  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.3;
  });

return (
  <>
    <group position={[0, 0.5, 0]}>
      {/* Vehicle */}
      <primitive ref={ref} object={scene} scale={1.5} position={[0, 0, 0]} />

      {/* Floor reflection */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <MeshReflectorMaterial
          blur={[400, 100]}
          mixBlur={1}
          mixStrength={0.8}
          roughness={0.6}
          depthScale={1.2}
        />
      </mesh>
      

      {/* Spotlight from above */}
      <spotLight
        position={[0, 5, 0]}
        angle={0.4}
        penumbra={0.5}
        intensity={2}
        castShadow
      />
      <ambientLight intensity={0.2} />
    </group>
  </>
);
}
