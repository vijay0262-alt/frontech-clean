'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

export default function PhoneCallConversion() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target?.closest('a[href^="tel:"]')) return
      const gtag =
        window.gtag ??
        ((...args: unknown[]) => {
          window.dataLayer = window.dataLayer || []
          window.dataLayer.push(args)
        })
      gtag('event', 'conversion', {
        send_to: 'AW-18513655727/yw6QCNWvlJ8dEK_v__tE',
      })
      gtag('event', 'conversion', {
        send_to: 'AW-18513655727/eaE8CJ7vlbIdEK_v__tE',
      })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
