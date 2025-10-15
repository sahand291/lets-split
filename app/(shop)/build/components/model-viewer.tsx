'use client'

import {
  Environment,
  OrbitControls,
  PerspectiveCamera,
  useGLTF,
} from '@react-three/drei'
import { Canvas } from '@react-three/fiber'

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url)
  return <primitive object={scene} />
}

export function ModelViewer() {
  return (
    <Canvas>
      <PerspectiveCamera makeDefault fov={20} position={[0, 0, 2]} />
      <Model url="/models/pcb.glb" />
      <ambientLight intensity={1} />
      <Environment preset={'apartment'} />
      <OrbitControls />
    </Canvas>
  )
}
