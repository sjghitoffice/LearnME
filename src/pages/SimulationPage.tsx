import { lazy, Suspense } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { SimulationId } from '@/types'
import { SIMULATIONS } from '@/simulations/registry'

const BuildAnAtom = lazy(() => import('@/simulations/build-an-atom/index'))
const CircuitBuilder = lazy(() => import('@/simulations/circuit-builder/index'))
const StatesOfMatter = lazy(() => import('@/simulations/states-of-matter/index'))
const WaveOnString = lazy(() => import('@/simulations/wave-on-string/index'))

const SIMULATION_MAP: Record<SimulationId, React.LazyExoticComponent<() => React.ReactElement>> = {
  'build-an-atom': BuildAnAtom,
  'circuit-builder': CircuitBuilder,
  'states-of-matter': StatesOfMatter,
  'wave-on-string': WaveOnString,
}

function SimulationFallback() {
  const { t } = useTranslation()
  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
        color: 'var(--color-text-muted)',
      }}
    >
      <div
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          border: '3px solid var(--color-accent-2)',
          borderTopColor: 'transparent',
          animation: 'spin 0.8s linear infinite',
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <p>{t('app.loading')}</p>
    </div>
  )
}

export function SimulationPage() {
  const { id } = useParams<{ id: string }>()
  const isValid = SIMULATIONS.some((s) => s.id === id)

  if (!isValid || !id) {
    return <Navigate to="/simulations" replace />
  }

  const SimulationComponent = SIMULATION_MAP[id as SimulationId]

  return (
    <Suspense fallback={<SimulationFallback />}>
      <SimulationComponent />
    </Suspense>
  )
}
