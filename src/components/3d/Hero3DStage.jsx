import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Box, Camera, RotateCcw } from 'lucide-react'
import { HERO_3D_CONFIG } from '../../data/gymData'
import { isWebGLAvailable } from '../../utils/webglSupport'
import { useReducedMotion } from '../../utils/useReducedMotion'
import { HeroScene } from './HeroScene'
import './Hero3DStage.css'

/**
 * Interactive 3D Hero Stage supporting:
 * - Rigged GLB/GLTF athlete loading (when public/models/athlete.glb exists)
 * - Clearly identified editorial athlete placeholder over live 3D WebGL stage
 * - Camera presets, animation state controls, OrbitControls, and WebGL fallback
 */
export default function Hero3DStage() {
  const reducedMotion = useReducedMotion()
  const [webglReady] = useState(() => isWebGLAvailable())
  const [modelAvailable, setModelAvailable] = useState(false)
  const [probeDone, setProbeDone] = useState(false)
  const [animationState, setAnimationState] = useState('idle')
  const [cameraPreset, setCameraPreset] = useState('threeQuarter')
  const [resetTick, setResetTick] = useState(0)

  useEffect(() => {
    let active = true
    async function probeModel() {
      try {
        const res = await fetch(HERO_3D_CONFIG.modelUrl, { method: 'HEAD' })
        const contentType = res.headers.get('content-type') || ''
        const isBinaryModel =
          res.ok &&
          !contentType.includes('text/html') &&
          !contentType.includes('application/xhtml')
        if (active) {
          setModelAvailable(isBinaryModel)
          setProbeDone(true)
        }
      } catch {
        if (active) {
          setModelAvailable(false)
          setProbeDone(true)
        }
      }
    }
    probeModel()
    return () => {
      active = false
    }
  }, [])

  const handleResetView = () => {
    setCameraPreset('threeQuarter')
    setResetTick((n) => n + 1)
  }

  return (
    <div className="hero-3d" aria-label="Interactive 3D athlete showcase">
      <div className="hero-3d__viewport">
        {webglReady ? (
          <Canvas
            shadows
            dpr={[1, 1.75]}
            camera={{ position: [1.85, 1.05, 3.35], fov: 40, near: 0.1, far: 30 }}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
            className="hero-3d__canvas"
          >
            <HeroScene
              hasModel={modelAvailable}
              modelUrl={HERO_3D_CONFIG.modelUrl}
              animationState={animationState}
              cameraPreset={cameraPreset}
              resetTick={resetTick}
              reducedMotion={reducedMotion}
              onModelError={() => setModelAvailable(false)}
            />
          </Canvas>
        ) : (
          <img
            src={HERO_3D_CONFIG.placeholderImage}
            alt={HERO_3D_CONFIG.placeholderAlt}
            className="hero-3d__fallback-img"
            decoding="async"
          />
        )}

        <div className="hero-3d__hud-top">
          <span className="hero-3d__status-pill">
            <Box size={13} aria-hidden="true" />
            {!webglReady
              ? 'WebGL Unavailable • Editorial Fallback'
              : modelAvailable
                ? 'Interactive 3D Athlete • Drag to Rotate'
                : probeDone
                  ? HERO_3D_CONFIG.placeholderNotice
                  : 'Initializing 3D Studio...'}
          </span>
        </div>

        <div className="hero-3d__hud-bottom">
          <div
            className="hero-3d__control-group"
            role="group"
            aria-label="Animation state"
          >
            {HERO_3D_CONFIG.animationStates.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`hero-3d__chip ${
                  animationState === item.id ? 'hero-3d__chip--active' : ''
                }`}
                onClick={() => setAnimationState(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {webglReady && (
            <div
              className="hero-3d__camera-row"
              role="group"
              aria-label="3D camera angle"
            >
              <span className="hero-3d__camera-label">
                <Camera size={12} aria-hidden="true" />
                Drag to orbit
              </span>
              <div className="hero-3d__camera-btns">
                {HERO_3D_CONFIG.cameraPresets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    className={`hero-3d__mini-btn ${
                      cameraPreset === preset.id ? 'hero-3d__mini-btn--active' : ''
                    }`}
                    onClick={() => {
                      setCameraPreset(preset.id)
                      setResetTick((n) => n + 1)
                    }}
                  >
                    {preset.label}
                  </button>
                ))}
                <button
                  type="button"
                  className="hero-3d__mini-btn hero-3d__mini-btn--icon"
                  onClick={handleResetView}
                  aria-label="Reset 3D camera"
                  title="Reset camera"
                >
                  <RotateCcw size={12} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
