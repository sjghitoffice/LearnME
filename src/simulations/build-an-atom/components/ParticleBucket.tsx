import { useTranslation } from 'react-i18next'
import type { ParticleKind } from '../model/AtomModel'

interface ParticleBucketProps {
  onAdd: (kind: ParticleKind) => void
  protons: number
  neutrons: number
  electrons: number
}

const PARTICLES: { kind: ParticleKind; color: string; label: string; countKey: string }[] = [
  { kind: 'proton', color: 'var(--color-proton)', label: 'atom.proton', countKey: 'atom.protons' },
  { kind: 'neutron', color: 'var(--color-neutron)', label: 'atom.neutron', countKey: 'atom.neutrons' },
  { kind: 'electron', color: 'var(--color-electron)', label: 'atom.electron', countKey: 'atom.electrons' },
]

export function ParticleBucket({ onAdd, protons, neutrons, electrons }: ParticleBucketProps) {
  const { t } = useTranslation()
  const counts = { proton: protons, neutron: neutrons, electron: electrons }

  return (
    <div
      style={{
        display: 'flex',
        gap: '10px',
        justifyContent: 'center',
      }}
      role="group"
      aria-label={t('atom.bucket')}
    >
      {PARTICLES.map(({ kind, color, label, countKey }) => (
        <button
          key={kind}
          onClick={() => onAdd(kind)}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
            padding: '12px 16px',
            background: `${color.replace('var(--color-', '').replace(')', '')}11`,
            border: `2px solid ${color}`,
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
            color: 'var(--color-text)',
            minWidth: '80px',
            minHeight: 'var(--touch-target)',
          }}
          aria-label={`${t('atom.dragToAdd')} ${t(label)}`}
        >
          <div
            style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              background: color,
              boxShadow: `0 0 8px ${color}88`,
            }}
          />
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            {t(label)}
          </span>
          <span style={{ fontSize: '18px', fontWeight: 700, color }}>
            {counts[kind]}
          </span>
          <span style={{ fontSize: '10px', color: 'var(--color-text-muted)' }}>
            {t(countKey)}
          </span>
        </button>
      ))}
    </div>
  )
}
