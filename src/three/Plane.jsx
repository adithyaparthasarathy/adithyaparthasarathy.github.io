// The WW1 biplane: loads the FBX, applies the mono + acid sculptural treatment,
// and spins ONLY the propeller in place (the baked clip is discarded — it
// flapped the ailerons and orbited the prop). Subtle idle drift gives it life.
import { useEffect, useMemo, useRef } from 'react'
import { useLoader, useFrame } from '@react-three/fiber'
import { FBXLoader } from 'three-stdlib'
import * as THREE from 'three'
import { scrollState, samplePlane } from '../scroll/scroll.js'

const BODY = '#ABA69A'
const INK = '#0B0B0B'
export const ACID = '#FF4D1C'

function makeToonGradient() {
  const data = new Uint8Array([70, 140, 220, 255])
  const tex = new THREE.DataTexture(data, data.length, 1, THREE.RedFormat)
  tex.minFilter = THREE.NearestFilter
  tex.magFilter = THREE.NearestFilter
  tex.needsUpdate = true
  return tex
}

export default function Plane(props) {
  const fbx = useLoader(FBXLoader, '/plane/plane.fbx')
  const rootRef = useRef()
  const flightRef = useRef()
  const propRef = useRef(null)
  const gradientMap = useMemo(makeToonGradient, [])

  const { scale, offset } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(fbx)
    const size = new THREE.Vector3()
    const center = new THREE.Vector3()
    box.getSize(size)
    box.getCenter(center)
    return { scale: 6.4 / Math.max(size.x, size.y, size.z), offset: center }
  }, [fbx])

  useMemo(() => {
    const bodyMat = new THREE.MeshToonMaterial({ color: BODY, gradientMap })
    bodyMat.onBeforeCompile = (shader) => {
      shader.uniforms.uRimColor = { value: new THREE.Color(ACID) }
      shader.uniforms.uRimPow = { value: 3.4 }
      shader.uniforms.uRimStr = { value: 1.1 }
      shader.vertexShader =
        'varying vec3 vRimN;\nvarying vec3 vRimV;\n' +
        shader.vertexShader.replace(
          '#include <project_vertex>',
          `#include <project_vertex>
           vec4 wp = modelMatrix * vec4(transformed, 1.0);
           vRimV = normalize(cameraPosition - wp.xyz);
           vRimN = normalize(mat3(modelMatrix) * objectNormal);`,
        )
      shader.fragmentShader =
        'uniform vec3 uRimColor;\nuniform float uRimPow;\nuniform float uRimStr;\nvarying vec3 vRimN;\nvarying vec3 vRimV;\n' +
        shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `float rim = 1.0 - max(dot(normalize(vRimN), normalize(vRimV)), 0.0);
           rim = pow(clamp(rim, 0.0, 1.0), uRimPow);
           outgoingLight += uRimColor * rim * uRimStr;
           #include <opaque_fragment>`,
        )
    }
    const inkMat = new THREE.MeshBasicMaterial({ color: INK })
    fbx.traverse((o) => {
      if (o.isLine || o.isLineSegments) {
        o.visible = false
        return
      }
      if (!o.isMesh) return
      const name = (Array.isArray(o.material) ? o.material[0]?.name : o.material?.name) || ''
      o.userData.matName = name
      if (name.includes('Blur')) o.visible = false
      else if (name.includes('Tooner')) o.material = inkMat
      else o.material = bodyMat
      o.castShadow = o.receiveShadow = false
    })
  }, [fbx, gradientMap])

  // Spin the propeller like a fidget spinner: reparent the blade node to a pivot
  // at the blade's OWN center, and spin around the fuselage axis (local Z). Built
  // once per model (useLoader caches the FBX; StrictMode double-invokes).
  useEffect(() => {
    if (fbx.userData.propBuilt) {
      propRef.current = fbx.userData.propPivot
      return
    }
    fbx.updateWorldMatrix(true, true)
    const names = new Set(['polySurface171', 'pCube1', 'pCube4'])
    const nodes = []
    fbx.traverse((o) => names.has(o.name) && nodes.push(o))
    const blade = nodes.find((o) => o.name === 'polySurface171')
    if (!blade) return
    const bc = new THREE.Vector3()
    new THREE.Box3().setFromObject(blade).getCenter(bc)
    const pivot = new THREE.Object3D()
    pivot.position.copy(fbx.worldToLocal(bc.clone()))
    fbx.add(pivot)
    nodes.forEach((o) => pivot.attach(o))
    propRef.current = pivot
    fbx.userData.propBuilt = true
    fbx.userData.propPivot = pivot
  }, [fbx])

  useFrame((state, dt) => {
    if (propRef.current) propRef.current.rotateZ(Math.min(dt, 0.05) * 16)
    // fly the whole model along the scroll path (slides across screen + zooms),
    // turning the nose toward the side it's on and banking into it.
    if (flightRef.current) {
      const p = samplePlane(scrollState.progress)
      const g = flightRef.current
      const damp = 1 - Math.pow(0.02, dt) // gentle: smooth, not snappy
      g.position.x += (p.x - g.position.x) * damp
      g.position.y += (p.y - g.position.y) * damp
      g.position.z += (p.z - g.position.z) * damp
      g.rotation.y += (-p.x * 0.34 - g.rotation.y) * damp // yaw the nose side to side
      g.rotation.z += (-p.x * 0.10 - g.rotation.z) * damp // slight bank into the turn
      // scene 5 (0.56): tip nose down to reveal the top of the plane, then
      // slowly correct back to a front-on view by scene 8 (1.0).
      const sp = scrollState.progress
      const up = THREE.MathUtils.smoothstep(sp, 0.56, 0.80)
      const down = 1 - THREE.MathUtils.smoothstep(sp, 0.84, 1.0)
      const pitch = up * down * 0.42
      g.rotation.x += (pitch - g.rotation.x) * damp
    }
    // gentle idle bob/bank so the plane feels alive
    if (rootRef.current) {
      const t = state.clock.elapsedTime
      rootRef.current.rotation.z = Math.sin(t * 0.3) * 0.05
      rootRef.current.rotation.x = Math.sin(t * 0.24) * 0.03
      rootRef.current.position.y = Math.sin(t * 0.5) * 0.1
    }
  })

  return (
    <group {...props} ref={flightRef}>
      <group ref={rootRef}>
        <group scale={scale} position={[-offset.x * scale, -offset.y * scale, -offset.z * scale]}>
          <primitive object={fbx} />
        </group>
      </group>
    </group>
  )
}
