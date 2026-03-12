import { useEffect, useRef } from 'react'

interface ARIALiveProps {
  message: string
  politeness?: 'polite' | 'assertive'
}

export function ARIALive({ message, politeness = 'polite' }: ARIALiveProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current && message) {
      ref.current.textContent = ''
      requestAnimationFrame(() => {
        if (ref.current) ref.current.textContent = message
      })
    }
  }, [message])

  return (
    <div
      ref={ref}
      aria-live={politeness}
      aria-atomic="true"
      className="sr-only"
    />
  )
}
