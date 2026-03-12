import { useEffect, useCallback } from 'react'
import { useAppStore } from '@/stores/appStore'

export function useXRSession() {
  const { setArSupported, setRenderMode } = useAppStore()

  useEffect(() => {
    async function checkSupport() {
      if ('xr' in navigator && navigator.xr) {
        try {
          const supported = await navigator.xr.isSessionSupported('immersive-ar')
          setArSupported(supported)
        } catch {
          setArSupported(false)
        }
      } else {
        setArSupported(false)
      }
    }
    void checkSupport()
  }, [setArSupported])

  const startARSession = useCallback(async () => {
    if (!('xr' in navigator) || !navigator.xr) return false
    try {
      await navigator.xr.requestSession('immersive-ar', {
        requiredFeatures: ['hit-test'],
        optionalFeatures: ['dom-overlay', 'light-estimation'],
      })
      setRenderMode('ar')
      return true
    } catch {
      return false
    }
  }, [setRenderMode])

  const stopARSession = useCallback(() => {
    setRenderMode('3d')
  }, [setRenderMode])

  return { startARSession, stopARSession }
}
