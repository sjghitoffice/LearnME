import { useState, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { useTranslation } from 'react-i18next'
import { SimulationContainer } from '@/components/layout/SimulationContainer'
import { Button } from '@/components/ui/Button'
import { ARIALive } from '@/components/accessibility/ARIALive'
import { Nucleus } from './components/Nucleus'
import { ElectronShells } from './components/ElectronShells'
import { ElementDisplay } from './components/ElementDisplay'
import { ParticleBucket } from './components/ParticleBucket'
import {
  createInitialAtomState,
  addParticle,
  removeParticle,
  getElementInfo,
  type ParticleKind,
} from './model/AtomModel'

export default function BuildAnAtom() {
  const { t } = useTranslation()
  const [atomState, setAtomState] = useState(createInitialAtomState)
  const [announcement, setAnnouncement] = useState('')

  const elementInfo = getElementInfo(atomState)

  const handleAdd = useCallback((kind: ParticleKind) => {
    setAtomState((prev) => {
      const next = addParticle(prev, kind)
      const info = getElementInfo(next)
      setAnnouncement(`Added ${kind}. ${info.name}, charge ${info.charge}`)
      return next
    })
  }, [])

  const handleRemove = useCallback((kind: ParticleKind) => {
    setAtomState((prev) => {
      const next = removeParticle(prev, kind)
      const info = getElementInfo(next)
      setAnnouncement(`Removed ${kind}. ${info.name}, charge ${info.charge}`)
      return next
    })
  }, [])

  const handleReset = useCallback(() => {
    setAtomState(createInitialAtomState())
    setAnnouncement('Atom reset')
  }, [])

  const controls = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <ParticleBucket
        onAdd={handleAdd}
        protons={atomState.protons}
        neutrons={atomState.neutrons}
        electrons={atomState.electrons}
      />
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
        {(['proton', 'neutron', 'electron'] as ParticleKind[]).map((kind) => (
          <Button
            key={kind}
            variant="secondary"
            size="sm"
            onClick={() => handleRemove(kind)}
            disabled={atomState[`${kind}s` as keyof typeof atomState] === 0}
            aria-label={`${t('atom.tapToRemove')} ${t(`atom.${kind}`)}`}
          >
            − {t(`atom.${kind}`)}
          </Button>
        ))}
      </div>
    </div>
  )

  return (
    <SimulationContainer
      title={t('simulations.buildAnAtom.title')}
      onReset={handleReset}
      controls={controls}
    >
      <ARIALive message={announcement} />

      <div
        style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          zIndex: 5,
        }}
      >
        <ElementDisplay info={elementInfo} />
      </div>

      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 1.5]}
        style={{ background: 'transparent' }}
        aria-label={`Atom model: ${elementInfo.name}`}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Environment preset="city" />

        <Nucleus
          protons={atomState.protons}
          neutrons={atomState.neutrons}
          isStable={elementInfo.isStable}
        />
        <ElectronShells electrons={atomState.electrons} />

        <OrbitControls
          enablePan={false}
          minDistance={4}
          maxDistance={14}
          enableDamping
          dampingFactor={0.08}
        />
      </Canvas>
    </SimulationContainer>
  )
}
