import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, RoundedBox } from '@react-three/drei'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

function createGlowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')

  const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.2, 'rgba(255,255,255,0.75)')
  grad.addColorStop(0.5, 'rgba(255,255,255,0.25)')
  grad.addColorStop(0.8, 'rgba(255,255,255,0.06)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')

  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 256, 256)

  return new THREE.CanvasTexture(canvas)
}

const glowTexture =
  typeof document !== 'undefined' ? createGlowTexture() : null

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

function Curtain({ position, width = 0.5, height = 1.9, color = '#15343f' }) {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(width, height, 28, 10)
    const pos = g.attributes.position

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const normY = y / height + 0.5
      const amp = 0.055 * (0.65 + 0.35 * (1 - normY))
      const fold =
        Math.sin((x / width) * Math.PI * 7) * amp +
        Math.sin((x / width) * Math.PI * 13 + 1.2) * amp * 0.4
      pos.setZ(i, fold)
    }

    pos.needsUpdate = true
    g.computeVertexNormals()
    return g
  }, [width, height])

  return (
    <mesh position={position} rotation={[0, Math.PI / 2, 0]} geometry={geometry}>
      <meshStandardMaterial
        color={color}
        roughness={0.92}
        metalness={0.04}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

/* ── Window: aurora + mountains + moon ── */
function WindowUnit() {
  const frameMat = (
    <meshStandardMaterial
      color="#3a4a6a"
      emissive="#1a2a50"
      emissiveIntensity={0.45}
      roughness={0.5}
      metalness={0.35}
    />
  )

  return (
    <group>
      {/* Sky backing */}
      <mesh position={[-2.17, 1.66, -0.55]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.04, 1.1]} />
        <meshBasicMaterial color="#0a1a2e" toneMapped={false} />
      </mesh>

      {/* Aurora bands */}
      <mesh position={[-2.165, 2.0, -0.55]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.95, 0.5]} />
        <meshBasicMaterial
          map={glowTexture}
          color="#2dd4bf"
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[-2.165, 1.85, -0.72]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.6, 0.42]} />
        <meshBasicMaterial
          map={glowTexture}
          color="#a78bfa"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Moon */}
      <mesh position={[-2.16, 2.06, -0.25]} rotation={[0, Math.PI / 2, 0]}>
        <circleGeometry args={[0.05, 24]} />
        <meshBasicMaterial color="#fff4d6" toneMapped={false} />
      </mesh>
      <mesh
        position={[-2.158, 2.06, -0.25]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[0.28, 0.28, 1]}
      >
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={glowTexture}
          color="#fff4d6"
          transparent
          opacity={0.45}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Mountains silhouette */}
      <mesh position={[-2.15, 1.305, -0.82]} scale={[0.1, 1, 1]}>
        <coneGeometry args={[0.26, 0.38, 3]} />
        <meshBasicMaterial color="#06121c" />
      </mesh>
      <mesh position={[-2.15, 1.335, -0.55]} scale={[0.1, 1, 1]}>
        <coneGeometry args={[0.3, 0.44, 3]} />
        <meshBasicMaterial color="#040e16" />
      </mesh>
      <mesh position={[-2.15, 1.295, -0.28]} scale={[0.1, 1, 1]}>
        <coneGeometry args={[0.24, 0.36, 3]} />
        <meshBasicMaterial color="#06121c" />
      </mesh>

      {/* Frame bars */}
      <mesh position={[-2.13, 2.245, -0.55]}>
        <boxGeometry args={[0.09, 0.09, 1.16]} />
        {frameMat}
      </mesh>
      <mesh position={[-2.13, 1.065, -0.55]}>
        <boxGeometry args={[0.1, 0.1, 1.18]} />
        {frameMat}
      </mesh>
      <mesh position={[-2.13, 1.66, -1.1]}>
        <boxGeometry args={[0.09, 1.3, 0.09]} />
        {frameMat}
      </mesh>
      <mesh position={[-2.13, 1.66, 0.0]}>
        <boxGeometry args={[0.09, 1.3, 0.09]} />
        {frameMat}
      </mesh>
    </group>
  )
}

function Radiator() {
  const ribs = useMemo(
    () => Array.from({ length: 11 }, (_, i) => -0.55 + (i - 5) * 0.115),
    []
  )

  return (
    <group>
      <RoundedBox
        args={[0.13, 0.54, 1.36]}
        radius={0.02}
        smoothness={3}
        position={[-2.1, 0.56, -0.55]}
      >
        <meshStandardMaterial
          color="#3a4a62"
          roughness={0.5}
          metalness={0.3}
          emissive="#141f30"
          emissiveIntensity={0.3}
        />
      </RoundedBox>

      {ribs.map((z, i) => (
        <RoundedBox
          key={i}
          args={[0.055, 0.44, 0.06]}
          radius={0.015}
          smoothness={3}
          position={[-2.025, 0.56, z]}
        >
          <meshStandardMaterial
            color="#4a5a78"
            roughness={0.48}
            metalness={0.25}
            emissive="#1a2840"
            emissiveIntensity={0.3}
          />
        </RoundedBox>
      ))}

      <mesh position={[-2.04, 0.42, 0.14]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, 0.16, 10]} />
        <meshStandardMaterial
          color="#5a6a88"
          roughness={0.4}
          metalness={0.5}
        />
      </mesh>

      <mesh position={[-2.04, 0.4, 0.21]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial
          color="#6a7a98"
          roughness={0.35}
          metalness={0.4}
          emissive="#20304a"
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  )
}

/* ── Monitor with code lines ── */
const CODE_LINES = [
  { y: 0.125, x: -0.08, w: 0.32, c: '#22d3ee' },
  { y: 0.08, x: -0.13, w: 0.38, c: '#a5f3fc' },
  { y: 0.035, x: -0.04, w: 0.26, c: '#fbbf24' },
  { y: -0.01, x: -0.16, w: 0.4, c: '#a5f3fc' },
  { y: -0.055, x: -0.1, w: 0.28, c: '#f472b6' },
  { y: -0.1, x: -0.15, w: 0.36, c: '#a5f3fc' },
  { y: -0.145, x: -0.08, w: 0.2, c: '#22d3ee' },
]

function Monitor({ position, rotationY = 0 }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <RoundedBox
        args={[0.68, 0.44, 0.05]}
        radius={0.022}
        smoothness={4}
        position={[0, 0, -0.025]}
      >
        <meshStandardMaterial
          color="#0a0e18"
          roughness={0.35}
          metalness={0.5}
        />
      </RoundedBox>

      <mesh position={[0, 0, 0.004]}>
        <planeGeometry args={[0.6, 0.36]} />
        <meshBasicMaterial color="#0a1626" toneMapped={false} />
      </mesh>

      {CODE_LINES.map((l, i) => (
        <mesh key={i} position={[l.x, l.y, 0.008]}>
          <planeGeometry args={[l.w, 0.022]} />
          <meshBasicMaterial color={l.c} toneMapped={false} />
        </mesh>
      ))}

      <mesh position={[0, 0, 0.02]} scale={[1.55, 1.25, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={glowTexture}
          color="#4aa8ff"
          transparent
          opacity={0.38}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <mesh position={[0, -0.36, -0.06]}>
        <boxGeometry args={[0.07, 0.25, 0.05]} />
        <meshStandardMaterial
          color="#0c0e18"
          roughness={0.4}
          metalness={0.6}
        />
      </mesh>

      <RoundedBox
        args={[0.34, 0.035, 0.22]}
        radius={0.015}
        smoothness={4}
        position={[0, -0.49, -0.02]}
      >
        <meshStandardMaterial
          color="#0c0e18"
          roughness={0.4}
          metalness={0.6}
        />
      </RoundedBox>
    </group>
  )
}

/* ── Warm desk lamp ── */
function DeskLamp({ position = [-0.48, 1.185, -1.86] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.022, 0]}>
        <cylinderGeometry args={[0.1, 0.125, 0.04, 20]} />
        <meshStandardMaterial
          color="#2a3242"
          roughness={0.45}
          metalness={0.5}
        />
      </mesh>

      <mesh position={[0.02, 0.24, 0]} rotation={[0, 0, -0.3]}>
        <cylinderGeometry args={[0.016, 0.02, 0.45, 10]} />
        <meshStandardMaterial
          color="#4a5568"
          roughness={0.32}
          metalness={0.6}
        />
      </mesh>

      <mesh position={[0.09, 0.45, 0]}>
        <sphereGeometry args={[0.034, 12, 12]} />
        <meshStandardMaterial
          color="#4a5568"
          roughness={0.35}
          metalness={0.55}
        />
      </mesh>

      <mesh
        position={[0.25, 0.46, 0.01]}
        rotation={[0, 0, Math.PI / 2 - 0.34]}
      >
        <cylinderGeometry args={[0.014, 0.016, 0.34, 10]} />
        <meshStandardMaterial
          color="#4a5568"
          roughness={0.32}
          metalness={0.6}
        />
      </mesh>

      <group position={[0.4, 0.42, 0.02]} rotation={[0, 0.1, -0.72]}>
        <mesh>
          <coneGeometry args={[0.115, 0.2, 24, 1, true]} />
          <meshStandardMaterial
            color="#ffb347"
            roughness={0.42}
            metalness={0.25}
            side={THREE.DoubleSide}
            emissive="#ff8c42"
            emissiveIntensity={0.6}
          />
        </mesh>

        <mesh position={[0, -0.06, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color="#fff0d0" toneMapped={false} />
        </mesh>

        <pointLight
          position={[0, -0.12, 0.08]}
          color="#ffb347"
          intensity={5}
          distance={2.8}
          decay={2}
        />

        <Glow
          position={[0, -0.1, 0.06]}
          scale={[0.85, 0.85]}
          color="#ffb347"
          opacity={0.5}
        />
      </group>
    </group>
  )
}

/* ── Ergonomic chair with cyan accents ── */
function OfficeChair({
  position = [0.55, 0, -0.55],
  rotation = [0, 0.12, 0],
}) {
  const legs = useMemo(
    () => [0, 1, 2, 3, 4].map((i) => (i * Math.PI * 2) / 5),
    []
  )

  return (
    <group position={position} rotation={rotation}>
      {legs.map((angle, i) => (
        <group key={i} rotation={[0, angle, 0]}>
          <mesh position={[0.19, 0.09, 0]} rotation={[0, 0, -0.06]}>
            <boxGeometry args={[0.38, 0.045, 0.055]} />
            <meshStandardMaterial
              color="#0b0f18"
              roughness={0.4}
              metalness={0.65}
            />
          </mesh>
          <mesh position={[0.38, 0.055, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.045, 0.045, 0.045, 12]} />
            <meshStandardMaterial
              color="#07070d"
              roughness={0.7}
              metalness={0.2}
            />
          </mesh>
        </group>
      ))}

      <mesh position={[0, 0.34, 0]}>
        <cylinderGeometry args={[0.04, 0.05, 0.44, 16]} />
        <meshStandardMaterial
          color="#1a2332"
          roughness={0.35}
          metalness={0.75}
        />
      </mesh>

      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.07, 0.085, 0.1, 16]} />
        <meshStandardMaterial
          color="#11111f"
          roughness={0.45}
          metalness={0.6}
        />
      </mesh>

      <RoundedBox
        args={[0.34, 0.07, 0.32]}
        radius={0.02}
        smoothness={4}
        position={[0, 0.54, -0.04]}
      >
        <meshStandardMaterial
          color="#0e0e1a"
          roughness={0.45}
          metalness={0.5}
        />
      </RoundedBox>

      <RoundedBox
        args={[0.48, 0.09, 0.46]}
        radius={0.045}
        smoothness={5}
        position={[0, 0.6, -0.06]}
      >
        <meshStandardMaterial
          color="#1a2332"
          roughness={0.6}
          metalness={0.12}
          emissive="#0a1420"
          emissiveIntensity={0.25}
        />
      </RoundedBox>

      <mesh position={[0, 0.75, 0.15]} rotation={[0.16, 0, 0]}>
        <boxGeometry args={[0.09, 0.34, 0.05]} />
        <meshStandardMaterial
          color="#11151f"
          roughness={0.4}
          metalness={0.6}
        />
      </mesh>

      <group position={[0, 1.02, 0.2]} rotation={[0.13, 0, 0]}>
        <RoundedBox
          args={[0.46, 0.7, 0.08]}
          radius={0.045}
          smoothness={5}
        >
          <meshStandardMaterial
            color="#1a2332"
            roughness={0.55}
            metalness={0.15}
            emissive="#0a1420"
            emissiveIntensity={0.2}
          />
        </RoundedBox>

        <mesh position={[0, 0, -0.045]}>
          <planeGeometry args={[0.36, 0.58]} />
          <meshStandardMaterial
            color="#0c121c"
            roughness={0.7}
            metalness={0.1}
          />
        </mesh>

        <mesh position={[0, 0.12, 0.045]}>
          <planeGeometry args={[0.3, 0.03]} />
          <meshBasicMaterial color="#22d3ee" toneMapped={false} />
        </mesh>

        <RoundedBox
          args={[0.3, 0.16, 0.08]}
          radius={0.035}
          smoothness={4}
          position={[0, 0.44, 0.01]}
        >
          <meshStandardMaterial
            color="#1a2332"
            roughness={0.55}
            metalness={0.15}
            emissive="#0a1420"
            emissiveIntensity={0.2}
          />
        </RoundedBox>
      </group>

      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.29, 0, 0]}>
          <mesh position={[0, 0.62, 0.02]} rotation={[0, 0, side * 0.08]}>
            <boxGeometry args={[0.055, 0.26, 0.07]} />
            <meshStandardMaterial
              color="#0e0e1b"
              roughness={0.4}
              metalness={0.55}
            />
          </mesh>

          <RoundedBox
            args={[0.075, 0.05, 0.32]}
            radius={0.025}
            smoothness={4}
            position={[side * 0.015, 0.76, -0.02]}
          >
            <meshStandardMaterial
              color="#16202e"
              roughness={0.45}
              metalness={0.35}
            />
          </RoundedBox>

          <mesh
            position={[side * 0.015, 0.788, -0.02]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[0.05, 0.26]} />
            <meshBasicMaterial
              color="#22d3ee"
              transparent
              opacity={0.65}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/* ── Potted plant ── */
function Plant({ position = [-1.7, 0, 1.25] }) {
  const leaves = useMemo(() => {
    const arr = []
    for (let i = 0; i < 8; i++) {
      arr.push({
        angle: (i * Math.PI * 2) / 8,
        tilt: 0.35 + (i % 3) * 0.12,
        len: 0.38 + (i % 2) * 0.1,
        color: i % 2 === 0 ? '#2d6a4f' : '#3a8f5f',
      })
    }
    return arr
  }, [])

  return (
    <group position={position}>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.2, 0.15, 0.4, 20]} />
        <meshStandardMaterial
          color="#3a3a48"
          roughness={0.7}
          metalness={0.15}
        />
      </mesh>

      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.205, 0.205, 0.04, 20]} />
        <meshStandardMaterial
          color="#45455a"
          roughness={0.6}
          metalness={0.2}
        />
      </mesh>

      <mesh position={[0, 0.41, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.17, 20]} />
        <meshStandardMaterial color="#1a1210" roughness={0.95} />
      </mesh>

      {leaves.map((l, i) => (
        <group key={i} position={[0, 0.4, 0]} rotation={[0, l.angle, 0]}>
          <mesh
            position={[0.08, l.len * 0.55, 0]}
            rotation={[0, 0, -l.tilt]}
          >
            <coneGeometry args={[0.075, l.len, 4]} />
            <meshStandardMaterial
              color={l.color}
              roughness={0.8}
              metalness={0.05}
            />
          </mesh>
        </group>
      ))}

      <mesh position={[0.02, 0.75, 0.02]} rotation={[0.1, 0, 0.1]}>
        <coneGeometry args={[0.07, 0.5, 4]} />
        <meshStandardMaterial
          color="#3a8f5f"
          roughness={0.8}
          metalness={0.05}
        />
      </mesh>
    </group>
  )
}

/* ── Bookshelf ── */
function Bookshelf({ position = [-1.45, 1.5, -2.17] }) {
  const books = [
    { x: -0.42, h: 0.26, c: '#e63946', tilt: 0.04 },
    { x: -0.3, h: 0.3, c: '#457b9d', tilt: 0 },
    { x: -0.17, h: 0.24, c: '#f4a261', tilt: 0 },
    { x: -0.04, h: 0.32, c: '#2a9d8f', tilt: 0 },
    { x: 0.12, h: 0.27, c: '#e9c46a', tilt: 0 },
    { x: 0.25, h: 0.29, c: '#a78bfa', tilt: 0 },
    { x: 0.38, h: 0.25, c: '#f472b6', tilt: -0.06 },
  ]

  return (
    <group position={position}>
      <RoundedBox
        args={[1.1, 0.045, 0.22]}
        radius={0.015}
        smoothness={3}
        position={[0, 0, 0]}
      >
        <meshStandardMaterial
          color="#2a2035"
          roughness={0.6}
          metalness={0.25}
        />
      </RoundedBox>

      {books.map((b, i) => (
        <mesh
          key={i}
          position={[b.x, 0.02 + b.h / 2, 0.02]}
          rotation={[0, 0, b.tilt]}
        >
          <boxGeometry args={[0.055, b.h, 0.16]} />
          <meshStandardMaterial
            color={b.c}
            roughness={0.75}
            metalness={0.05}
          />
        </mesh>
      ))}
    </group>
  )
}

/* ── Whiteboard ── */
function Whiteboard({ position = [-1.45, 2.15, -2.17] }) {
  return (
    <group position={position}>
      <RoundedBox args={[1.18, 0.7, 0.035]} radius={0.01} smoothness={3}>
        <meshStandardMaterial
          color="#4a5568"
          roughness={0.5}
          metalness={0.4}
        />
      </RoundedBox>

      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[1.08, 0.6]} />
        <meshStandardMaterial
          color="#e8eef5"
          roughness={0.85}
          metalness={0.02}
        />
      </mesh>

      <mesh position={[-0.38, 0.16, 0.023]}>
        <planeGeometry args={[0.11, 0.11]} />
        <meshStandardMaterial color="#ffe066" roughness={0.8} />
      </mesh>
      <mesh position={[-0.24, -0.1, 0.023]}>
        <planeGeometry args={[0.11, 0.11]} />
        <meshStandardMaterial color="#ff8787" roughness={0.8} />
      </mesh>
      <mesh position={[0.36, 0.14, 0.023]}>
        <planeGeometry args={[0.11, 0.11]} />
        <meshStandardMaterial color="#74c0fc" roughness={0.8} />
      </mesh>

      <mesh position={[0.05, 0.08, 0.023]}>
        <planeGeometry args={[0.16, 0.1]} />
        <meshBasicMaterial color="#0e7490" transparent opacity={0.75} />
      </mesh>
      <mesh position={[0.3, -0.12, 0.023]}>
        <planeGeometry args={[0.14, 0.09]} />
        <meshBasicMaterial color="#0e7490" transparent opacity={0.55} />
      </mesh>

      <mesh position={[0.17, 0.02, 0.023]} rotation={[0, 0, -0.6]}>
        <planeGeometry args={[0.16, 0.012]} />
        <meshBasicMaterial color="#334155" />
      </mesh>
      <mesh position={[-0.05, -0.14, 0.023]}>
        <planeGeometry args={[0.3, 0.012]} />
        <meshBasicMaterial color="#334155" transparent opacity={0.5} />
      </mesh>
    </group>
  )
}

/* ── Server rack with LED grid ── */
function ServerRack({ position = [1.7, 0, 1.5] }) {
  const leds = useMemo(() => {
    const arr = []
    const colors = ['#22c55e', '#22d3ee', '#f59e0b', '#22c55e', '#ef4444', '#22d3ee']
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 3; c++) {
        arr.push({
          x: -0.16 + c * 0.16,
          y: 0.14 + r * 0.11,
          color: colors[(r * 3 + c) % colors.length],
        })
      }
    }
    return arr
  }, [])

  return (
    <group position={position}>
      <RoundedBox
        args={[0.55, 0.85, 0.45]}
        radius={0.03}
        smoothness={3}
        position={[0, 0.425, 0]}
      >
        <meshStandardMaterial
          color="#0e1420"
          roughness={0.5}
          metalness={0.45}
        />
      </RoundedBox>

      <mesh position={[0, 0.425, 0.227]}>
        <planeGeometry args={[0.46, 0.72]} />
        <meshStandardMaterial
          color="#0a1018"
          roughness={0.6}
          metalness={0.3}
        />
      </mesh>

      {[0.16, 0.28, 0.4, 0.52, 0.64, 0.76].map((y) => (
        <mesh key={y} position={[0, y, 0.229]}>
          <planeGeometry args={[0.44, 0.01]} />
          <meshBasicMaterial color="#1e2a3a" />
        </mesh>
      ))}

      {leds.map((l, i) => (
        <mesh key={i} position={[l.x, l.y, 0.23]}>
          <planeGeometry args={[0.035, 0.02]} />
          <meshBasicMaterial color={l.color} toneMapped={false} />
        </mesh>
      ))}

      <Glow
        position={[0, 0.9, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[0.7, 0.5]}
        color="#22d3ee"
        opacity={0.35}
      />

      <pointLight
        position={[0, 0.6, 0.4]}
        intensity={2.2}
        distance={2.5}
        decay={2}
        color="#22d3ee"
      />
    </group>
  )
}

/* ── Coffee mug ── */
function CoffeeMug({ position = [1.02, 1.185, -1.45] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.055, 0]}>
        <cylinderGeometry args={[0.045, 0.038, 0.11, 16]} />
        <meshStandardMaterial
          color="#e8eaf2"
          roughness={0.35}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[0, 0.112, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.04, 16]} />
        <meshStandardMaterial color="#3a2418" roughness={0.6} />
      </mesh>
      <mesh position={[0.055, 0.06, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.035, 0.008, 8, 16]} />
        <meshStandardMaterial
          color="#e8eaf2"
          roughness={0.35}
          metalness={0.1}
        />
      </mesh>
    </group>
  )
}

/* ── Floating holographic code panel ── */
const HOLO_LINES = [
  { y: 0.14, x: -0.08, w: 0.34, c: '#22d3ee' },
  { y: 0.08, x: -0.14, w: 0.42, c: '#a5f3fc' },
  { y: 0.02, x: -0.2, w: 0.26, c: '#fbbf24' },
  { y: -0.04, x: -0.11, w: 0.38, c: '#a5f3fc' },
  { y: -0.1, x: -0.16, w: 0.3, c: '#f472b6' },
  { y: -0.16, x: -0.05, w: 0.22, c: '#22d3ee' },
]

function HoloCode() {
  const ref = useRef()

  useFrame((state) => {
    const g = ref.current
    if (!g) return
    const t = state.clock.elapsedTime
    g.rotation.y = Math.sin(t * 0.55) * 0.35
    g.position.y = 2.32 + Math.sin(t * 1.1) * 0.045
  })

  return (
    <group ref={ref} position={[0.55, 2.32, -1.5]}>
      <mesh>
        <planeGeometry args={[0.78, 0.48]} />
        <meshBasicMaterial
          map={glowTexture}
          color="#00e5ff"
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {HOLO_LINES.map((l, i) => (
        <mesh key={i} position={[l.x, l.y, 0.002]}>
          <planeGeometry args={[l.w, 0.026]} />
          <meshBasicMaterial
            color={l.c}
            transparent
            opacity={0.85}
            toneMapped={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      <pointLight
        position={[0, 0.1, 0.3]}
        intensity={1.2}
        distance={2}
        decay={2}
        color="#00e5ff"
      />
    </group>
  )
}

/* ── Full room diorama ── */
function RoomDiorama() {
  return (
    <group>
      {/* Lights */}
      <ambientLight intensity={0.45} color="#2a3a5a" />
      <directionalLight position={[-3, 4.5, 5]} intensity={1.1} color="#8bb8e8" />
      <pointLight
        position={[-1.8, 1.9, -0.5]}
        intensity={6}
        distance={5}
        decay={2}
        color="#3a9fc0"
      />
      <pointLight
        position={[0.55, 1.9, -1.5]}
        intensity={7}
        distance={4.5}
        decay={2}
        color="#4aa8ff"
      />
      <pointLight
        position={[0.55, 0.5, -1.4]}
        intensity={4}
        distance={3.5}
        decay={2}
        color="#00d4ff"
      />
      <pointLight
        position={[-0.6, 1.2, 0.4]}
        intensity={1.8}
        distance={4}
        decay={2}
        color="#7c9cff"
      />

      {/* Floor */}
      <RoundedBox
        args={[4.6, 0.22, 4.6]}
        radius={0.03}
        smoothness={3}
        position={[0, -0.11, 0]}
      >
        <meshStandardMaterial
          color="#0c1622"
          roughness={0.5}
          metalness={0.3}
        />
      </RoundedBox>

      <Glow
        position={[0.55, 0.012, -1.35]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[3.0, 1.8]}
        color="#00d4ff"
        opacity={0.18}
      />
      <Glow
        position={[-1.7, 0.012, 1.2]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[1.2, 1.2]}
        color="#22c55e"
        opacity={0.1}
      />

      {/* Walls */}
      <RoundedBox
        args={[0.16, 2.8, 4.6]}
        radius={0.03}
        smoothness={3}
        position={[-2.28, 1.4, 0]}
      >
        <meshStandardMaterial
          color="#101a3a"
          roughness={0.85}
          metalness={0.1}
        />
      </RoundedBox>

      <RoundedBox
        args={[4.6, 2.8, 0.16]}
        radius={0.03}
        smoothness={3}
        position={[0, 1.4, -2.28]}
      >
        <meshStandardMaterial
          color="#0c1430"
          roughness={0.85}
          metalness={0.1}
        />
      </RoundedBox>

      {/* Edge trims */}
      <mesh position={[-2.2, 1.4, -2.2]}>
        <boxGeometry args={[0.07, 2.8, 0.07]} />
        <meshStandardMaterial
          color="#3a4a7a"
          emissive="#1a2450"
          emissiveIntensity={0.5}
          roughness={0.4}
          metalness={0.35}
        />
      </mesh>
      <mesh position={[-2.2, 1.4, 2.2]}>
        <boxGeometry args={[0.08, 2.8, 0.07]} />
        <meshStandardMaterial
          color="#3a4a7a"
          emissive="#1a2450"
          emissiveIntensity={0.5}
          roughness={0.4}
          metalness={0.35}
        />
      </mesh>
      <mesh position={[0, 2.72, -2.2]}>
        <boxGeometry args={[4.44, 0.05, 0.07]} />
        <meshStandardMaterial
          color="#2f3d6a"
          emissive="#161f42"
          emissiveIntensity={0.4}
          roughness={0.45}
          metalness={0.3}
        />
      </mesh>
      <mesh position={[-2.2, 2.72, 0]}>
        <boxGeometry args={[0.07, 0.05, 4.44]} />
        <meshStandardMaterial
          color="#2f3d6a"
          emissive="#161f42"
          emissiveIntensity={0.4}
          roughness={0.45}
          metalness={0.3}
        />
      </mesh>

      {/* Baseboards */}
      <mesh position={[-2.12, 0.13, 0]}>
        <boxGeometry args={[0.045, 0.22, 4.4]} />
        <meshStandardMaterial
          color="#23305a"
          emissive="#101838"
          emissiveIntensity={0.35}
          roughness={0.5}
          metalness={0.2}
        />
      </mesh>
      <mesh position={[0, 0.13, -2.12]}>
        <boxGeometry args={[4.4, 0.22, 0.045]} />
        <meshStandardMaterial
          color="#1e2a50"
          emissive="#0e1630"
          emissiveIntensity={0.3}
          roughness={0.5}
          metalness={0.2}
        />
      </mesh>

      {/* Back wall LED strip + glow */}
      <mesh position={[0, 2.64, -2.19]}>
        <boxGeometry args={[4.2, 0.025, 0.025]} />
        <meshBasicMaterial color="#00e5ff" toneMapped={false} />
      </mesh>
      <Glow
        position={[0, 2.4, -2.15]}
        scale={[4.6, 0.6]}
        color="#00d4ff"
        opacity={0.16}
      />

      {/* Window + radiator + curtains */}
      <WindowUnit />
      <Radiator />

      <Curtain
        position={[-2.08, 1.58, -1.36]}
        width={0.56}
        height={2.06}
        color="#15343f"
      />
      <Curtain
        position={[-2.08, 1.58, 0.25]}
        width={0.58}
        height={2.06}
        color="#102a35"
      />

      <mesh position={[-2.02, 2.57, -0.55]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 2.45, 12]} />
        <meshStandardMaterial
          color="#1a2238"
          roughness={0.4}
          metalness={0.65}
        />
      </mesh>
      <mesh position={[-2.02, 2.57, -1.78]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial
          color="#2a3a5a"
          roughness={0.4}
          metalness={0.5}
        />
      </mesh>
      <mesh position={[-2.02, 2.57, 0.68]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial
          color="#2a3a5a"
          roughness={0.4}
          metalness={0.5}
        />
      </mesh>

      {/* Whiteboard + bookshelf */}
      <Whiteboard position={[-1.45, 2.15, -2.17]} />
      <Bookshelf position={[-1.45, 1.5, -2.17]} />

      {/* Desk */}
      <RoundedBox
        args={[2.6, 0.07, 0.9]}
        radius={0.02}
        smoothness={4}
        position={[0.55, 1.15, -1.72]}
      >
        <meshStandardMaterial
          color="#3a2a20"
          roughness={0.55}
          metalness={0.2}
        />
      </RoundedBox>

      {/* Desk front cyan edge */}
      <mesh position={[0.55, 1.115, -1.275]}>
        <boxGeometry args={[2.55, 0.015, 0.015]} />
        <meshBasicMaterial color="#00d4ff" toneMapped={false} />
      </mesh>

      <RoundedBox
        args={[0.08, 1.1, 0.76]}
        radius={0.02}
        smoothness={3}
        position={[-0.68, 0.55, -1.72]}
      >
        <meshStandardMaterial
          color="#2a1e16"
          roughness={0.55}
          metalness={0.25}
        />
      </RoundedBox>

      <RoundedBox
        args={[0.5, 0.96, 0.8]}
        radius={0.025}
        smoothness={4}
        position={[1.62, 0.58, -1.72]}
      >
        <meshStandardMaterial
          color="#2c2018"
          roughness={0.55}
          metalness={0.22}
        />
      </RoundedBox>

      {[0.3, 0.6, 0.9].map((y) => (
        <group key={y}>
          <RoundedBox
            args={[0.44, 0.24, 0.03]}
            radius={0.012}
            smoothness={3}
            position={[1.62, y, -1.31]}
          >
            <meshStandardMaterial
              color="#3a2c20"
              roughness={0.5}
              metalness={0.25}
            />
          </RoundedBox>
          <mesh position={[1.62, y + 0.02, -1.285]}>
            <boxGeometry args={[0.16, 0.025, 0.025]} />
            <meshStandardMaterial
              color="#8a94b0"
              emissive="#2a3450"
              emissiveIntensity={0.5}
              roughness={0.35}
              metalness={0.5}
            />
          </mesh>
        </group>
      ))}

      {/* Under-desk LED strip */}
      <mesh position={[0.55, 1.1, -2.14]}>
        <boxGeometry args={[2.4, 0.02, 0.02]} />
        <meshBasicMaterial color="#00d4ff" toneMapped={false} />
      </mesh>

      {/* PC tower */}
      <RoundedBox
        args={[0.24, 0.56, 0.46]}
        radius={0.025}
        smoothness={3}
        position={[-0.3, 0.4, -1.85]}
      >
        <meshStandardMaterial
          color="#0e1420"
          roughness={0.45}
          metalness={0.5}
        />
      </RoundedBox>
      <mesh position={[-0.3, 0.43, -1.61]}>
        <boxGeometry args={[0.03, 0.4, 0.01]} />
        <meshBasicMaterial color="#22d3ee" toneMapped={false} />
      </mesh>

      {/* Triple monitors */}
      <Monitor position={[-0.17, 1.69, -1.98]} rotationY={0.1} />
      <Monitor position={[0.55, 1.69, -1.98]} rotationY={0} />
      <Monitor position={[1.27, 1.69, -1.98]} rotationY={-0.1} />

      {/* Keyboard + mouse */}
      <RoundedBox
        args={[0.54, 0.03, 0.16]}
        radius={0.012}
        smoothness={3}
        position={[0.55, 1.2, -1.52]}
      >
        <meshStandardMaterial
          color="#0e1420"
          roughness={0.45}
          metalness={0.45}
        />
      </RoundedBox>
      <mesh position={[0.55, 1.218, -1.52]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.46, 0.1]} />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.25}
          toneMapped={false}
        />
      </mesh>

      <RoundedBox
        args={[0.065, 0.026, 0.1]}
        radius={0.02}
        smoothness={4}
        position={[0.92, 1.198, -1.5]}
      >
        <meshStandardMaterial
          color="#0e1420"
          roughness={0.4}
          metalness={0.45}
        />
      </RoundedBox>
      <mesh position={[0.92, 1.214, -1.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.016, 12]} />
        <meshBasicMaterial color="#7cecff" toneMapped={false} />
      </mesh>

      {/* Lamp, mug, chair */}
      <DeskLamp position={[-0.48, 1.185, -1.86]} />
      <CoffeeMug position={[1.02, 1.185, -1.45]} />
      <OfficeChair position={[0.55, 0, -0.55]} rotation={[0, 0.12, 0]} />

      {/* Server rack, plant */}
      <ServerRack position={[1.7, 0, 1.5]} />
      <Plant position={[-1.7, 0, 1.25]} />

      {/* Hologram */}
      <HoloCode />

      {/* Atmosphere */}
      <Glow
        position={[0.55, 1.75, -1.75]}
        scale={[3.2, 1.9]}
        color="#4aa8ff"
        opacity={0.14}
      />
      <Glow
        position={[-1.95, 1.6, -0.55]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[1.8, 2.0]}
        color="#3a9fc0"
        opacity={0.2}
      />
    </group>
  )
}

export default function RoomScene() {
  const [interacted, setInteracted] = useState(false)

  return (
    <div className="room-scene" onPointerDown={() => setInteracted(true)}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [5.4, 3.8, 6.4], fov: 37, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ width: '100%', height: '100%', touchAction: 'pan-y' }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.15
        }}
      >
        <RoomDiorama />
        <OrbitControls
          makeDefault
          target={[-0.25, 0.9, -0.4]}
          enablePan={false}
          enableZoom={false}
          enableRotate
          enableDamping
          dampingFactor={0.07}
          rotateSpeed={0.85}
          minPolarAngle={0.85}
          maxPolarAngle={Math.PI / 2 - 0.03}
        />
      </Canvas>

      {!interacted && <div className="room-hint">Drag to rotate</div>}
    </div>
  )
}