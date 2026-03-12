import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { SIMULATIONS } from '@/simulations/registry'
import { Badge } from '@/components/ui/Badge'

export function SimulationsPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <div
      style={{
        height: '100%',
        overflowY: 'auto',
        padding: '24px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}
    >
      <h1 style={{ fontSize: '24px', fontWeight: 800 }}>
        {t('home.pickSimulation')}
      </h1>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        {SIMULATIONS.map((sim) => (
          <button
            key={sim.id}
            onClick={() => navigate(`/simulation/${sim.id}`)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              background: 'var(--color-surface)',
              border: `1px solid ${sim.color}33`,
              borderRadius: 'var(--radius-md)',
              padding: '16px',
              textAlign: 'left',
              cursor: 'pointer',
              color: 'var(--color-text)',
              borderLeft: `4px solid ${sim.color}`,
            }}
            aria-label={`${t(sim.titleKey)}: ${t(sim.descriptionKey)}`}
          >
            <span style={{ fontSize: '32px', flexShrink: 0 }}>{sim.icon}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ fontSize: '16px', fontWeight: 700 }}>{t(sim.titleKey)}</span>
                <Badge color={sim.color}>{t(sim.categoryKey)}</Badge>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: 1.4 }}>
                {t(sim.descriptionKey)}
              </p>
            </div>
            <span style={{ color: 'var(--color-text-muted)', flexShrink: 0 }}>›</span>
          </button>
        ))}
      </div>
    </div>
  )
}
