import { useState, useCallback, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useTranslation } from 'react-i18next'
import { SimulationContainer } from '@/components/layout/SimulationContainer'
import { Slider } from '@/components/ui/Slider'
import { Button } from '@/components/ui/Button'
import { ARIALive } from '@/components/accessibility/ARIALive'
import { WaveString } from './components/WaveString'
import { createInitialWaveState, type WaveState, type EndMode, type DriveMode } from './model/WaveModel'

export default function WaveOnString() {
  const { t } = useTranslation()
  const stateRef = useRef<WaveState>(createInitialWaveState())
  const [params, setParams] = useState({
    amplitude: 1.0,
    frequency: 1.0,
    tension: 5.0,
    damping: 0.02,
    endMode: 'fixed' as EndMode,
    driveMode: 'oscillate' as DriveMode,
    isPlaying: true,
  })
  const [announcement, setAnnouncement] = useState('')

  const updateParam = useCallback(<K extends keyof typeof params>(key: K, value: typeof params[K]) => {
    setParams((prev) => {
      const next = { ...prev, [key]: value }
      stateRef.current = { ...stateRef.current, [key]: value }
      return next
    })
    setAnnouncement(`${key}: ${String(value)}`)
  }, [])

  const handleReset = useCallback(() => {
    const initial = createInitialWaveState()
    stateRef.current = initial
    setParams({
      amplitude: initial.amplitude,
      frequency: initial.frequency,
      tension: initial.tension,
      damping: initial.damping,
      endMode: initial.endMode,
      driveMode: initial.driveMode,
      isPlaying: initial.isPlaying,
    })
    setAnnouncement('Wave reset')
  }, [])

  const controls = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {(['oscillate', 'pulse', 'manual'] as DriveMode[]).map((mode) => (
          <Button
            key={mode}
            variant={params.driveMode === mode ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => updateParam('driveMode', mode)}
            style={{ flex: '1 1 70px' }}
          >
            {t(`wave.${mode}`)}
          </Button>
        ))}
      </div>

      <Slider
        label={t('wave.amplitude')}
        value={Math.round(params.amplitude * 10)}
        min={1}
        max={20}
        onChange={(v) => updateParam('amplitude', v / 10)}
      />
      <Slider
        label={t('wave.frequency')}
        value={Math.round(params.frequency * 10)}
        min={1}
        max={30}
        onChange={(v) => updateParam('frequency', v / 10)}
      />
      <Slider
        label={t('wave.tension')}
        value={Math.round(params.tension)}
        min={1}
        max={20}
        onChange={(v) => updateParam('tension', v)}
      />
      <Slider
        label={t('wave.damping')}
        value={Math.round(params.damping * 100)}
        min={0}
        max={10}
        onChange={(v) => updateParam('damping', v / 100)}
      />

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {(['fixed', 'loose', 'none'] as EndMode[]).map((mode) => (
          <Button
            key={mode}
            variant={params.endMode === mode ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => updateParam('endMode', mode)}
            style={{ flex: '1 1 60px' }}
          >
            {t(`wave.${mode === 'fixed' ? 'fixedEnd' : mode === 'loose' ? 'looseEnd' : 'noEnd'}`)}
          </Button>
        ))}
      </div>

      <button
        onClick={() => updateParam('isPlaying', !params.isPlaying)}
        style={{
          padding: '10px',
          borderRadius: 'var(--radius-md)',
          background: 'var(--color-surface-2)',
          color: 'var(--color-text)',
          border: 'none',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: 600,
        }}
      >
        {params.isPlaying ? `⏸ ${t('app.pause')}` : `▶ ${t('app.play')}`}
      </button>
    </div>
  )

  return (
    <SimulationContainer
      title={t('simulations.waveOnString.title')}
      onReset={handleReset}
      controls={controls}
    >
      <ARIALive message={announcement} />

      <Canvas
        camera={{ position: [0, 2, 10], fov: 50 }}
        dpr={[1, 1.5]}
        aria-label="Wave on a string simulation"
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />

        <gridHelper args={[20, 20, '#1e293b', '#1e293b']} rotation={[0, 0, 0]} />

        <WaveString stateRef={stateRef} />

        <OrbitControls enablePan={false} minDistance={5} maxDistance={18} enableDamping dampingFactor={0.08} />
      </Canvas>
    </SimulationContainer>
  )
}
