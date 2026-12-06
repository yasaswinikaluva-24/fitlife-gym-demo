import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Generates lightweight procedural bump/roughness textures in memory
 * so steel knurling and matte vulcanized rubber catch realistic studio light.
 */
function useStudioTextures() {
  return useMemo(() => {
    // 1. Diamond knurling map for Olympic barbell grip
    const knurlCanvas = document.createElement('canvas')
    knurlCanvas.width = 128
    knurlCanvas.height = 128
    const kCtx = knurlCanvas.getContext('2d')
    kCtx.fillStyle = '#808080'
    kCtx.fillRect(0, 0, 128, 128)
    kCtx.strokeStyle = '#d8d8d8'
    kCtx.lineWidth = 1.5
    for (let i = -128; i < 256; i += 8) {
      kCtx.beginPath()
      kCtx.moveTo(i, 0)
      kCtx.lineTo(i + 128, 128)
      kCtx.stroke()
      kCtx.beginPath()
      kCtx.moveTo(i, 128)
      kCtx.lineTo(i + 128, 0)
      kCtx.stroke()
    }
    const knurlMap = new THREE.CanvasTexture(knurlCanvas)
    knurlMap.wrapS = THREE.RepeatWrapping
    knurlMap.wrapT = THREE.RepeatWrapping
    knurlMap.repeat.set(14, 2)

    // 2. Micro-grain matte rubber map for competition bumper plates
    const rubberCanvas = document.createElement('canvas')
    rubberCanvas.width = 128
    rubberCanvas.height = 128
    const rCtx = rubberCanvas.getContext('2d')
    const imgData = rCtx.createImageData(128, 128)
    for (let i = 0; i < imgData.data.length; i += 4) {
      const v = 115 + ((i * 37) % 30)
      imgData.data[i] = v
      imgData.data[i + 1] = v
      imgData.data[i + 2] = v
      imgData.data[i + 3] = 255
    }
    rCtx.putImageData(imgData, 0, 0)
    const rubberMap = new THREE.CanvasTexture(rubberCanvas)
    rubberMap.wrapS = THREE.RepeatWrapping
    rubberMap.wrapT = THREE.RepeatWrapping
    rubberMap.repeat.set(3, 3)

    return { knurlMap, rubberMap }
  }, [])
}

function BumperPlate({ position, radius, thickness, accentColor, rubberMap }) {
  return (
    <group position={position} rotation={[0, 0, Math.PI / 2]}>
      {/* Main matte vulcanized rubber body */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius, thickness, 48]} />
        <meshStandardMaterial
          color="#14171a"
          roughness={0.78}
          metalness={0.12}
          bumpMap={rubberMap}
          bumpScale={0.004}
        />
      </mesh>

      {/* Outer bevel lip */}
      <mesh castShadow rotation={[Math.PI / 2, 0, 0]} position={[0, thickness * 0.42, 0]}>
        <torusGeometry args={[radius * 0.94, thickness * 0.11, 14, 48]} />
        <meshStandardMaterial color="#23282e" roughness={0.55} metalness={0.28} />
      </mesh>
      <mesh castShadow rotation={[Math.PI / 2, 0, 0]} position={[0, -thickness * 0.42, 0]}>
        <torusGeometry args={[radius * 0.94, thickness * 0.11, 14, 48]} />
        <meshStandardMaterial color="#23282e" roughness={0.55} metalness={0.28} />
      </mesh>

      {/* Neon-lime competition calibration stripe */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, thickness * 0.505, 0]}>
        <ringGeometry args={[radius * 0.56, radius * 0.61, 48]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.85}
          roughness={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -thickness * 0.505, 0]}>
        <ringGeometry args={[radius * 0.56, radius * 0.61, 48]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.85}
          roughness={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Brushed steel center hub */}
      <mesh castShadow>
        <cylinderGeometry args={[radius * 0.28, radius * 0.28, thickness + 0.012, 32]} />
        <meshStandardMaterial color="#8b949e" roughness={0.26} metalness={0.88} />
      </mesh>
    </group>
  )
}

function HexDumbbell({ position, rotation = [0, 0, 0], knurlMap }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Knurled chrome handle */}
      <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.022, 0.022, 0.24, 20]} />
        <meshStandardMaterial
          color="#b8c0c8"
          roughness={0.22}
          metalness={0.92}
          bumpMap={knurlMap}
          bumpScale={0.003}
        />
      </mesh>
      {/* Left & right beveled 8-sided heavy urethane heads */}
      {[-0.145, 0.145].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.088, 0.088, 0.09, 8]} />
            <meshStandardMaterial color="#15181c" roughness={0.68} metalness={0.18} />
          </mesh>
          <mesh rotation={[0, x > 0 ? Math.PI / 2 : -Math.PI / 2, 0]} position={[x > 0 ? 0.046 : -0.046, 0, 0]}>
            <ringGeometry args={[0.036, 0.046, 24]} />
            <meshStandardMaterial
              color="#a3ff12"
              emissive="#a3ff12"
              emissiveIntensity={0.75}
            />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/**
 * Realistic PBR 3D Gym Centerpiece displayed on the dark studio stage when no
 * rigged human GLB is supplied. Responds smoothly to animation states and mouse.
 */
export function GymEquipmentCenterpiece({ animationState, reducedMotion }) {
  const { knurlMap, rubberMap } = useStudioTextures()
  const rigRef = useRef(null)
  const barbellRef = useRef(null)
  const liftPhase = useRef(0)

  useFrame((state, delta) => {
    if (!rigRef.current || !barbellRef.current) return

    const t = state.clock.getElapsedTime()

    if (!reducedMotion) {
      // Subtle pointer parallax on the whole studio centerpiece
      const targetRotY = THREE.MathUtils.clamp(state.pointer.x * 0.16, -0.22, 0.22)
      const targetRotX = THREE.MathUtils.clamp(-state.pointer.y * 0.05, -0.08, 0.08)
      rigRef.current.rotation.y = THREE.MathUtils.damp(
        rigRef.current.rotation.y,
        targetRotY,
        3.2,
        delta
      )
      rigRef.current.rotation.x = THREE.MathUtils.damp(
        rigRef.current.rotation.x,
        targetRotX,
        3.2,
        delta
      )
    }

    // Controlled Barbell Animation States:
    // - idle: resting cleanly on heavy lifting blocks with subtle breathing float
    // - posture: poised at mid-shin / ready stance height
    // - workout: smooth controlled concentric + eccentric deadlift cycle
    let targetY = -0.34
    let targetTilt = 0

    if (reducedMotion) {
      targetY = animationState === 'workout' ? -0.08 : animationState === 'posture' ? -0.22 : -0.34
    } else if (animationState === 'workout') {
      liftPhase.current += delta * 1.45
      // Smooth eased lift curve (0 -> 1 -> 0 with slight pause at top lockout)
      const wave = (Math.sin(liftPhase.current) + 1) * 0.5
      const eased = wave * wave * (3 - 2 * wave)
      targetY = THREE.MathUtils.lerp(-0.34, 0.22, eased)
      targetTilt = Math.sin(liftPhase.current * 0.5) * 0.012
    } else if (animationState === 'posture') {
      targetY = -0.2 + Math.sin(t * 1.4) * 0.015
    } else {
      targetY = -0.34 + Math.sin(t * 1.2) * 0.008
    }

    barbellRef.current.position.y = THREE.MathUtils.damp(
      barbellRef.current.position.y,
      targetY,
      4.5,
      delta
    )
    barbellRef.current.rotation.z = THREE.MathUtils.damp(
      barbellRef.current.rotation.z,
      targetTilt,
      4.5,
      delta
    )
  })

  return (
    <group ref={rigRef} position={[0, 0, 0]}>
      {/* Twin Matte Steel Power-Rack Pillars framing the barbell */}
      {[-0.92, 0.92].map((x) => (
        <group key={x} position={[x, 0.08, -0.36]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.09, 1.82, 0.09]} />
            <meshStandardMaterial color="#252b32" roughness={0.36} metalness={0.78} />
          </mesh>
          {/* Base flange */}
          <mesh receiveShadow position={[0, -0.89, 0.06]}>
            <boxGeometry args={[0.2, 0.04, 0.28]} />
            <meshStandardMaterial color="#2c333b" roughness={0.34} metalness={0.82} />
          </mesh>
          {/* Subtle vertical LED accent strip inside upright */}
          <mesh position={[x > 0 ? -0.047 : 0.047, 0.05, 0.02]}>
            <boxGeometry args={[0.008, 1.38, 0.014]} />
            <meshStandardMaterial
              color="#a3ff12"
              emissive="#a3ff12"
              emissiveIntensity={1.35}
              toneMapped={false}
            />
          </mesh>
          {/* J-Cup hook */}
          <mesh castShadow position={[0, -0.28, 0.08]}>
            <boxGeometry args={[0.095, 0.12, 0.1]} />
            <meshStandardMaterial color="#343c46" roughness={0.32} metalness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Overhead crossbeam connecting the rack */}
      <mesh castShadow position={[0, 0.96, -0.36]}>
        <boxGeometry args={[1.93, 0.08, 0.08]} />
        <meshStandardMaterial color="#252b32" roughness={0.36} metalness={0.78} />
      </mesh>

      {/* Low deadlift spotter / rubber bumper blocks */}
      {[-0.78, 0.78].map((x) => (
        <mesh key={x} castShadow receiveShadow position={[x, -0.74, 0.08]}>
          <boxGeometry args={[0.26, 0.08, 0.42]} />
          <meshStandardMaterial
            color="#111417"
            roughness={0.85}
            metalness={0.08}
            bumpMap={rubberMap}
            bumpScale={0.004}
          />
        </mesh>
      ))}

      {/* Loaded Olympic Barbell Assembly */}
      <group ref={barbellRef} position={[0, -0.34, 0.08]}>
        {/* Main knurled chrome shaft */}
        <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.022, 0.022, 1.46, 24]} />
          <meshStandardMaterial
            color="#cdd4dc"
            roughness={0.2}
            metalness={0.94}
            bumpMap={knurlMap}
            bumpScale={0.0035}
          />
        </mesh>

        {/* Left & Right Olympic rotating sleeves + collars + competition plates */}
        {[-1, 1].map((side) => (
          <group key={side}>
            {/* Inner collar flange */}
            <mesh castShadow position={[side * 0.74, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.044, 0.044, 0.045, 28]} />
              <meshStandardMaterial color="#9aa3ad" roughness={0.22} metalness={0.92} />
            </mesh>
            {/* Outer sleeve */}
            <mesh castShadow position={[side * 0.97, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.032, 0.032, 0.42, 24]} />
              <meshStandardMaterial color="#b5bec7" roughness={0.18} metalness={0.95} />
            </mesh>

            {/* Heavy 25kg + 20kg + 10kg competition bumper plates */}
            <BumperPlate
              position={[side * 0.81, 0, 0]}
              radius={0.35}
              thickness={0.068}
              accentColor="#a3ff12"
              rubberMap={rubberMap}
            />
            <BumperPlate
              position={[side * 0.89, 0, 0]}
              radius={0.33}
              thickness={0.058}
              accentColor="#6be00e"
              rubberMap={rubberMap}
            />
            <BumperPlate
              position={[side * 0.96, 0, 0]}
              radius={0.26}
              thickness={0.048}
              accentColor="#9aa3ad"
              rubberMap={rubberMap}
            />

            {/* Precision anodized lockjaw clamp */}
            <mesh castShadow position={[side * 1.02, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.045, 0.045, 0.045, 24]} />
              <meshStandardMaterial color="#a3ff12" roughness={0.35} metalness={0.55} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Flanking 3D Hex Dumbbells on the front-left and front-right platform */}
      <HexDumbbell
        position={[-0.78, -0.67, 0.62]}
        rotation={[0, 0.42, 0]}
        knurlMap={knurlMap}
      />
      <HexDumbbell
        position={[0.78, -0.67, 0.62]}
        rotation={[0, -0.42, 0]}
        knurlMap={knurlMap}
      />
    </group>
  )
}
