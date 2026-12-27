import { Canvas, useFrame } from '@react-three/fiber'
import { Billboard, OrbitControls } from '@react-three/drei'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

/* ── Module-scope radial textures (created outside render → pure) ── */
function createRadialTexture(stops) {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  stops.forEach(([p, c]) => grad.addColorStop(p, c))
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 256, 256)
  return new THREE.CanvasTexture(canvas)
}

const shadowTexture =
  typeof document !== 'undefined'
    ? createRadialTexture([
        [0, 'rgba(0,0,0,0.62)'],
        [0.45, 'rgba(0,0,0,0.32)'],
        [0.78, 'rgba(0,0,0,0.08)'],
        [1, 'rgba(0,0,0,0)'],
      ])
    : null

const warmGlowTexture =
  typeof document !== 'undefined'
    ? createRadialTexture([
        [0, 'rgba(255,255,255,1)'],
        [0.3, 'rgba(255,255,255,0.55)'],
        [0.65, 'rgba(255,255,255,0.12)'],
        [1, 'rgba(255,255,255,0)'],
      ])
    : null

/* ── Deterministic orbit configurations for envelopes ── */
const ENVELOPES = [
  { radius: 1.02, height: 1.52, speed: 0.46, phase: 0.3, size: 1.0, tilt: 0.4 },
  { radius: 1.34, height: 1.18, speed: -0.36, phase: 2.2, size: 0.86, tilt: -0.3 },
  { radius: 0.96, height: 1.88, speed: 0.54, phase: 4.1, size: 0.78, tilt: 0.55 },
  { radius: 1.42, height: 1.68, speed: -0.3, phase: 5.5, size: 0.72, tilt: -0.42 },
  { radius: 1.2, height: 0.92, speed: 0.4, phase: 3.3, size: 0.68, tilt: 0.25 },
]

/* ── Paper envelope with flap + wax seal ── */
function Envelope({ scale = 1 }) {
  const flapGeo = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(-0.14, 0)
    shape.lineTo(0.14, 0)
    shape.lineTo(0, -0.115)
    shape.closePath()
    return new THREE.ShapeGeometry(shape)
  }, [])

  return (
    <group scale={scale}>
      <mesh>
        <boxGeometry args={[0.28, 0.016, 0.19]} />
        <meshStandardMaterial color="#efe4cc" roughness={0.86} metalness={0.02} />
      </mesh>
      <mesh
        geometry={flapGeo}
        position={[0, 0.010, 0.095]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial
          color="#e2d4b6"
          roughness={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 0.011, -0.015]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.022, 12]} />
        <meshStandardMaterial color="#b3261e" roughness={0.5} />
      </mesh>
    </group>
  )
}

/* ── Orbiting envelopes ── */
function EnvelopeOrbit() {
  const groupRefs = useRef([])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    ENVELOPES.forEach((cfg, i) => {
      const g = groupRefs.current[i]
      if (!g) return
      const angle = t * cfg.speed + cfg.phase
      g.position.x = Math.cos(angle) * cfg.radius
      g.position.z = Math.sin(angle) * cfg.radius
      g.position.y = cfg.height + Math.sin(t * 1.4 + cfg.phase) * 0.06
      g.rotation.y = -angle + Math.PI / 2
      g.rotation.x = cfg.tilt + Math.sin(t * 1.1 + cfg.phase) * 0.12
      g.rotation.z = Math.sin(t * 0.9 + cfg.phase) * 0.15
    })
  })

  return (
    <group>
      {ENVELOPES.map((cfg, i) => (
        <group
          key={i}
          ref={(el) => {
            groupRefs.current[i] = el
          }}
        >
          <Envelope scale={cfg.size} />
        </group>
      ))}
    </group>
  )
}

/* ── Expanding radio-signal rings from the antenna ── */
function SignalWaves() {
  const refs = useRef([])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    refs.current.forEach((mesh, i) => {
      if (!mesh) return
      const p = (t * 0.42 + i / 3) % 1
      const s = 0.55 + p * 1.9
      mesh.scale.set(s, s, s)
      mesh.position.y = 2.66 + p * 0.55
      if (mesh.material) {
        mesh.material.opacity = Math.max(0, 1 - p) * 0.5
      }
    })
  })

  return (
    <group>
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          ref={(el) => {
            refs.current[i] = el
          }}
          position={[0, 2.66, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[0.22, 0.007, 8, 40]} />
          <meshBasicMaterial
            color="#ffd9a0"
            transparent
            opacity={0}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  )
}

/* ── Ground hover ripples ── */
function GroundRipples() {
  const refs = useRef([])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    refs.current.forEach((mesh, i) => {
      if (!mesh) return
      const p = (t * 0.28 + i * 0.5) % 1
      const s = 0.75 + p * 0.55
      mesh.scale.set(s, s, s)
      if (mesh.material) {
        mesh.material.opacity = (1 - p) * 0.18
      }
    })
  })

  return (
    <group>
      {[0, 1].map((i) => (
        <mesh
          key={i}
          ref={(el) => {
            refs.current[i] = el
          }}
          position={[0, 0.098, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.72, 0.75, 48]} />
          <meshBasicMaterial
            color="#d9c7a8"
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}

/* ── Slowly rotating brass orbital hoop with beads ── */
function OrbitHoop() {
  const hoopRef = useRef(null)

  useFrame((state) => {
    if (hoopRef.current) {
      hoopRef.current.rotation.y = state.clock.elapsedTime * 0.12
    }
  })

  const beads = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3]

  return (
    <group ref={hoopRef} position={[0, 1.5, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.5, 0.006, 8, 80]} />
        <meshStandardMaterial color="#b28b4d" roughness={0.35} metalness={0.82} />
      </mesh>
      {beads.map((a, i) => (
        <mesh key={i} position={[Math.cos(a) * 1.5, 0, Math.sin(a) * 1.5]}>
          <sphereGeometry args={[0.024, 12, 12]} />
          <meshStandardMaterial color="#d8ac60" roughness={0.28} metalness={0.88} />
        </mesh>
      ))}
    </group>
  )
}

/* ── Hover Post capsule model ── */
function PostboxModel() {
  const rivets = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2
        return { x: Math.cos(a) * 0.523, z: Math.sin(a) * 0.523 }
      }),
    []
  )

  return (
    <group>
      {/* Main terracotta body */}
      <mesh position={[0, 1.05, 0]}>
        <cylinderGeometry args={[0.44, 0.5, 1.1, 44]} />
        <meshStandardMaterial color="#7c2d24" roughness={0.5} metalness={0.22} />
      </mesh>

      {/* Brass base band */}
      <mesh position={[0, 0.545, 0]}>
        <cylinderGeometry args={[0.515, 0.515, 0.09, 44]} />
        <meshStandardMaterial color="#c99a4f" roughness={0.28} metalness={0.85} />
      </mesh>

      {/* Dark base plate */}
      <mesh position={[0, 0.49, 0]}>
        <cylinderGeometry args={[0.47, 0.47, 0.035, 40]} />
        <meshStandardMaterial color="#2a2c33" roughness={0.42} metalness={0.72} />
      </mesh>

      {/* Mid brass ring */}
      <mesh position={[0, 1.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.473, 0.012, 12, 48]} />
        <meshStandardMaterial color="#c99a4f" roughness={0.28} metalness={0.85} />
      </mesh>

      {/* Rivets on base band */}
      {rivets.map((r, i) => (
        <mesh key={i} position={[r.x, 0.545, r.z]}>
          <sphereGeometry args={[0.018, 10, 10]} />
          <meshStandardMaterial color="#e0b66b" roughness={0.25} metalness={0.9} />
        </mesh>
      ))}

      {/* Dome rim + hemisphere */}
      <mesh position={[0, 1.6, 0]}>
        <cylinderGeometry args={[0.465, 0.465, 0.05, 44]} />
        <meshStandardMaterial color="#c99a4f" roughness={0.3} metalness={0.85} />
      </mesh>
      <mesh position={[0, 1.625, 0]}>
        <sphereGeometry args={[0.45, 44, 22, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#7c2d24" roughness={0.5} metalness={0.22} />
      </mesh>

      {/* Finial */}
      <mesh position={[0, 2.13, 0]}>
        <cylinderGeometry args={[0.03, 0.04, 0.12, 16]} />
        <meshStandardMaterial color="#c99a4f" roughness={0.3} metalness={0.85} />
      </mesh>
      <mesh position={[0, 2.21, 0]}>
        <sphereGeometry args={[0.055, 18, 18]} />
        <meshStandardMaterial color="#d8ac60" roughness={0.26} metalness={0.88} />
      </mesh>

      {/* Slot assembly */}
      <group position={[0, 1.28, 0.44]}>
        <mesh>
          <boxGeometry args={[0.43, 0.16, 0.055]} />
          <meshStandardMaterial color="#c99a4f" roughness={0.3} metalness={0.85} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[0.34, 0.075, 0.02]} />
          <meshStandardMaterial color="#140f0e" roughness={0.8} metalness={0.1} />
        </mesh>
        {/* Letter poking out of the slot */}
        <mesh position={[0.015, 0.006, 0.09]} rotation={[0, 0, 0.06]}>
          <boxGeometry args={[0.22, 0.012, 0.14]} />
          <meshStandardMaterial color="#efe4cc" roughness={0.88} />
        </mesh>
        {/* Hood */}
        <mesh position={[0, 0.105, 0.035]} rotation={[0.34, 0, 0]}>
          <boxGeometry args={[0.44, 0.022, 0.09]} />
          <meshStandardMaterial color="#b98a44" roughness={0.32} metalness={0.85} />
        </mesh>
        {/* Cream plaque */}
        <mesh position={[0, -0.24, 0.035]}>
          <boxGeometry args={[0.3, 0.085, 0.016]} />
          <meshStandardMaterial color="#e8dcc2" roughness={0.7} metalness={0.1} />
        </mesh>
        <mesh position={[-0.02, -0.225, 0.045]}>
          <boxGeometry args={[0.16, 0.016, 0.005]} />
          <meshStandardMaterial color="#3b3328" roughness={0.8} />
        </mesh>
        <mesh position={[-0.01, -0.255, 0.045]}>
          <boxGeometry args={[0.22, 0.012, 0.005]} />
          <meshStandardMaterial color="#3b3328" roughness={0.8} />
        </mesh>
      </group>

      {/* Antenna */}
      <mesh position={[0, 2.41, 0]}>
        <cylinderGeometry args={[0.012, 0.016, 0.42, 10]} />
        <meshStandardMaterial color="#8a744f" roughness={0.35} metalness={0.8} />
      </mesh>
      <mesh position={[0, 2.64, 0]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial
          color="#ffdca8"
          emissive="#ffb85c"
          emissiveIntensity={2.6}
          roughness={0.2}
        />
      </mesh>

      {/* Antigravity thruster */}
      <group>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.34, 0.2, 0.26, 30]} />
          <meshStandardMaterial color="#2a2c33" roughness={0.42} metalness={0.72} />
        </mesh>
        <mesh position={[0, 0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.195, 0.02, 12, 36]} />
          <meshStandardMaterial color="#c99a4f" roughness={0.3} metalness={0.85} />
        </mesh>
        <mesh position={[0, 0.205, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.17, 28]} />
          <meshBasicMaterial color="#ffd9a3" toneMapped={false} />
        </mesh>

        {/* Thruster beam */}
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.17, 0.66, 0.52, 28, 1, true]} />
          <meshBasicMaterial
            color="#ffbe7a"
            transparent
            opacity={0.15}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[0, -0.01, 0]}>
          <cylinderGeometry args={[0.09, 0.34, 0.46, 22, 1, true]} />
          <meshBasicMaterial
            color="#ffd9a6"
            transparent
            opacity={0.3}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Warm thruster light + lamp light */}
      <pointLight position={[0, 0.1, 0]} intensity={4.5} distance={3.2} decay={2} color="#ffb25e" />
      <pointLight position={[0, 2.66, 0.1]} intensity={1.6} distance={2.2} decay={2} color="#ffd28a" />

      {/* Lamp halo — billboard so it always faces the camera */}
      {warmGlowTexture && (
        <Billboard position={[0, 2.64, 0]}>
          <mesh scale={[0.8, 0.8, 1]}>
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial
              map={warmGlowTexture}
              color="#ffd9a0"
              transparent
              opacity={0.5}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
        </Billboard>
      )}
    </group>
  )
}

/* ── Full diorama ── */
function PostboxDiorama() {
  const hoverRef = useRef(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (hoverRef.current) {
      hoverRef.current.position.y = 0.4 + Math.sin(t * 1.25) * 0.045
      hoverRef.current.rotation.z = Math.sin(t * 0.55) * 0.012
      hoverRef.current.rotation.x = Math.cos(t * 0.45) * 0.01
    }
  })

  return (
    <group>
      {/* Lights */}
      <ambientLight intensity={0.5} color="#d9d3c5" />
      <directionalLight position={[5.5, 6.5, 5]} intensity={2.4} color="#fff0d6" />
      <directionalLight position={[-4.5, 3.2, -4]} intensity={1.7} color="#a3b8dd" />
      <pointLight position={[0, 0.55, 0]} intensity={3.5} distance={2.8} decay={2} color="#ffbe7a" />

      {/* Stone plinth + shadow + ripples */}
      <group>
        <mesh position={[0, 0.045, 0]}>
          <cylinderGeometry args={[1.32, 1.38, 0.09, 56]} />
          <meshStandardMaterial color="#232329" roughness={0.86} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0.092, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.12, 1.145, 64]} />
          <meshStandardMaterial color="#b98f4e" metalness={0.85} roughness={0.3} />
        </mesh>
        {shadowTexture && (
          <mesh
            position={[0, 0.094, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[2.5, 2.5, 1]}
          >
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial
              map={shadowTexture}
              transparent
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
        )}
        <GroundRipples />
      </group>

      {/* Hovering assembly */}
      <group ref={hoverRef} position={[0, 0.4, 0]}>
        <PostboxModel />
        <SignalWaves />
        <EnvelopeOrbit />
        <OrbitHoop />
      </group>
    </group>
  )
}

export default function PostboxScene() {
  const [interacted, setInteracted] = useState(false)

  return (
    <div className="postbox-scene" onPointerDown={() => setInteracted(true)}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [5.0, 3.6, 6.0], fov: 36, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ width: '100%', height: '100%', touchAction: 'pan-y' }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.12
        }}
      >
        <PostboxDiorama />
        <OrbitControls
          makeDefault
          target={[0, 1.45, 0]}
          enablePan={false}
          enableZoom={false}
          enableRotate
          enableDamping
          dampingFactor={0.07}
          rotateSpeed={0.85}
          minPolarAngle={0.55}
          maxPolarAngle={Math.PI / 2 - 0.03}
        />
      </Canvas>

      {!interacted && (
        <div className="postbox-hint">Drag to inspect artifact</div>
      )}
    </div>
  )
}