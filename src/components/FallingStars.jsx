import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

const COUNT = 150

const vertexShader = `
  attribute float aSize;
  attribute float aAlpha;
  uniform float uPixelRatio;
  varying float vAlpha;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aSize * uPixelRatio * (14.0 / max(-mvPosition.z, 0.1));
    vAlpha = aAlpha;
  }
`

const fragmentShader = `
  varying float vAlpha;

  void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);
    if (dist > 0.5) discard;

    float halo = pow(smoothstep(0.5, 0.0, dist), 1.7);
    float core = smoothstep(0.14, 0.0, dist);
    float alpha = (halo * 0.7 + core * 0.9) * vAlpha;

    gl_FragColor = vec4(0.93, 0.95, 1.0, alpha);
  }
`

function StarField() {
  const materialRef = useRef(null)
  const geometryRef = useRef(null)
  const speedsRef = useRef(null)
  const phasesRef = useRef(null)

  const dpr = useThree((s) => s.viewport.dpr)
  const [geometry, setGeometry] = useState(null)

  // Generate random buffers AFTER render (client only) → satisfies purity rule
  useEffect(() => {
    const positions = new Float32Array(COUNT * 3)
    const sizes = new Float32Array(COUNT)
    const alphas = new Float32Array(COUNT)
    const speeds = new Float32Array(COUNT)
    const phases = new Float32Array(COUNT)

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 24
      positions[i3 + 1] = (Math.random() - 0.5) * 16
      positions[i3 + 2] = -2 + Math.random() * 5.5

      const isBokeh = Math.random() > 0.78
      sizes[i] = isBokeh ? 6 + Math.random() * 5 : 1.6 + Math.random() * 2.2
      alphas[i] = isBokeh
        ? 0.22 + Math.random() * 0.25
        : 0.55 + Math.random() * 0.45
      speeds[i] = 0.25 + Math.random() * 0.55
      phases[i] = Math.random() * Math.PI * 2
    }

    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    g.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
    g.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1))

    geometryRef.current = g
    speedsRef.current = speeds
    phasesRef.current = phases
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGeometry(g)

    return () => {
      geometryRef.current = null
      g.dispose()
    }
  }, [])

  const uniforms = useMemo(() => ({ uPixelRatio: { value: 1 } }), [])

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uPixelRatio.value = dpr
    }
  }, [dpr])

  // Mutate ONLY through refs → satisfies immutability rule
  useFrame((state, delta) => {
    const g = geometryRef.current
    const speeds = speedsRef.current
    const phases = phasesRef.current
    if (!g || !speeds || !phases) return

    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime
    const posAttr = g.attributes.position
    const arr = posAttr.array

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3

      arr[i3 + 1] -= speeds[i] * dt
      arr[i3] += Math.sin(t * 0.35 + phases[i]) * dt * 0.06

      if (arr[i3 + 1] < -7.5) {
        arr[i3 + 1] = 7.5 + Math.random() * 2
        arr[i3] = (Math.random() - 0.5) * 24
      }
    }

    posAttr.needsUpdate = true
  })

  if (!geometry) return null

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        depthTest={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

export default function FallingStars() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 45, near: 0.1, far: 60 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true }}
      style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
    >
      <StarField />
    </Canvas>
  )
}