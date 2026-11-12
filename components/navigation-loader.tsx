'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

const MINIMUM_VISIBLE_MS = 260
const EXIT_DURATION_MS = 170
const FALLBACK_DURATION_MS = 2400

type LoaderState = 'hidden' | 'visible' | 'leaving'

export function NavigationLoader() {
  const pathname = usePathname()
  const [state, setState] = useState<LoaderState>('hidden')
  const pendingNavigation = useRef(false)
  const startedAt = useRef(0)
  const lastPathname = useRef(pathname)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearTimer = useCallback(() => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = null
  }, [])

  const finishTransition = useCallback(() => {
    clearTimer()
    pendingNavigation.current = false
    const remaining = Math.max(0, MINIMUM_VISIBLE_MS - (performance.now() - startedAt.current))

    timer.current = setTimeout(() => {
      setState('leaving')
      timer.current = setTimeout(() => {
        setState('hidden')
        timer.current = null
      }, EXIT_DURATION_MS)
    }, remaining)
  }, [clearTimer])

  useEffect(() => {
    const beginTransition = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (!(event.target instanceof Element)) return

      const anchor = event.target.closest<HTMLAnchorElement>('a[href]')
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download') || anchor.hasAttribute('data-no-loader')) return

      const destination = new URL(anchor.href, window.location.href)
      if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return

      clearTimer()
      pendingNavigation.current = true
      startedAt.current = performance.now()
      setState('visible')
      timer.current = setTimeout(finishTransition, FALLBACK_DURATION_MS)
    }

    const beginHistoryTransition = () => {
      clearTimer()
      pendingNavigation.current = true
      startedAt.current = performance.now()
      setState('visible')
      timer.current = setTimeout(finishTransition, FALLBACK_DURATION_MS)
    }

    document.addEventListener('click', beginTransition, true)
    window.addEventListener('popstate', beginHistoryTransition)
    return () => {
      document.removeEventListener('click', beginTransition, true)
      window.removeEventListener('popstate', beginHistoryTransition)
      clearTimer()
    }
  }, [clearTimer, finishTransition])

  useEffect(() => {
    if (lastPathname.current === pathname) return
    lastPathname.current = pathname
    if (pendingNavigation.current) {
      if (document.scrollingElement) document.scrollingElement.scrollTop = 0
      finishTransition()
    }
  }, [pathname, finishTransition])

  if (state === 'hidden') return null

  return (
    <div className={`navigation-loader${state === 'leaving' ? ' is-leaving' : ''}`} role="status" aria-live="polite" aria-atomic="true">
      <span className="navigation-loader-mark" aria-hidden="true">SH</span>
      <span className="navigation-loader-name">THE SHERLOCK HOLMES ARCHIVE</span>
      <span className="navigation-loader-caption">Opening the case file</span>
      <span className="navigation-loader-rule" aria-hidden="true" />
    </div>
  )
}
