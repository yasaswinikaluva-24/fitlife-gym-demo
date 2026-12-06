import { Component, Suspense, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  Sparkles,
} from '@react-three/drei'
import * as THREE from 'three'
import { HERO_3D_CONFIG } from '../../data/gymData'
import { AthleteModel } from './AthleteModel'
import { GymEquipmentCenterpiece } from './GymEquipmentCenterpiece'

class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch() {
    if (this.props.onError) {
      this.props.onError()
    }
  }

  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}

/**
 * Smoothly interpolates camera position when the user switches camera presets
 * and applies subtle pointer parallax when reducedMotion is false.
 */
function CameraRig({ cameraPreset, resetTick, reducedMotion, controlsRef }) {
  const { camera } = useThree()
  const isTransitioning = useRef(false)
  const targetVec = useRef(new THREE.Vector3(1.85, 1.05, 3.35))
  const lastPresetKey = useRef(`${cameraPreset}-${resetTick}`)

  const nextKey = `${cameraPreset}-${resetTick}`
  if (nextKey !== lastPresetKey.current) {
    lastPresetKey.current = nextKey
    const preset =
      HERO_3D_CONFIG.cameraPresets.find((p) => p.id === cameraPreset) ||
      HERO_3D_CONFIG.cameraPresets[0]
    targetVec.current.set(...preset.position)
    isTransitioning.current = true
  }

  useFrame((_, delta) => {
    if (isTransitioning.current) {
      if (reducedMotion) {
        camera.position.copy(targetVec.current)
        isTransitioning.current = false
      } else {
        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          targetVec.current.x,
          5,
          delta
        )
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          targetVec.current.y,
          5,
          delta
        )
        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          targetVec.current.z,
          5,
          delta
        )
        if (camera.position.distanceTo(targetVec.current) < 0.03) {
          isTransitioning.current = false
        }
      }
      if (controlsRef.current) {
        controlsRef.current.update()
      }
    }
  })

  return null
}

/**
 * Dark architectural lifting pedestal + neon-lime studio ring lighting.
 * Used both beneath a loaded rigged athlete GLB and as the interactive 3D
 * calibration stage when awaiting a custom GLB model.
 */
function StudioPedestal({ animationState, reducedMotion }) {
  const ringRef = useRef(null)
  const outerHaloRef = useRef(null)

  useFrame((state, delta) => {
    if (reducedMotion) return
    const t = state.clock.getElapsedTime()

    if (ringRef.current) {
      const targetSpeed =
        animationState === 'workout'
          ? 0.42
          : animationState === 'posture'
            ? 0.22
            : 0.12
      ringRef.current.rotation.z += delta * targetSpeed
    }

    if (outerHaloRef.current && outerHaloRef.current.material) {
      const pulse =
        animationState === 'workout'
          ? 1.55 + Math.sin(t * 2.4) * 0.35
          : 1.15 + Math.sin(t * 1.3) * 0.18
      outerHaloRef.current.material.emissiveIntensity = pulse
    }
  })

  return (
    <group position={[0, -0.78, 0]}>
      {/* Main matte charcoal lifting plinth */}
      <mesh receiveShadow position={[0, -0.08, 0]}>
        <cylinderGeometry args={[1.55, 1.72, 0.16, 64]} />
        <meshStandardMaterial
          color="#131619"
          roughness={0.55}
          metalness={0.35}
        />
      </mesh>

      {/* Brushed steel bevel collar */}
      <mesh receiveShadow position={[0, 0.01, 0]}>
        <cylinderGeometry args={[1.38, 1.44, 0.03, 64]} />
        <meshStandardMaterial
          color="#1e2329"
          roughness={0.35}
          metalness={0.75}
        />
      </mesh>

      {/* Neon-lime studio ring accent */}
      <mesh
        ref={outerHaloRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.028, 0]}
      >
        <ringGeometry args={[1.36, 1.4, 64]} />
        <meshStandardMaterial
          color="#a3ff12"
          emissive="#a3ff12"
          emissiveIntensity={1.25}
          roughness={0.2}
          toneMapped={false}
        />
      </mesh>

      {/* Subtle architectural calibration ticks */}
      <group ref={ringRef} position={[0, 0.026, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.05, 1.065, 48, 1, 0, Math.PI * 0.45]} />
          <meshStandardMaterial
            color="#a3ff12"
            emissive="#a3ff12"
            emissiveIntensity={0.65}
            transparent
            opacity={0.55}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, Math.PI]}>
          <ringGeometry args={[1.05, 1.065, 48, 1, 0, Math.PI * 0.45]} />
          <meshStandardMaterial
            color="#a3ff12"
            emissive="#a3ff12"
            emissiveIntensity={0.65}
            transparent
            opacity={0.55}
          />
        </mesh>
      </group>
    </group>
  )
}

/**
 * Complete R3F studio scene: lighting, environment reflections, pedestal,
 * particles, OrbitControls, and conditional GLB athlete loader.
 */
export function HeroScene({
  hasModel,
  modelUrl,
  animationState,
  cameraPreset,
  resetTick,
  reducedMotion,
  onModelError,
}) {
  const controlsRef = useRef(null)

  return (
    <>
      <color attach="background" args={['#080a0c']} />
      <fog attach="fog" args={['#080a0c', 5.5, 12]} />

      {/* Studio softbox & neon-lime rim environment without external network HDRs */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={1.9}
          color="#f4f7fb"
          scale={[6, 2.5, 1]}
          position={[0, 4.5, 2]}
          rotation={[Math.PI / 2.4, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#a3ff12"
          scale={[0.35, 5, 1]}
          position={[-3.5, 1.5, -1.5]}
          rotation={[0, Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.3}
          color="#9cb2c9"
          scale={[3, 4, 1]}
          position={[3.8, 1.5, 1.5]}
          rotation={[0, -Math.PI / 2.5, 0]}
        />
      </Environment>

      <ambientLight intensity={0.28} color="#d4dde8" />
      <hemisphereLight args={['#cfd8e3', '#090b0d', 0.45]} />

      {/* Cinematic key spotlight */}
      <spotLight
        position={[2.8, 4.4, 3.6]}
        angle={0.42}
        penumbra={0.65}
        intensity={38}
        color="#f5f8ff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0002}
      />

      {/* Neon-lime sculptural rim light */}
      <directionalLight
        position={[-3.2, 2.6, -2.5]}
        intensity={2.4}
        color="#a3ff12"
      />

      <StudioPedestal
        animationState={animationState}
        reducedMotion={reducedMotion}
      />

      {hasModel ? (
        <ModelErrorBoundary onError={onModelError}>
          <Suspense fallback={null}>
            <AthleteModel
              modelUrl={modelUrl}
              animationState={animationState}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        </ModelErrorBoundary>
      ) : (
        <GymEquipmentCenterpiece
          animationState={animationState}
          reducedMotion={reducedMotion}
        />
      )}

      <ContactShadows
        position={[0, -0.75, 0]}
        opacity={0.72}
        scale={6}
        blur={2.1}
        far={3.5}
        color="#000000"
      />

      {!reducedMotion && (
        <Sparkles
          count={32}
          scale={[4.2, 3.2, 4.2]}
          size={1.6}
          speed={0.22}
          opacity={0.42}
          color="#a3ff12"
        />
      )}

      <OrbitControls
        ref={controlsRef}
        target={[0, -0.04, 0]}
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.055}
        rotateSpeed={0.75}
        minPolarAngle={Math.PI * 0.24}
        maxPolarAngle={Math.PI * 0.52}
        autoRotate={!reducedMotion && animationState === 'idle'}
        autoRotateSpeed={0.4}
      />

      <CameraRig
        cameraPreset={cameraPreset}
        resetTick={resetTick}
        reducedMotion={reducedMotion}
        controlsRef={controlsRef}
      />
    </>
  )
}
