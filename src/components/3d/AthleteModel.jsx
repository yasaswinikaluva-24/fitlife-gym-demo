import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useAnimations, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { HERO_3D_CONFIG } from '../../data/gymData'

/**
 * Renders a rigged GLB/GLTF fitness athlete with smooth animation transitions,
 * natural breathing micro-motion, and subtle pointer-reactive upper-body tracking.
 */
export function AthleteModel({ modelUrl, animationState, reducedMotion }) {
  const groupRef = useRef(null)
  const { scene, animations } = useGLTF(modelUrl)
  const { actions, names } = useAnimations(animations, groupRef)

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true)
    clone.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
        if (child.material) {
          child.material.envMapIntensity = 1.15
        }
      }
    })
    return clone
  }, [scene])

  const spineBone = useMemo(() => {
    let found = null
    clonedScene.traverse((obj) => {
      if (!found && obj.isBone && /spine1|spine2|upperchest|chest/i.test(obj.name)) {
        found = obj
      }
    })
    return found
  }, [clonedScene])

  const headBone = useMemo(() => {
    let found = null
    clonedScene.traverse((obj) => {
      if (!found && obj.isBone && /head/i.test(obj.name)) {
        found = obj
      }
    })
    return found
  }, [clonedScene])

  useEffect(() => {
    if (!names.length) return undefined

    const stateConfig = HERO_3D_CONFIG.animationStates.find(
      (s) => s.id === animationState
    )
    const preferredClip =
      stateConfig?.clipNames.find((candidate) =>
        names.some((n) => n.toLowerCase().includes(candidate.toLowerCase()))
      ) || null

    const matchedName = preferredClip
      ? names.find((n) =>
          n.toLowerCase().includes(preferredClip.toLowerCase())
        )
      : names[0]

    const activeAction = matchedName ? actions[matchedName] : null
    if (!activeAction) return undefined

    if (reducedMotion) {
      activeAction.reset().play()
      activeAction.paused = true
      return () => {
        activeAction.stop()
      }
    }

    activeAction.reset().fadeIn(0.45).play()
    return () => {
      activeAction.fadeOut(0.4)
    }
  }, [actions, names, animationState, reducedMotion])

  useFrame((state, delta) => {
    if (!groupRef.current || reducedMotion) return

    const t = state.clock.getElapsedTime()
    const targetRotY = THREE.MathUtils.clamp(state.pointer.x * 0.14, -0.18, 0.18)
    const targetRotX = THREE.MathUtils.clamp(-state.pointer.y * 0.05, -0.08, 0.08)

    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      targetRotY,
      3.5,
      delta
    )

    // Subtle natural breathing chest expansion when spine bone exists
    if (spineBone) {
      const breath = Math.sin(t * 1.45) * 0.018
      spineBone.rotation.x = THREE.MathUtils.damp(
        spineBone.rotation.x,
        breath + targetRotX,
        4,
        delta
      )
    }

    if (headBone) {
      headBone.rotation.y = THREE.MathUtils.damp(
        headBone.rotation.y,
        state.pointer.x * 0.16,
        4.5,
        delta
      )
      headBone.rotation.x = THREE.MathUtils.damp(
        headBone.rotation.x,
        -state.pointer.y * 0.1,
        4.5,
        delta
      )
    }
  })

  return (
    <group ref={groupRef} position={[0, -0.76, 0]} dispose={null}>
      <primitive object={clonedScene} />
    </group>
  )
}
