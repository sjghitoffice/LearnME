import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { SIMULATIONS } from '@/simulations/registry'
import { Badge } from '@/components/ui/Badge'

export function HomePage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const featured = SIMULATIONS[0]

  return (
    <div
      style={{
        height: '100%',
        overflowY: 'auto',
        padding: '24px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '28px',
      }}
    >
      <div>
        <h1
          style={{
            fontSize: '28px',
            fontWeight: 800,
            background: 'linear-gradient(135deg, var(--color-accent-2), var(--color-accent))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            lineHeight: 1.2,
          }}
        >
          {t('home.welcome')}
        </h1>
        <p
          style={{
            marginTop: '8px',
            color: 'var(--color-text-muted)',
            fontSize: '15px',
            lineHeight: 1.5,
          }}
        >
          {t('home.subtitle')}
        </p>
      </div>

      <section aria-labelledby="featured-heading">
        <h2
          id="featured-heading"
          style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}
        >
          {t('home.featured')}
        </h2>
        <button
          onClick={() => navigate(`/simulation/${featured.id}`)}
          style={{
            width: '100%',
            background: `linear-gradient(135deg, ${featured.color}22, ${featured.color}44)`,
            border: `1px solid ${featured.color}44`,
            borderRadius: 'var(--radius-lg)',
            padding: '24px',
            textAlign: 'left',
            cursor: 'pointer',
            color: 'var(--color-text)',
          }}
          aria-label={`${t(featured.titleKey)} - ${t(featured.descriptionKey)}`}
        >
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>{featured.icon}</div>
          <Badge color={featured.color}>{t(featured.categoryKey)}</Badge>
          <h3 style={{ fontSize: '22px', fontWeight: 700, marginTop: '8px' }}>
            {t(featured.titleKey)}
          </h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', marginTop: '6px', lineHeight: 1.5 }}>
            {t(featured.descriptionKey)}
          </p>
        </button>
      </section>

      <section aria-labelledby="all-sims-heading">
        <h2
          id="all-sims-heading"
          style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}
        >
          {t('home.pickSimulation')}
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px',
          }}
        >
          {SIMULATIONS.slice(1).map((sim) => (
            <button
              key={sim.id}
              onClick={() => navigate(`/simulation/${sim.id}`)}
              style={{
                background: `${sim.color}18`,
                border: `1px solid ${sim.color}33`,
                borderRadius: 'var(--radius-md)',
                padding: '16px',
                textAlign: 'left',
                cursor: 'pointer',
                color: 'var(--color-text)',
                minHeight: '120px',
              }}
              aria-label={`${t(sim.titleKey)} - ${t(sim.descriptionKey)}`}
            >
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>{sim.icon}</div>
              <Badge color={sim.color}>{t(sim.categoryKey)}</Badge>
              <p style={{ fontSize: '14px', fontWeight: 600, marginTop: '6px' }}>
                {t(sim.titleKey)}
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
