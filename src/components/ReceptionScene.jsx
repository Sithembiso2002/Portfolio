import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, RoundedBox } from '@react-three/drei'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

/* ── Module-scope textures (created outside render → pure) ── */
function createGlowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.25, 'rgba(255,255,255,0.72)')
  grad.addColorStop(0.55, 'rgba(255,255,255,0.22)')
  grad.addColorStop(0.82, 'rgba(255,255,255,0.05)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 256, 256)
  return new THREE.CanvasTexture(canvas)
}

const glowTexture =
  typeof document !== 'undefined' ? createGlowTexture() : null

/* Deterministic pseudo-random helper (pure — no Math.random in render) */
function seeded(i, salt = 1) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
  return x - Math.floor(x)
}

function Glow({
  position,
  scale = [1, 1],
  color = '#ffffff',
  opacity = 0.6,
  rotation = [0, 0, 0],
}) {
  if (!glowTexture) return null
  return (
    <mesh position={position} rotation={rotation} scale={[scale[0], scale[1], 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        map={glowTexture}
        color={color}
        transparent
        opacity={opacity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

/* ── Deep-space window with planet, rings, nebula & deterministic stars ── */
function SpaceWindow() {
  const stars = useMemo(() => {
    return Array.from({ length: 46 }, (_, i) => ({
      x: -1.42 + seeded(i, 1) * 2.84,
      y: 0.55 + seeded(i, 2) * 1.72,
      size: 0.018 + seeded(i, 3) * 0.032,
      color:
        i % 3 === 0 ? '#7dd3fc' : i % 5 === 0 ? '#c4b5fd' : '#ffffff',
      opacity: 0.45 + seeded(i, 4) * 0.55,
    }))
  }, [])

  const planetRef = useRef()

  useFrame((_, delta) => {
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.16
    }
  })

  return (
    <group position={[0, 1.65, -2.14]}>
      {/* Backing dark space */}
      <mesh>
        <planeGeometry args={[3.3, 2.0]} />
        <meshBasicMaterial color="#030514" toneMapped={false} />
      </mesh>

      {/* Nebula glows */}
      <mesh position={[-0.7, 0.35, 0.015]}>
        <planeGeometry args={[1.8, 1.3]} />
        <meshBasicMaterial
          map={glowTexture}
          color="#4338ca"
          transparent
          opacity={0.42}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0.85, -0.25, 0.016]}>
        <planeGeometry args={[1.5, 1.2]} />
        <meshBasicMaterial
          map={glowTexture}
          color="#0891b2"
          transparent
          opacity={0.38}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0.2, 0.55, 0.016]}>
        <planeGeometry args={[1.2, 0.8]} />
        <meshBasicMaterial
          map={glowTexture}
          color="#c026d3"
          transparent
          opacity={0.24}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Stars */}
      {stars.map((s, idx) => (
        <mesh key={idx} position={[s.x, s.y, 0.03]}>
          <circleGeometry args={[s.size, 8]} />
          <meshBasicMaterial
            color={s.color}
            transparent
            opacity={s.opacity}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Ringed planet */}
      <group ref={planetRef} position={[0.78, 0.14, 0.09]}>
        <mesh>
          <sphereGeometry args={[0.34, 28, 28]} />
          <meshStandardMaterial
            color="#4f46e5"
            emissive="#312e81"
            emissiveIntensity={0.85}
            roughness={0.35}
            metalness={0.3}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.6, 0.3, 0.4]}>
          <ringGeometry args={[0.46, 0.62, 48]} />
          <meshBasicMaterial
            color="#67e8f9"
            transparent
            opacity={0.78}
            side={THREE.DoubleSide}
            toneMapped={false}
          />
        </mesh>
        <mesh
          position={[0, 0, 0.01]}
          scale={[1.75, 1.75, 1]}
        >
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={glowTexture}
            color="#6366f1"
            transparent
            opacity={0.55}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Small moon */}
      <mesh position={[-0.92, 0.48, 0.06]}>
        <sphereGeometry args={[0.11, 20, 20]} />
        <meshStandardMaterial
          color="#a5b4fc"
          emissive="#1e1b4b"
          emissiveIntensity={0.6}
          roughness={0.5}
        />
      </mesh>

      {/* Window frame bars */}
      <mesh position={[0, 1.04, 0.04]}>
        <boxGeometry args={[3.46, 0.1, 0.1]} />
        <meshStandardMaterial color="#1e294e" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, -1.04, 0.04]}>
        <boxGeometry args={[3.46, 0.1, 0.1]} />
        <meshStandardMaterial color="#1e294e" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[-1.68, 0, 0.04]}>
        <boxGeometry args={[0.1, 2.14, 0.1]} />
        <meshStandardMaterial color="#1e294e" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[1.68, 0, 0.04]}>
        <boxGeometry args={[0.1, 2.14, 0.1]} />
        <meshStandardMaterial color="#1e294e" metalness={0.6} roughness={0.35} />
      </mesh>
      {/* Vertical mullions */}
      {[-0.56, 0.56].map((x) => (
        <mesh key={x} position={[x, 0, 0.04]}>
          <boxGeometry args={[0.045, 2.0, 0.06]} />
          <meshStandardMaterial color="#263566" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
    </group>
  )
}

/* ── Curved / sleek reception desk ── */
function ReceptionDesk() {
  return (
    <group position={[0, 0, -0.35]}>
      {/* Main curved front body */}
      <mesh position={[0, 0.62, 0]}>
        <cylinderGeometry args={[1.22, 1.3, 1.16, 36, 1, false, -Math.PI * 0.38, Math.PI * 0.76]} />
        <meshStandardMaterial
          color="#10182c"
          roughness={0.42}
          metalness={0.55}
        />
      </mesh>

      {/* Desk countertop */}
      <mesh position={[0, 1.22, 0]}>
        <cylinderGeometry args={[1.34, 1.34, 0.08, 36, 1, false, -Math.PI * 0.42, Math.PI * 0.84]} />
        <meshStandardMaterial
          color="#1c2747"
          roughness={0.28}
          metalness={0.65}
        />
      </mesh>

      {/* Glowing cyan front edge trim */}
      <mesh position={[0, 1.165, 0]}>
        <cylinderGeometry args={[1.325, 1.325, 0.032, 36, 1, true, -Math.PI * 0.41, Math.PI * 0.82]} />
        <meshBasicMaterial color="#22d3ee" toneMapped={false} side={THREE.DoubleSide} />
      </mesh>

      {/* Under-desk violet glow strip */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[1.26, 1.26, 0.035, 36, 1, true, -Math.PI * 0.38, Math.PI * 0.76]} />
        <meshBasicMaterial color="#818cf8" toneMapped={false} side={THREE.DoubleSide} />
      </mesh>

      {/* Inner desk platform for receptionist */}
      <RoundedBox
        args={[1.5, 0.08, 0.85]}
        radius={0.02}
        smoothness={3}
        position={[0, 1.17, -0.58]}
      >
        <meshStandardMaterial color="#1a233e" roughness={0.35} metalness={0.6} />
      </RoundedBox>

      {/* Front neon emblem plaque */}
      <mesh position={[0, 0.66, 1.26]} rotation={[0, 0, 0]}>
        <planeGeometry args={[0.68, 0.2]} />
        <meshStandardMaterial
          color="#0b1222"
          emissive="#0e7490"
          emissiveIntensity={0.45}
          roughness={0.4}
          metalness={0.5}
        />
      </mesh>
      <mesh position={[0, 0.66, 1.275]}>
        <planeGeometry args={[0.52, 0.045]} />
        <meshBasicMaterial color="#67e8f9" toneMapped={false} />
      </mesh>
    </group>
  )
}

/* ── Floating orbital hologram above the desk ── */
function ReceptionHologram() {
  const group = useRef()
  const ring1 = useRef()
  const ring2 = useRef()
  const core = useRef()

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (group.current) {
      group.current.position.y = 2.08 + Math.sin(t * 1.4) * 0.055
    }
    if (ring1.current) {
      ring1.current.rotation.z += delta * 0.55
      ring1.current.rotation.x = Math.sin(t * 0.6) * 0.22
    }
    if (ring2.current) {
      ring2.current.rotation.z -= delta * 0.42
      ring2.current.rotation.y = Math.cos(t * 0.5) * 0.28
    }
    if (core.current) {
      core.current.rotation.y += delta * 0.8
    }
  })

  return (
    <group ref={group} position={[0, 2.08, -0.05]}>
      {/* Vertical light beam under hologram */}
      <mesh position={[0, -0.45, 0]}>
        <cylinderGeometry args={[0.28, 0.46, 0.85, 24, 1, true]} />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.12}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Core glowing orb */}
      <mesh ref={core}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          color="#a5f3fc"
          emissive="#22d3ee"
          emissiveIntensity={2.2}
          roughness={0.1}
          metalness={0.4}
        />
      </mesh>

      {/* Orbital ring 1 */}
      <mesh ref={ring1} rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[0.42, 0.015, 12, 48]} />
        <meshBasicMaterial color="#22d3ee" toneMapped={false} />
      </mesh>

      {/* Orbital ring 2 */}
      <mesh ref={ring2} rotation={[Math.PI / 2.9, -0.5, 0.4]}>
        <torusGeometry args={[0.54, 0.012, 12, 48]} />
        <meshBasicMaterial color="#a78bfa" toneMapped={false} />
      </mesh>

      {/* Halo glow */}
      <mesh scale={[1.5, 1.5, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={glowTexture}
          color="#38bdf8"
          transparent
          opacity={0.45}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      <pointLight
        position={[0, 0, 0.3]}
        color="#22d3ee"
        intensity={3.5}
        distance={3.2}
        decay={2}
      />
    </group>
  )
}

/* ── Dual holographic reception monitors ── */
function DeskMonitors() {
  return (
    <group position={[0, 1.21, -0.78]}>
      {[-0.38, 0.38].map((x, idx) => (
        <group
          key={x}
          position={[x, 0.24, 0]}
          rotation={[0, idx === 0 ? 0.22 : -0.22, 0]}
        >
          <RoundedBox args={[0.58, 0.36, 0.04]} radius={0.02} smoothness={3} position={[0, 0, -0.02]}>
            <meshStandardMaterial color="#090d18" roughness={0.35} metalness={0.55} />
          </RoundedBox>
          <mesh position={[0, 0, 0.005]}>
            <planeGeometry args={[0.52, 0.3]} />
            <meshBasicMaterial color="#09182a" toneMapped={false} />
          </mesh>
          {/* UI lines */}
          <mesh position={[-0.1, 0.08, 0.01]}>
            <planeGeometry args={[0.26, 0.026]} />
            <meshBasicMaterial color="#22d3ee" toneMapped={false} />
          </mesh>
          <mesh position={[-0.04, 0.02, 0.01]}>
            <planeGeometry args={[0.34, 0.02]} />
            <meshBasicMaterial color="#a5f3fc" toneMapped={false} />
          </mesh>
          <mesh position={[-0.08, -0.04, 0.01]}>
            <planeGeometry args={[0.22, 0.02]} />
            <meshBasicMaterial color="#fbbf24" toneMapped={false} />
          </mesh>
          <mesh position={[-0.02, -0.1, 0.01]}>
            <planeGeometry args={[0.3, 0.02]} />
            <meshBasicMaterial color="#c084fc" toneMapped={false} />
          </mesh>
          <mesh position={[0, 0, 0.02]} scale={[1.45, 1.15, 1]}>
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial
              map={glowTexture}
              color="#22d3ee"
              transparent
              opacity={0.35}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[0, -0.22, -0.03]}>
            <boxGeometry args={[0.05, 0.14, 0.04]} />
            <meshStandardMaterial color="#0b0f1b" metalness={0.5} roughness={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/* ── Lounge chair ── */
function LoungeChair({ position, rotation = [0, 0, 0], accent = '#22d3ee' }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Base */}
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.3, 0.34, 0.06, 24]} />
        <meshStandardMaterial color="#141b30" metalness={0.65} roughness={0.3} />
      </mesh>
      {/* Stem */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 0.3, 16]} />
        <meshStandardMaterial color="#1d2744" metalness={0.7} roughness={0.28} />
      </mesh>
      {/* Seat */}
      <RoundedBox args={[0.62, 0.12, 0.58]} radius={0.05} smoothness={4} position={[0, 0.4, 0]}>
        <meshStandardMaterial color="#1a2544" roughness={0.55} metalness={0.18} />
      </RoundedBox>
      {/* Backrest */}
      <RoundedBox
        args={[0.62, 0.54, 0.1]}
        radius={0.045}
        smoothness={4}
        position={[0, 0.68, -0.25]}
        rotation={[-0.16, 0, 0]}
      >
        <meshStandardMaterial color="#1a2544" roughness={0.55} metalness={0.18} />
      </RoundedBox>
      {/* Accent trim */}
      <mesh position={[0, 0.5, -0.19]} rotation={[-0.16, 0, 0]}>
        <boxGeometry args={[0.44, 0.025, 0.03]} />
        <meshBasicMaterial color={accent} toneMapped={false} />
      </mesh>
    </group>
  )
}

/* ── Futuristic potted plant ── */
function SpacePlant({ position }) {
  const leaves = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        angle: (i * Math.PI * 2) / 8,
        tilt: 0.34 + (i % 3) * 0.1,
        len: 0.34 + (i % 2) * 0.09,
      })),
    []
  )

  return (
    <group position={position}>
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.18, 0.14, 0.44, 20]} />
        <meshStandardMaterial color="#1b223a" roughness={0.55} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.445, 0]}>
        <torusGeometry args={[0.175, 0.015, 10, 24]} />
        <meshBasicMaterial color="#22d3ee" toneMapped={false} />
      </mesh>
      {leaves.map((l, i) => (
        <group key={i} rotation={[0, l.angle, 0]}>
          <mesh position={[0.06, 0.44 + l.len * 0.52, 0]} rotation={[0, 0, -l.tilt]}>
            <coneGeometry args={[0.065, l.len, 4]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#0f766e' : '#14b8a6'}
              roughness={0.7}
              metalness={0.1}
              emissive="#062e2b"
              emissiveIntensity={0.4}
            />
          </mesh>
        </group>
      ))}
      <mesh position={[0.02, 0.85, 0.01]} rotation={[0.08, 0, 0.08]}>
        <coneGeometry args={[0.06, 0.44, 4]} />
        <meshStandardMaterial color="#2dd4bf" roughness={0.65} emissive="#0d9488" emissiveIntensity={0.45} />
      </mesh>
    </group>
  )
}

/* ── Floor medallion / platform ring ── */
function FloorRing() {
  return (
    <group position={[0, 0.015, -0.35]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.45, 1.56, 64]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.65} toneMapped={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.78, 1.82, 64]} />
        <meshBasicMaterial color="#818cf8" transparent opacity={0.38} toneMapped={false} />
      </mesh>
      <Glow
        position={[0, 0.01, 0.5]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[4.2, 3.0]}
        color="#1d4ed8"
        opacity={0.24}
      />
      <Glow
        position={[0, 0.012, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[2.4, 2.4]}
        color="#06b6d4"
        opacity={0.18}
      />
    </group>
  )
}

function ReceptionDiorama() {
  return (
    <group>
      {/* ── Lights ── */}
      <ambientLight intensity={0.55} color="#29386b" />
      <directionalLight position={[-4, 5.5, 6]} intensity={1.45} color="#93c5fd" />
      <pointLight position={[0, 2.4, 0.4]} intensity={8} distance={6} decay={2} color="#22d3ee" />
      <pointLight position={[-1.5, 2.2, -0.8]} intensity={5.5} distance={5.5} decay={2} color="#6366f1" />
      <pointLight position={[1.6, 1.8, 1.2]} intensity={4.5} distance={5} decay={2} color="#a855f7" />

      {/* ── Floor ── */}
      <RoundedBox
        args={[5.1, 0.22, 4.9]}
        radius={0.03}
        smoothness={3}
        position={[0, -0.11, 0]}
      >
        <meshStandardMaterial color="#090f20" roughness={0.4} metalness={0.55} />
      </RoundedBox>

      <FloorRing />

      {/* ── Back & left walls ── */}
      <RoundedBox
        args={[5.1, 3.0, 0.16]}
        radius={0.03}
        smoothness={3}
        position={[0, 1.5, -2.3]}
      >
        <meshStandardMaterial color="#0c132c" roughness={0.82} metalness={0.15} />
      </RoundedBox>

      <RoundedBox
        args={[0.16, 3.0, 4.9]}
        radius={0.03}
        smoothness={3}
        position={[-2.47, 1.5, 0]}
      >
        <meshStandardMaterial color="#0e1632" roughness={0.82} metalness={0.15} />
      </RoundedBox>

      {/* Edge trims */}
      <mesh position={[-2.38, 1.5, -2.22]}>
        <boxGeometry args={[0.07, 3.0, 0.07]} />
        <meshStandardMaterial
          color="#3b528c"
          emissive="#1c2b5e"
          emissiveIntensity={0.6}
          metalness={0.4}
          roughness={0.4}
        />
      </mesh>
      <mesh position={[-2.38, 1.5, 2.38]}>
        <boxGeometry args={[0.07, 3.0, 0.07]} />
        <meshStandardMaterial
          color="#3b528c"
          emissive="#1c2b5e"
          emissiveIntensity={0.6}
          metalness={0.4}
          roughness={0.4}
        />
      </mesh>
      <mesh position={[0, 2.96, -2.22]}>
        <boxGeometry args={[4.9, 0.055, 0.07]} />
        <meshStandardMaterial color="#334880" emissive="#18244f" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-2.38, 2.96, 0]}>
        <boxGeometry args={[0.07, 0.055, 4.9]} />
        <meshStandardMaterial color="#334880" emissive="#18244f" emissiveIntensity={0.5} />
      </mesh>

      {/* Baseboards */}
      <mesh position={[0, 0.13, -2.18]}>
        <boxGeometry args={[4.85, 0.22, 0.045]} />
        <meshStandardMaterial color="#1f2f5c" emissive="#0e1733" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[-2.35, 0.13, 0]}>
        <boxGeometry args={[0.045, 0.22, 4.85]} />
        <meshStandardMaterial color="#1f2f5c" emissive="#0e1733" emissiveIntensity={0.4} />
      </mesh>

      {/* ── Space Window & Reception Desk ── */}
      <SpaceWindow />
      <ReceptionDesk />
      <DeskMonitors />
      <ReceptionHologram />

      {/* ── Left wall branding panel ── */}
      <group position={[-2.36, 1.72, 0.45]} rotation={[0, Math.PI / 2, 0]}>
        <RoundedBox args={[1.25, 0.72, 0.04]} radius={0.02} smoothness={3}>
          <meshStandardMaterial
            color="#111c3a"
            emissive="#162859"
            emissiveIntensity={0.45}
            roughness={0.4}
            metalness={0.45}
          />
        </RoundedBox>
        <mesh position={[0, 0.16, 0.025]}>
          <planeGeometry args={[0.72, 0.055]} />
          <meshBasicMaterial color="#22d3ee" toneMapped={false} />
        </mesh>
        <mesh position={[-0.14, 0.02, 0.025]}>
          <planeGeometry args={[0.42, 0.026]} />
          <meshBasicMaterial color="#a78bfa" toneMapped={false} />
        </mesh>
        <mesh position={[0.04, -0.07, 0.025]}>
          <planeGeometry args={[0.58, 0.018]} />
          <meshBasicMaterial color="#67e8f9" transparent opacity={0.75} toneMapped={false} />
        </mesh>
        <Glow position={[0, 0.1, 0.03]} scale={[1.4, 1.1]} color="#22d3ee" opacity={0.25} />
      </group>

      {/* ── Waiting lounge (foreground/right) ── */}
      <LoungeChair position={[-1.35, 0, 1.25]} rotation={[0, 0.62, 0]} accent="#22d3ee" />
      <LoungeChair position={[1.32, 0, 1.25]} rotation={[0, -0.62, 0]} accent="#a78bfa" />

      {/* Low coffee table */}
      <group position={[0, 0, 1.38]}>
        <mesh position={[0, 0.34, 0]}>
          <cylinderGeometry args={[0.46, 0.46, 0.045, 32]} />
          <meshStandardMaterial color="#16213e" roughness={0.32} metalness={0.62} />
        </mesh>
        <mesh position={[0, 0.18, 0]}>
          <cylinderGeometry args={[0.14, 0.24, 0.32, 20]} />
          <meshStandardMaterial color="#0f1830" roughness={0.4} metalness={0.55} />
        </mesh>
        <mesh position={[0, 0.375, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.36, 0.42, 36]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.75} toneMapped={false} />
        </mesh>
      </group>

      {/* Plants */}
      <SpacePlant position={[-1.92, 0, -1.72]} />
      <SpacePlant position={[1.92, 0, -1.72]} />

      {/* Floating accent particles / drones */}
      <Glow position={[1.55, 2.2, 0.3]} scale={[1.1, 1.1]} color="#a855f7" opacity={0.32} />
      <Glow position={[-1.55, 2.1, -0.5]} scale={[1.2, 1.2]} color="#22d3ee" opacity={0.28} />
    </group>
  )
}

export default function ReceptionScene() {
  const [interacted, setInteracted] = useState(false)

  return (
    <div className="reception-scene" onPointerDown={() => setInteracted(true)}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [5.7, 4.0, 6.7], fov: 36, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ width: '100%', height: '100%', touchAction: 'pan-y' }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.18
        }}
      >
        <ReceptionDiorama />
        <OrbitControls
          makeDefault
          target={[0, 1.15, -0.25]}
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
        <div className="reception-hint">Drag to rotate 3D space</div>
      )}
    </div>
  )
}