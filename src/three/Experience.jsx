// The fixed 3D layer: canvas, lights, plane, contact shadow, and a flight rig
// that flies the PLANE along a path (banking into turns, dipping down) while a
// chase camera trails behind it — so scrolling reads as forward flight, not an
// orbiting camera around a stationary model.
import { Suspense, useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import Plane, { ACID } from './Plane.jsx'
import { scrollState, sampleCamera, setFlightPaths } from '../scroll/scroll.js'
import { NIGHT_START, NIGHT_FULL } from '../data/site.js'

const BONE_BG = '#E9E3D5'
const NIGHT_BG = '#0B0B0E'
const INK = '#0B0B0B'

function CameraRig() {
  const { camera } = useThree()
  const target = useRef(new THREE.Vector3(0, 0.2, 0))
  const pointer = useRef({ x: 0, y: 0, _bound: false })

  if (typeof window !== 'undefined' && !pointer.current._bound) {
    pointer.current._bound = true
    window.addEventListener('pointermove', (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    })
  }

  useFrame((state, dt) => {
    const { pos, look } = sampleCamera(scrollState.progress)
    const t = state.clock.elapsedTime
    const px = pointer.current.x * 0.4
    const py = pointer.current.y * 0.28
    const driftX = Math.sin(t * 0.22) * 0.1
    const driftY = Math.cos(t * 0.18) * 0.08
    // single smooth exponential damp toward the sampled pose — no jumps
    const damp = 1 - Math.pow(0.0022, dt)
    camera.position.x += (pos.x + px + driftX - camera.position.x) * damp
    camera.position.y += (pos.y - py + driftY - camera.position.y) * damp
    camera.position.z += (pos.z - camera.position.z) * damp
    target.current.x += (look.x - target.current.x) * damp
    target.current.y += (look.y - target.current.y) * damp
    target.current.z += (look.z - target.current.z) * damp
    camera.lookAt(target.current)
  })
  return null
}

function NightRig({ glowRef, keyRef, start, full }) {
  const { scene } = useThree()
  const day = useMemo(() => new THREE.Color(BONE_BG), [])
  const night = useMemo(() => new THREE.Color(NIGHT_BG), [])
  const tmp = useMemo(() => new THREE.Color(), [])
  useFrame(() => {
    const k = THREE.MathUtils.smoothstep(scrollState.progress, start, full)
    tmp.copy(day).lerp(night, k)
    if (scene.background) scene.background.copy(tmp)
    if (scene.fog) scene.fog.color.copy(tmp)
    if (glowRef.current) glowRef.current.intensity = k * 30
    if (keyRef.current) keyRef.current.intensity = 2.0 - k * 0.9 // dim key at night
  })
  return null
}

export default function Experience({
  paths,
  nightStart = NIGHT_START,
  nightFull = NIGHT_FULL,
  className = '',
}) {
  const glowRef = useRef()
  const keyRef = useRef()

  // Install this route's flight before the canvas paints its first frame, and
  // hand the paths back to the homepage default on unmount.
  useLayoutEffect(() => {
    setFlightPaths(paths)
    return () => setFlightPaths(null)
  }, [paths])

  return (
    <div className={`canvas-layer ${className}`.trim()}>
      <Canvas
        camera={{ position: [4.6, 1.4, 5.8], fov: 40 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={[BONE_BG]} />
        <fog attach="fog" args={[BONE_BG, 12, 26]} />
        <hemisphereLight args={['#ffffff', '#b7b09e', 0.9]} />
        <directionalLight ref={keyRef} position={[5, 8, 5]} intensity={2.0} color={'#ffffff'} />
        <directionalLight position={[-6, 2, -5]} intensity={0.7} color={ACID} />
        {/* acid glow that ramps up at night */}
        <pointLight ref={glowRef} position={[-1.6, 0.4, -3]} color={ACID} intensity={0} distance={18} decay={1.4} />
        <Suspense fallback={null}>
          <Plane />
          <ContactShadows
            position={[0, -2.5, 0]}
            opacity={0.22}
            scale={22}
            blur={2.8}
            far={6}
            color={INK}
          />
        </Suspense>
        <CameraRig />
        <NightRig glowRef={glowRef} keyRef={keyRef} start={nightStart} full={nightFull} />
      </Canvas>
    </div>
  )
}
