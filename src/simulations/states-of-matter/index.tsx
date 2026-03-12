import { useState, useCallback, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useTranslation } from 'react-i18next'
import * as THREE from 'three'
import { SimulationContainer } from '@/components/layout/SimulationContainer'
import { Slider } from '@/components/ui/Slider'
import { ARIALive } from '@/components/accessibility/ARIALive'
import { ParticleField } from './components/ParticleField'
import {
  createInitialMatterState,
  type MatterState,
} from './model/ParticleSystem'

const containerGeometry = new THREE.BoxGeometry(10, 7.5, 0.1)

export default function StatesOfMatter() {
  const { t } = useTranslation()
  const [temperature, setTemperature] = useState(20)
  const [isPlaying, setIsPlaying] = useState(true)
  const [announcement, setAnnouncement] = useState('')

  const stateRef = useRef<MatterState>({ ...createInitialMatterState(), temperature })

  const handleTemperatureChange = useCallback((val: number) => {
    setTemperature(val)
    stateRef.current = { ...stateRef.current, temperature: val }
    const phase = val < 0 ? t('matter.solid') : val < 100 ? t('matter.liquid') : t('matter.gas')
    setAnnouncement(`${t('matter.temperature')}: ${val}°C. ${t('matter.phase')}: ${phase}`)
  }, [t])

  const handleReset = useCallback(() => {
    const initialState = createInitialMatterState()
    stateRef.current = initialState
    setTemperature(initialState.temperature)
    setAnnouncement('States of matter reset')
  }, [])

  const currentPhase = temperature < 0 ? t('matter.solid') : temperature < 100 ? t('matter.liquid') : t('matter.gas')
  const phaseColor = temperature < 0 ? '#a78bfa' : temperature < 100 ? '#4ecdc4' : '#ff6b6b'

  const controls = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>{t('matter.phase')}:</span>
        <span style={{ fontSize: '14px', fontWeight: 700, color: phaseColor }}>{currentPhase}</span>
      </div>
      <Slider
        label={t('matter.temperature')}
        value={temperature}
        min={-50}
        max={200}
        unit="°C"
        onChange={handleTemperatureChange}
      />
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          onClick={() => setIsPlaying((v) => !v)}
          style={{
            flex: 1,
            padding: '10px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--color-surface-2)',
            color: 'var(--color-text)',
            border: 'none',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 600,
          }}
          aria-label={isPlaying ? t('app.pause') : t('app.play')}
        >
          {isPlaying ? `⏸ ${t('app.pause')}` : `▶ ${t('app.play')}`}
        </button>
      </div>
    </div>
  )

  return (
    <SimulationContainer
      title={t('simulations.statesOfMatter.title')}
      onReset={handleReset}
      controls={controls}
    >
      <ARIALive message={announcement} />

      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 1.5]}
        aria-label={`States of matter: ${currentPhase} at ${temperature}°C`}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />

        <mesh>
          <boxGeometry args={[10, 7.5, 0.1]} />
          <meshStandardMaterial color="#0a0a1a" transparent opacity={0.5} />
        </mesh>

        <lineSegments>
          <edgesGeometry args={[containerGeometry]} />
          <lineBasicMaterial color="#334155" />
        </lineSegments>

        <ParticleField stateRef={stateRef} isPlaying={isPlaying} />

        <OrbitControls enablePan={false} minDistance={5} maxDistance={14} enableDamping dampingFactor={0.08} />
      </Canvas>
    </SimulationContainer>
  )
}
