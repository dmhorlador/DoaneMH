'use client'

import { useEffect, useState } from 'react'

const links = [
  { href: 'about',      label: 'About' },
  { href: 'skills',     label: 'Skills' },
  { href: 'projects',       label: 'Projects' },
  { href: 'certifications', label: 'Certifications' },
  { href: 'experience', label: 'Experience' },
  { href: 'contact',    label: 'Contact' },
]

export default function Navbar() {
  const [scrolled,       setScrolled]       = useState(false)
  const [activeSection,  setActiveSection]  = useState('')
  const [menuOpen,       setMenuOpen]       = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const current = links.find(({ href }) => {
        const el = document.getElementById(href)
        if (!el) return false
        const r = el.getBoundingClientRect()
        return r.top <= 120 && r.bottom >= 120
      })
      setActiveSection(current?.href ?? '')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        padding: scrolled ? '14px 0' : '22px 0',
        background: scrolled
          ? 'rgba(5,5,15,0.80)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-baseline gap-1 select-none"
        >
          <span
            className="font-display text-xl font-700 tracking-tight text-white group-hover:text-white transition-colors"
            style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.03em' }}
          >
            DMH
          </span>
          <span className="gradient-text font-display text-xl font-700" style={{ fontFamily: 'var(--font-display)' }}>
            .
          </span>
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            dev
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-9">
          {links.map(({ href, label }) => (
            <button
              key={href}
              onClick={() => scrollTo(href)}
              className={`nav-link ${activeSection === href ? 'active' : ''}`}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => scrollTo('contact')}
            className="btn-primary"
            style={{ padding: '0.5rem 1.35rem', fontSize: '0.7rem' }}
          >
            Hire Me
          </button>
        </div>

        {/* Mobile burger */}
        <button
          onClick={() => setMenuOpen(o => !o)}
          className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8"
          aria-label="Toggle menu"
        >
          {[0,1,2].map(i => (
            <span
              key={i}
              className="block h-[1.5px] bg-white transition-all duration-300 origin-center"
              style={{
                width: i === 1 ? (menuOpen ? '100%' : '60%') : '100%',
                transform: menuOpen
                  ? i === 0 ? 'rotate(45deg) translateY(6.5px)'
                  : i === 2 ? 'rotate(-45deg) translateY(-6.5px)'
                  : 'scaleX(0)'
                  : 'none',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-400"
        style={{ maxHeight: menuOpen ? '320px' : '0' }}
      >
        <div className="px-6 pt-4 pb-6 flex flex-col gap-5" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          {links.map(({ href, label }) => (
            <button
              key={href}
              onClick={() => scrollTo(href)}
              className={`nav-link text-left w-fit ${activeSection === href ? 'active' : ''}`}
            >
              {label}
            </button>
          ))}
          <button onClick={() => scrollTo('contact')} className="btn-primary w-fit">
            Hire Me
          </button>
        </div>
      </div>
    </nav>
  )
}
