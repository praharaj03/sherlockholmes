'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'

export function ScrollReveal({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let cancelled = false
    let context: { revert: () => void } | undefined

    const animate = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ])
      if (cancelled) return

      gsap.registerPlugin(ScrollTrigger)
      context = gsap.context(() => {
        const targets = gsap.utils.toArray<HTMLElement>('[data-reveal]', root)
        targets.forEach(target => {
          gsap.fromTo(
            target,
            { autoAlpha: 0, y: 26 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.72,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: target,
                start: 'top 88%',
                once: true,
              },
            },
          )
        })
      }, root)
    }

    void animate()
    return () => {
      cancelled = true
      context?.revert()
    }
  }, [pathname])

  return <div ref={rootRef} className="scroll-reveal-root">{children}</div>
}
