import { type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAppStore } from '@/stores/appStore'

interface NavItem {
  path: string
  labelKey: string
  icon: string
}

const NAV_ITEMS: NavItem[] = [
  { path: '/', labelKey: 'nav.home', icon: '🏠' },
  { path: '/simulations', labelKey: 'nav.simulations', icon: '🔬' },
  { path: '/settings', labelKey: 'nav.settings', icon: '⚙️' },
]

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const { t } = useTranslation()
  const location = useLocation()
  const { isOnline } = useAppStore()

  const isActiveSimulation = location.pathname.startsWith('/simulation/')

  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--color-bg)',
      }}
    >
      {!isOnline && (
        <div
          role="status"
          aria-live="polite"
          style={{
            background: 'var(--color-warning)',
            color: '#1a1a2e',
            textAlign: 'center',
            padding: '6px 16px',
            fontSize: '13px',
            fontWeight: 600,
          }}
        >
          {t('app.offline')}
        </div>
      )}

      <main
        style={{ flex: 1, overflow: 'hidden', position: 'relative' }}
        id="main-content"
      >
        {children}
      </main>

      {!isActiveSimulation && (
        <nav
          aria-label={t('nav.home')}
          style={{
            display: 'flex',
            background: 'var(--color-surface)',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            paddingBottom: 'env(safe-area-inset-bottom)',
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.path === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={isActive ? 'page' : undefined}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  padding: '10px 8px',
                  textDecoration: 'none',
                  color: isActive ? 'var(--color-accent-2)' : 'var(--color-text-muted)',
                  fontSize: '11px',
                  fontWeight: 600,
                  transition: 'color var(--transition-fast)',
                  minHeight: 'var(--touch-target)',
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                <span style={{ fontSize: '20px' }} aria-hidden="true">
                  {item.icon}
                </span>
                {t(item.labelKey)}
              </Link>
            )
          })}
        </nav>
      )}
    </div>
  )
}
