import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import { useRef } from 'react'

function FloatingShape() {
  const mesh = useRef()
  const group = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (mesh.current) {
      mesh.current.rotation.x = t * 0.15
      mesh.current.rotation.y = t * 0.25
    }
    if (group.current) {
      // mouse parallax (smooth lerp)
      group.current.rotation.y += (state.mouse.x * 0.3 - group.current.rotation.y) * 0.03
      group.current.rotation.x += (state.mouse.y * 0.2 - group.current.rotation.x) * 0.03
    }
  })

  return (
    <group ref={group}>
      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={1}>
        <mesh ref={mesh} scale={1.4}>
          <torusKnotGeometry args={[1, 0.32, 180, 32]} />
          <MeshDistortMaterial
            color="#7c5cff"
            emissive="#3b1aff"
            emissiveIntensity={0.5}
            roughness={0.15}
            metalness={0.95}
            distort={0.35}
            speed={2}
          />
        </mesh>
      </Float>
    </group>
  )
}

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 4, 4]} intensity={2.5} color="#ffffff" />
      <pointLight position={[-4, -4, -4]} intensity={3} color="#7c5cff" />
      <pointLight position={[4, -4, 4]} intensity={2} color="#00d4ff" />
      <FloatingShape />
    </Canvas>
  )
}