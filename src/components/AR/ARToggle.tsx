import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'
import { useAppStore } from '@/stores/appStore'

interface ARToggleProps {
  onEnterAR: () => void
  onExitAR: () => void
}

export function ARToggle({ onEnterAR, onExitAR }: ARToggleProps) {
  const { t } = useTranslation()
  const { renderMode, arSupported } = useAppStore()

  if (!arSupported) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '8px 12px',
          borderRadius: 'var(--radius-md)',
          background: 'rgba(255,255,255,0.08)',
          fontSize: '12px',
          color: 'var(--color-text-muted)',
        }}
        role="status"
      >
        <span aria-hidden="true">📱</span>
        {t('app.arNotAvailable')}
      </div>
    )
  }

  if (renderMode === 'ar') {
    return (
      <Button variant="danger" size="sm" onClick={onExitAR} aria-label={t('app.exitAR')}>
        <span aria-hidden="true">✕</span>
        {t('app.exitAR')}
      </Button>
    )
  }

  return (
    <Button variant="secondary" size="sm" onClick={onEnterAR} aria-label={t('app.enterAR')}>
      <span aria-hidden="true">📷</span>
      {t('app.enterAR')}
    </Button>
  )
}
