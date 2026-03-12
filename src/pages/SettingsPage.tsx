import { useTranslation } from 'react-i18next'
import { useSettingsStore } from '@/stores/settingsStore'
import i18n from '@/i18n/index'

export function SettingsPage() {
  const { t } = useTranslation()
  const settings = useSettingsStore()

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'es', label: 'Español' },
  ]

  const handleLanguageChange = (lang: string) => {
    settings.updateSetting('language', lang)
    void i18n.changeLanguage(lang)
  }

  const toggleSwitch = (
    style: React.CSSProperties,
    checked: boolean,
    onChange: () => void,
    label: string,
  ) => (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      style={{
        ...style,
        width: '48px',
        height: '28px',
        borderRadius: '14px',
        background: checked ? 'var(--color-accent-2)' : 'var(--color-surface-2)',
        border: 'none',
        position: 'relative',
        cursor: 'pointer',
        transition: 'background var(--transition-base)',
        flexShrink: 0,
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: '3px',
          left: checked ? '23px' : '3px',
          width: '22px',
          height: '22px',
          borderRadius: '50%',
          background: '#fff',
          transition: 'left var(--transition-base)',
          boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
        }}
      />
    </button>
  )

  return (
    <div
      style={{
        height: '100%',
        overflowY: 'auto',
        padding: '24px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
      }}
    >
      <h1 style={{ fontSize: '24px', fontWeight: 800 }}>{t('app.settings')}</h1>

      <section>
        <h2 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          {t('app.language')}
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 16px',
                background: settings.language === lang.code ? 'var(--color-surface-2)' : 'transparent',
                color: 'var(--color-text)',
                border: 'none',
                cursor: 'pointer',
                fontSize: '15px',
              }}
              aria-pressed={settings.language === lang.code}
            >
              {lang.label}
              {settings.language === lang.code && (
                <span style={{ color: 'var(--color-accent-2)' }}>✓</span>
              )}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Accessibility
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          {[
            { key: 'highContrast' as const, label: t('app.highContrast') },
            { key: 'reducedMotion' as const, label: t('app.reducedMotion') },
            { key: 'soundEnabled' as const, label: t('app.soundEnabled') },
            { key: 'lowQualityMode' as const, label: 'Low Quality Mode' },
          ].map((setting) => (
            <div
              key={setting.key}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 16px',
                borderTop: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <span style={{ fontSize: '15px' }}>{setting.label}</span>
              {toggleSwitch(
                {},
                settings[setting.key],
                () => settings.updateSetting(setting.key, !settings[setting.key]),
                setting.label,
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
