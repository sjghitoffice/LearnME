import { useState, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useTranslation } from 'react-i18next'
import { SimulationContainer } from '@/components/layout/SimulationContainer'
import { Button } from '@/components/ui/Button'
import { ARIALive } from '@/components/accessibility/ARIALive'
import { CircuitScene } from './components/CircuitScene'
import {
  createInitialCircuitState,
  addComponent,
  toggleSwitch,
  resetCircuit,
  type ComponentType,
  type CircuitState,
} from './model/CircuitModel'

export default function CircuitBuilder() {
  const { t } = useTranslation()
  const [circuitState, setCircuitState] = useState<CircuitState>(createInitialCircuitState)
  const [announcement, setAnnouncement] = useState('')

  const handleAdd = useCallback((type: ComponentType) => {
    setCircuitState((prev) => {
      const pos = { x: Math.random() * 4 - 2, y: Math.random() * 2 - 1 }
      const next = addComponent(prev, type, pos)
      setAnnouncement(`Added ${type}. Circuit is ${next.isClosed ? 'closed' : 'open'}.`)
      return next
    })
  }, [])

  const handleToggleSwitch = useCallback(() => {
    setCircuitState((prev) => {
      const next = toggleSwitch(prev)
      setAnnouncement(`Switch ${next.switchClosed ? t('circuit.switchClosed') : t('circuit.switchOpen')}. Circuit ${next.isClosed ? t('circuit.circuitClosed') : t('circuit.circuitOpen')}.`)
      return next
    })
  }, [t])

  const handleReset = useCallback(() => {
    setCircuitState(resetCircuit())
    setAnnouncement('Circuit reset')
  }, [])

  const hasSwitch = circuitState.components.some((c) => c.type === 'switch')

  const controls = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 12px',
          background: 'var(--color-surface-2)',
          borderRadius: 'var(--radius-sm)',
          fontSize: '14px',
        }}
      >
        <span style={{ color: 'var(--color-text-muted)' }}>
          {circuitState.isClosed ? t('circuit.circuitClosed') : t('circuit.circuitOpen')}
        </span>
        <span
          style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            background: circuitState.isClosed ? 'var(--color-success)' : 'var(--color-error)',
            boxShadow: circuitState.isClosed ? '0 0 8px var(--color-success)' : 'none',
          }}
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {[
          { type: 'battery' as ComponentType, label: t('circuit.battery'), icon: '🔋' },
          { type: 'bulb' as ComponentType, label: t('circuit.bulb'), icon: '💡' },
          { type: 'switch' as ComponentType, label: t('circuit.switch'), icon: '🔌' },
          { type: 'wire' as ComponentType, label: t('circuit.wire'), icon: '〰' },
        ].map(({ type, label, icon }) => (
          <Button
            key={type}
            variant="secondary"
            size="sm"
            onClick={() => handleAdd(type)}
            style={{ flex: '1 1 80px' }}
          >
            {icon} {label}
          </Button>
        ))}
      </div>

      {hasSwitch && (
        <Button variant="primary" onClick={handleToggleSwitch} fullWidth>
          {circuitState.switchClosed ? t('circuit.switchOpen') : t('circuit.switchClosed')}
        </Button>
      )}
    </div>
  )

  return (
    <SimulationContainer
      title={t('simulations.circuitBuilder.title')}
      onReset={handleReset}
      controls={controls}
    >
      <ARIALive message={announcement} />

      <Canvas
        camera={{ position: [0, 0, 7], fov: 50 }}
        dpr={[1, 1.5]}
        aria-label={`Circuit: ${circuitState.isClosed ? t('circuit.circuitClosed') : t('circuit.circuitOpen')}`}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />

        <CircuitScene state={circuitState} />

        {circuitState.components.length === 0 && (
          <mesh>
            <planeGeometry args={[8, 6]} />
            <meshStandardMaterial color="#16213e" />
          </mesh>
        )}

        <OrbitControls enablePan={false} minDistance={4} maxDistance={12} enableDamping dampingFactor={0.08} />
      </Canvas>

      {circuitState.components.length === 0 && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            color: 'var(--color-text-muted)',
            pointerEvents: 'none',
          }}
        >
          <div style={{ fontSize: '48px', marginBottom: '8px' }}>⚡</div>
          <p>{t('circuit.dragToPlace')}</p>
        </div>
      )}
    </SimulationContainer>
  )
}
