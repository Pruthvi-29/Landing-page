import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Html } from '@react-three/drei';
import Scene from './ThreeScene.jsx';

export default function Showroom(){
  return (
    <div className="w-full h-full">
      <Canvas shadows camera={{position:[0,1.5,3], fov:40}}>
        <ambientLight intensity={0.6}/>
        <directionalLight position={[5,5,5]} intensity={1} />
        <Suspense fallback={<Html>Loading 3D...</Html>}>
          <Scene />
          <Environment preset="sunset" />
        </Suspense>
        <OrbitControls enablePan={true} />
      </Canvas>
    </div>
  )
}
