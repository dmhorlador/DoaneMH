'use client'

import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const navItems = ['About', 'Skills', 'Projects', 'Certifications', 'Experience', 'Contact']

export default function Footer() {
  const year = new Date().getFullYear()
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative z-10" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{
        background: 'linear-gradient(90deg, transparent 0%, rgba(255,45,135,0.28) 40%, rgba(255,45,135,0.28) 60%, transparent 100%)',
      }} />

      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          <div>
            <div className="mb-3 cursor-pointer select-none" onClick={scrollTop}>
              <span className="font-display text-2xl font-bold tracking-tight text-white" style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.03em' }}>DMH</span>
              <span className="gradient-text font-display text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>.</span>
              <span className="font-mono text-sm" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>dev</span>
            </div>
            <p className="text-sm max-w-xs leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
              Junior IT Programmer based in the Philippines. Building web and mobile apps. Open for opportunities and project negotiations.
            </p>
            <p className="font-mono text-xs" style={{ color: 'rgba(255,45,135,0.6)', letterSpacing: '0.05em' }}>
              Junior IT Programmer | Open for Opportunities and Negotiation
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-6">
            <nav className="flex flex-wrap gap-5">
              {navItems.map(item => (
                <button key={item}
                  onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                  className="font-mono text-xs uppercase tracking-widest transition-colors duration-200"
                  style={{ color: 'var(--text-muted)', letterSpacing: '0.13em' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--pink-bright)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)' }}
                >
                  {item}
                </button>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              {[
                { icon: FiGithub,   href: 'https://github.com/dmhorlador',         label: 'GitHub' },
                { icon: FiLinkedin, href: 'https://linkedin.com/in/doane-marie-horlador-0373a6280',    label: 'LinkedIn' },
                { icon: FiMail,     href: 'mailto:horlador.doanemarie@gmail.com',                 label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-200"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: 'var(--text-muted)' }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color='var(--pink-bright)'; el.style.borderColor='rgba(255,45,135,0.3)'; el.style.background='rgba(255,45,135,0.08)' }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color='var(--text-muted)'; el.style.borderColor='rgba(255,255,255,0.07)'; el.style.background='rgba(255,255,255,0.04)' }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <p className="font-mono text-xs" style={{ color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
            © {year} Doane Marie I. Horlador — Built with Next.js + Tailwind CSS
          </p>
          <button onClick={scrollTop} className="group flex items-center gap-2 text-xs transition-all duration-200"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--pink-bright)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)' }}
          >
            Back to top
            <span className="w-7 h-7 rounded-md flex items-center justify-center transition-all duration-200 group-hover:-translate-y-1"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <FiArrowUp size={12} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
