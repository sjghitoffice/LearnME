import { type ReactNode, useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'
import { ARToggle } from '@/components/AR/ARToggle'
import { useXRSession } from '@/engine/xr/useXRSession'

interface SimulationContainerProps {
  title: string
  children: ReactNode
  onReset?: () => void
  controls?: ReactNode
}

export function SimulationContainer({
  title,
  children,
  onReset,
  controls,
}: SimulationContainerProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { startARSession, stopARSession } = useXRSession()
  const [controlsOpen, setControlsOpen] = useState(true)

  const handleBack = useCallback(() => {
    navigate('/simulations')
  }, [navigate])

  const toggleControls = useCallback(() => {
    setControlsOpen((v) => !v)
  }, [])

  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '10px 16px',
          background: 'rgba(26,26,46,0.9)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          zIndex: 10,
          paddingTop: 'calc(10px + env(safe-area-inset-top))',
        }}
      >
        <Button
          variant="ghost"
          size="sm"
          onClick={handleBack}
          aria-label={t('app.back')}
          style={{ padding: '8px', minWidth: 'var(--touch-target)' }}
        >
          ←
        </Button>
        <h1
          style={{
            flex: 1,
            fontSize: '16px',
            fontWeight: 700,
            color: 'var(--color-text)',
          }}
        >
          {title}
        </h1>
        <ARToggle onEnterAR={() => void startARSession()} onExitAR={stopARSession} />
        {onReset && (
          <Button variant="ghost" size="sm" onClick={onReset} aria-label={t('app.reset')}>
            ↺
          </Button>
        )}
      </header>

      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        {children}
      </div>

      {controls && (
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 10,
            paddingBottom: 'env(safe-area-inset-bottom)',
          }}
        >
          <button
            onClick={toggleControls}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              padding: '8px',
              background: 'rgba(22,33,62,0.9)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              color: 'var(--color-text-muted)',
              fontSize: '13px',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              border: 'none',
              cursor: 'pointer',
            }}
            aria-expanded={controlsOpen}
            aria-controls="sim-controls"
          >
            {controlsOpen ? '▼ Hide Controls' : '▲ Show Controls'}
          </button>
          {controlsOpen && (
            <div
              id="sim-controls"
              style={{
                background: 'rgba(22,33,62,0.95)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                maxHeight: '40vh',
                overflowY: 'auto',
              }}
            >
              {controls}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
