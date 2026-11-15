'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ArrowRight, Menu, Volume2, VolumeX, X } from 'lucide-react'
import { useArchiveSound } from '@/components/archive-sound'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/works', label: 'Works' },
  { href: '/timeline', label: 'Timeline' },
  { href: '/downloads', label: 'Downloads' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const { soundEnabled, setSoundEnabled, playTune } = useArchiveSound()

  return (
    <header className="topbar site-header">
      <Link href="/" className="brand" onClick={() => { setMenuOpen(false); playTune('navigation') }}>
        <span className="brand-mark">SH</span>
        <span>THE SHERLOCK<br />HOLMES ARCHIVE</span>
      </Link>
      <button
        className="menu-toggle site-menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => { setMenuOpen(value => !value); playTune('action') }}
      >
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav id="site-navigation" className={`nav site-nav${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
        {links.map(link => {
          const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? 'page' : undefined}
              className={active ? 'site-nav-link is-active' : 'site-nav-link'}
              onClick={() => { setMenuOpen(false); playTune('navigation') }}
            >
              {link.label}
            </Link>
          )
        })}
      </nav>
      <div className="site-header-actions">
        <button
          className="sound-toggle"
          type="button"
          aria-label={soundEnabled ? 'Mute archive tunes' : 'Enable archive tunes'}
          aria-pressed={soundEnabled}
          onClick={() => setSoundEnabled(!soundEnabled)}
        >
          {soundEnabled ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
        </button>
        <Link className="nav-cta site-nav-cta" href="/works" onClick={() => playTune('navigation')}>
          Explore the archive <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </header>
  )
}
