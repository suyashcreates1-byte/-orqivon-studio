import { useRef, useMemo, useState, useEffect, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/* ═══════════════════════════════════════════════════════════════════════════
   ORQIVON — "The Recursive Gateway"
   Seven concentric precision arches receding into depth.
   Champagne gold · MeshPhysical · cinematic three-point lighting.
   No planets, no orbs, no rings. A genuine visual identity.
═══════════════════════════════════════════════════════════════════════════ */

/* ── Custom semi-circle path ─────────────────────────────────────────────── */
class SemiCircleCurve extends THREE.Curve {
  constructor(radius) {
    super()
    this.radius = radius
  }
  getPoint(t, target = new THREE.Vector3()) {
    // t ∈ [0,1] → angle ∈ [0, π]  (left foot → crown → right foot)
    const a = Math.PI * t
    return target.set(
      -Math.cos(a) * this.radius,
      Math.sin(a) * this.radius,
      0
    )
  }
}

/* ── Arch definitions ────────────────────────────────────────────────────── */
// Seven arches arranged front-to-back, each slightly smaller and offset.
// rotY / rotX are the resting angular offset; speed is the per-arch drift rate.
const ARCHES = [
  { radius: 2.80, z: 0.00, rotY: 0.000, rotX: 0.000, tubeR: 0.068, op: 1.00, speed: 0.013, rough: 0.10 },
  { radius: 2.52, z: -0.72, rotY: 0.085, rotX: 0.048, tubeR: 0.060, op: 0.92, speed: -0.010, rough: 0.12 },
  { radius: 2.26, z: -1.38, rotY: -0.072, rotX: -0.038, tubeR: 0.054, op: 0.83, speed: 0.016, rough: 0.13 },
  { radius: 2.02, z: -1.98, rotY: 0.140, rotX: 0.065, tubeR: 0.048, op: 0.72, speed: -0.011, rough: 0.14 },
  { radius: 1.80, z: -2.52, rotY: -0.105, rotX: -0.030, tubeR: 0.042, op: 0.60, speed: 0.019, rough: 0.15 },
  { radius: 1.60, z: -3.00, rotY: 0.200, rotX: 0.090, tubeR: 0.036, op: 0.46, speed: -0.015, rough: 0.16 },
  { radius: 1.42, z: -3.44, rotY: -0.155, rotX: -0.055, tubeR: 0.030, op: 0.30, speed: 0.022, rough: 0.18 },
]

/* ── Single arch ─────────────────────────────────────────────────────────── */
function Arch({ cfg, index, reducedMotion }) {
  const ref = useRef()

  const geo = useMemo(() =>
    new THREE.TubeGeometry(
      new SemiCircleCurve(cfg.radius),
      96,    // path segments — smooth curve with lower vertex cost
      cfg.tubeR,
      12,    // radial segments — round tube cross-section
      false
    )
    , [cfg.radius, cfg.tubeR])

  const mat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#C4A052'),
    metalness: 1.0,
    roughness: cfg.rough,
    envMapIntensity: 1.0,
    transparent: true,
    opacity: cfg.op,
  }), [cfg.rough, cfg.op])

  useFrame(({ clock }) => {
    if (!ref.current || reducedMotion) return
    const t = clock.getElapsedTime()
    // Each arch rotates on its own axis at its own speed
    ref.current.rotation.y = cfg.rotY + t * cfg.speed
    // Subtle breathing oscillation on X (different phase per arch)
    ref.current.rotation.x = cfg.rotX + Math.sin(t * 0.28 + index * 1.1) * 0.014
  })

  return (
    <mesh
      ref={ref}
      position={[0, 0, cfg.z]}
      rotation={[cfg.rotX, cfg.rotY, 0]}
      geometry={geo}
      material={mat}
    />
  )
}

/* ── Amber splines connecting arch crowns and base corners ───────────────── */
function Connectors() {
  const geos = useMemo(() => {
    const crowns = []
    const lefts = []
    const rights = []

    ARCHES.forEach(cfg => {
      // Crown: top of arch (approximated with rotation offsets)
      crowns.push(new THREE.Vector3(
        cfg.rotY * cfg.radius * 0.4,
        cfg.radius + cfg.rotX * cfg.radius * 0.3,
        cfg.z
      ))
      // Left foot
      lefts.push(new THREE.Vector3(
        -cfg.radius * (1 - Math.abs(cfg.rotY) * 0.1),
        cfg.rotX * cfg.radius * 0.15,
        cfg.z
      ))
      // Right foot
      rights.push(new THREE.Vector3(
        cfg.radius * (1 - Math.abs(cfg.rotY) * 0.1),
        cfg.rotX * cfg.radius * 0.15,
        cfg.z
      ))
    })

    const toGeo = pts =>
      new THREE.BufferGeometry().setFromPoints(
        new THREE.CatmullRomCurve3(pts).getPoints(100)
      )

    return [toGeo(crowns), toGeo(lefts), toGeo(rights)]
  }, [])

  // Opacities: crown brightest, feet subtler
  const opacities = [0.32, 0.22, 0.22]

  return (
    <group>
      {geos.map((geo, i) => (
        <line key={i} geometry={geo}>
          <lineBasicMaterial
            color="#E8A040"
            transparent
            opacity={opacities[i]}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </line>
      ))}
    </group>
  )
}

/* ── Master group: all arches + connectors, slow oscillating drift ───────── */
function GatewayStack({ mobile = false, reducedMotion = false }) {
  const ref = useRef()

  useFrame(({ clock }) => {
    if (!ref.current || reducedMotion) return
    const t = clock.getElapsedTime()
    // Slow global sway — the entire stack breathes
    ref.current.rotation.y = Math.sin(t * 0.065) * 0.09
    ref.current.rotation.z = Math.cos(t * 0.045) * 0.012
  })

  // On mobile, centre and scale down slightly so it complements the hero copy cleanly
  const pos = mobile ? [0.15, -0.35, -0.6] : [1.6, -0.3, 0]
  const scale = mobile ? 0.72 : 1

  return (
    <group ref={ref} position={pos} scale={scale}>
      {ARCHES.map((cfg, i) => (
        <Arch key={i} cfg={cfg} index={i} reducedMotion={reducedMotion} />
      ))}
      <Connectors />
    </group>
  )
}

/* ── Floating gold-leaf micro-shards ─────────────────────────────────────── */
// Thin rectangular flakes that drift slowly through the scene —
// not particles, genuine instanced geometry with physical gold material.
function GoldLeafShards({ mobile = false, reducedMotion = false }) {
  const meshRef = useRef()
  const count = mobile ? 18 : 50
  const dummy = useMemo(() => new THREE.Object3D(), [])

  // Randomised initial transforms and drift speeds
  const data = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const rots = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      // Cluster loosely around the arch assembly
      pos[i * 3] = (Math.random() - 0.5) * 10 + (mobile ? 0 : 1.6)
      pos[i * 3 + 1] = (Math.random() - 0.3) * 7.5
      pos[i * 3 + 2] = (Math.random() - 0.5) * 7.0
      rots[i * 3] = Math.random() * Math.PI * 2
      rots[i * 3 + 1] = Math.random() * Math.PI * 2
      rots[i * 3 + 2] = Math.random() * Math.PI * 2
      speeds[i] = 0.008 + Math.random() * 0.016
    }
    return { pos, rots, speeds }
  }, [count, mobile])

  // Thin rectangular shard (like a tiny gold strip)
  const geo = useMemo(() => new THREE.PlaneGeometry(0.14, 0.038), [])
  const mat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#D6B77A',
    metalness: 1.0,
    roughness: 0.08,
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide,
    depthWrite: false,
  }), [])

  useEffect(() => {
    if (!meshRef.current) return
    for (let i = 0; i < count; i++) {
      dummy.position.set(data.pos[i * 3], data.pos[i * 3 + 1], data.pos[i * 3 + 2])
      dummy.rotation.set(data.rots[i * 3], data.rots[i * 3 + 1], data.rots[i * 3 + 2])
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  }, [count, data, dummy])

  useFrame(({ clock }) => {
    if (!meshRef.current || reducedMotion) return
    const t = clock.getElapsedTime()

    for (let i = 0; i < count; i++) {
      const s = data.speeds[i]
      const d = t * s * 1.5 + i * 0.7

      dummy.position.set(
        data.pos[i * 3] + Math.sin(d + i) * 0.35,
        data.pos[i * 3 + 1] + Math.cos(d * 0.65 + i) * 0.25,
        data.pos[i * 3 + 2] + Math.sin(d * 0.40 + i) * 0.20
      )
      dummy.rotation.set(
        data.rots[i * 3] + t * s * 1.3 * (i % 3 - 1),
        data.rots[i * 3 + 1] + t * s * (i % 2 === 0 ? 1 : -1),
        data.rots[i * 3 + 2]
      )
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return <instancedMesh ref={meshRef} args={[geo, mat, count]} />
}

/* ── Camera rig with mouse parallax and auto-drift ───────────────────────── */
function CameraRig({ mouse, mobile = false, reducedMotion = false }) {
  const { camera } = useThree()

  useFrame(({ clock }) => {
    if (reducedMotion) {
      camera.lookAt(mobile ? 0 : 1.2, 0, 0)
      return
    }
    const t = clock.getElapsedTime()
    // Gentle auto-drift — adds organic life without feeling mechanical
    const driftX = Math.sin(t * 0.055) * 0.14
    const driftY = Math.cos(t * 0.040) * 0.08

    const baseX = mobile ? 0 : -1.5
    const tX = baseX + mouse.current.x * (mobile ? 0.25 : 0.55) + driftX
    const tY = 0.5 + mouse.current.y * (mobile ? 0.15 : 0.30) + driftY

    // Lazy lerp — smooth, never jarring
    camera.position.x += (tX - camera.position.x) * 0.030
    camera.position.y += (tY - camera.position.y) * 0.030

    // Look slightly right-of-center on desktop toward the arch stack
    camera.lookAt(mobile ? 0 : 1.2, 0, 0)
  })

  return null
}

/* ── Exported canvas ─────────────────────────────────────────────────────── */
/* ── Native Three.js ambient sparkles (replaces @react-three/drei Sparkles) ── */
const SPARKLE_SCALE = [12, 8, 9]
const SPARKLE_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  uniform float uSpeed;

  void main() {
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    modelPosition.y += sin(uTime * uSpeed + modelPosition.x * 100.0) * 0.2;
    modelPosition.z += cos(uTime * uSpeed + modelPosition.x * 100.0) * 0.2;
    modelPosition.x += cos(uTime * uSpeed + modelPosition.x * 100.0) * 0.2;
    vec4 viewPosition = viewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = uSize * 25.0 * uPixelRatio * (1.0 / -viewPosition.z);
  }
`
const SPARKLE_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  void main() {
    float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
    float strength = 0.05 / distanceToCenter - 0.1;
    gl_FragColor = vec4(uColor, strength * uOpacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

function AmbientSparkles({ mobile = false, reducedMotion = false }) {
  const matRef = useRef()
  const dpr = useThree((state) => state.viewport.dpr)
  const count = mobile ? 10 : 22

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = THREE.MathUtils.randFloatSpread(SPARKLE_SCALE[0])
      arr[i * 3 + 1] = THREE.MathUtils.randFloatSpread(SPARKLE_SCALE[1])
      arr[i * 3 + 2] = THREE.MathUtils.randFloatSpread(SPARKLE_SCALE[2])
    }
    return arr
  }, [count])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uPixelRatio: { value: 1 },
    uSize: { value: 0.85 },
    uSpeed: { value: 0.07 },
    uColor: { value: new THREE.Color('#D6B77A') },
    uOpacity: { value: 0.26 },
  }), [])

  useEffect(() => {
    if (!matRef.current) return
    matRef.current.uniforms.uPixelRatio.value = dpr
    matRef.current.uniforms.uSpeed.value = reducedMotion ? 0 : 0.07
  }, [dpr, reducedMotion])

  useFrame(({ clock }) => {
    if (!matRef.current || reducedMotion) return
    matRef.current.uniforms.uTime.value = clock.getElapsedTime()
  })

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute key={count} attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={SPARKLE_VERTEX}
        fragmentShader={SPARKLE_FRAGMENT}
        transparent
        depthWrite={false}
      />
    </points>
  )
}

export default function HeroScene({ mouse }) {
  const wrapRef = useRef(null)
  const [mobile, setMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 900
  )
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [inView, setInView] = useState(true)
  const [tabVisible, setTabVisible] = useState(
    () => (typeof document === 'undefined' ? true : !document.hidden)
  )

  useEffect(() => {
    const onResize = () => setMobile(window.innerWidth < 900)
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMq = (e) => setReducedMotion(e.matches)
    const onVis = () => setTabVisible(!document.hidden)
    window.addEventListener('resize', onResize, { passive: true })
    mq.addEventListener('change', onMq)
    document.addEventListener('visibilitychange', onVis)

    let io = null
    if (wrapRef.current && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.01 }
      )
      io.observe(wrapRef.current)
    }

    return () => {
      window.removeEventListener('resize', onResize)
      mq.removeEventListener('change', onMq)
      document.removeEventListener('visibilitychange', onVis)
      io?.disconnect()
    }
  }, [])

  const shouldAnimate = inView && tabVisible && !reducedMotion

  return (
    <div ref={wrapRef} style={{ width: '100%', height: '100%' }}>
      <Canvas
        frameloop={shouldAnimate ? 'always' : 'demand'}
        camera={{ position: [mobile ? 0 : -1.5, 0.5, mobile ? 10 : 9], fov: 52 }}
        dpr={[1, mobile ? 1.25 : 1.5]}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        style={{ background: 'transparent' }}
      >
        {/* Scene background */}
        <color attach="background" args={['#080400']} />
        <fog attach="fog" args={['#080400', 16, 32]} />

        {/* ── Cinematic three-point lighting ──────────────────────────────── */}
        <ambientLight intensity={0.04} color="#1a0800" />
        <directionalLight position={[8, 7, 5]} intensity={3.8} color="#FFD888" />
        <directionalLight position={[-6, 2, 3]} intensity={0.7} color="#B06020" />
        <directionalLight position={[1, -4, -8]} intensity={0.3} color="#304870" />
        <pointLight position={[1.6, 1.0, 0.0]} color="#F0C060" intensity={1.6} distance={9} decay={2} />
        <pointLight position={[1.6, 0.5, -2.0]} color="#C07030" intensity={1.0} distance={7} decay={2} />
        <pointLight position={[1.6, 0.0, -4.0]} color="#E8A040" intensity={0.6} distance={5} decay={2} />

        <Suspense fallback={null}>
          {/* Primary sculpture */}
          <GatewayStack mobile={mobile} reducedMotion={reducedMotion} />

          {/* Floating gold-leaf flakes */}
          <GoldLeafShards mobile={mobile} reducedMotion={reducedMotion} />

          {/* Fine ambient sparkles — native Three.js points */}
          <AmbientSparkles mobile={mobile} reducedMotion={reducedMotion} />
        </Suspense>

        <CameraRig mouse={mouse} mobile={mobile} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  )
}
