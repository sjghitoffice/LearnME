import { useTranslation } from 'react-i18next'
import type { ElementInfo } from '../model/AtomModel'

interface ElementDisplayProps {
  info: ElementInfo
}

export function ElementDisplay({ info }: ElementDisplayProps) {
  const { t } = useTranslation()
  const chargeStr = info.charge === 0 ? '0' : info.charge > 0 ? `+${info.charge}` : `${info.charge}`
  const isIon = info.charge !== 0

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        padding: '12px',
        background: 'rgba(22,33,62,0.9)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid rgba(255,255,255,0.1)',
        minWidth: '140px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <span
          style={{
            fontSize: '32px',
            fontWeight: 800,
            color: info.atomicNumber > 0 ? 'var(--color-accent-2)' : 'var(--color-text-muted)',
          }}
        >
          {info.symbol}
        </span>
        <div style={{ textAlign: 'right' }}>
          <div
            style={{
              fontSize: '11px',
              fontWeight: 700,
              padding: '2px 8px',
              borderRadius: '999px',
              background: info.isStable ? '#6bcb7722' : '#ef233c22',
              color: info.isStable ? '#6bcb77' : '#ef233c',
              border: `1px solid ${info.isStable ? '#6bcb7744' : '#ef233c44'}`,
            }}
          >
            {info.atomicNumber > 0
              ? info.isStable ? t('atom.stable') : t('atom.unstable')
              : '—'}
          </div>
          {isIon && (
            <div
              style={{
                fontSize: '11px',
                marginTop: '4px',
                color: 'var(--color-warning)',
              }}
            >
              {t('atom.ion')}
            </div>
          )}
        </div>
      </div>

      {info.atomicNumber > 0 && (
        <div
          style={{
            fontSize: '13px',
            fontWeight: 600,
            color: 'var(--color-text)',
          }}
        >
          {t(`atom.${info.name}`)}
        </div>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '6px',
          fontSize: '12px',
        }}
      >
        <div style={{ color: 'var(--color-text-muted)' }}>
          {t('atom.massNumber')}:{' '}
          <span style={{ color: 'var(--color-text)', fontWeight: 600 }}>
            {info.massNumber}
          </span>
        </div>
        <div style={{ color: 'var(--color-text-muted)' }}>
          {t('atom.charge')}:{' '}
          <span
            style={{
              color: info.charge === 0 ? 'var(--color-text)' : info.charge > 0 ? '#ff6b6b' : '#6bcb77',
              fontWeight: 600,
            }}
          >
            {chargeStr}
          </span>
        </div>
      </div>
    </div>
  )
}
