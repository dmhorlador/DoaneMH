'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { FiArrowDownRight, FiBriefcase, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const roles = ['Web Developer', 'Mobile Developer', 'Junior IT Programmer', 'Open for Opportunities']

export default function Hero() {
  const [text, setText] = useState('')
  const [roleIdx, setRoleIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    if (!mounted) return
    const role = roles[roleIdx]
    if (!deleting && text === role) {
      const t = setTimeout(() => setDeleting(true), 2400)
      return () => clearTimeout(t)
    }
    if (deleting && text === '') {
      setDeleting(false)
      setRoleIdx(i => (i + 1) % roles.length)
      return
    }
    const t = setTimeout(
      () => setText(deleting ? role.slice(0, text.length - 1) : role.slice(0, text.length + 1)),
      deleting ? 38 : 68
    )
    return () => clearTimeout(t)
  }, [text, deleting, roleIdx, mounted])

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const socials = [
    { icon: FiGithub,   href: 'https://github.com/dmhorlador',          label: 'GitHub' },
    { icon: FiLinkedin, href: 'https://linkedin.com/in/doane-marie-horlador-0373a6280',      label: 'LinkedIn' },
    { icon: FiMail,     href: 'mailto:horlador.doanemarie@gmail.com',                   label: 'Email' },
  ]

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'var(--bg)' }}
    >
      {/* Grid texture */}
      <div className="absolute inset-0 bg-grid-fine pointer-events-none" />

      {/* Radial pink atmosphere */}
      <div className="absolute pointer-events-none" style={{
        top: '45%', left: '34%', transform: 'translate(-50%,-50%)',
        width: '860px', height: '580px',
        background: 'radial-gradient(ellipse, rgba(255,45,135,0.09) 0%, transparent 68%)',
      }} />
      <div className="absolute pointer-events-none" style={{
        top: '-100px', right: '-60px', width: '440px', height: '440px',
        background: 'radial-gradient(circle, rgba(255,45,135,0.06) 0%, transparent 70%)',
        filter: 'blur(60px)',
      }} />
      <div className="absolute pointer-events-none" style={{
        bottom: '-40px', left: '-40px', width: '320px', height: '320px',
        background: 'radial-gradient(circle, rgba(255,45,135,0.04) 0%, transparent 70%)',
        filter: 'blur(60px)',
      }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full pt-28 pb-20">
        <div className="grid lg:grid-cols-[1fr_360px] gap-16 items-center">

          {/* ── LEFT ── */}
          <div>

            {/* Status pill */}
            <div className="inline-flex items-center gap-2.5 mb-8 rounded-full px-4 py-2" style={{
              background: 'rgba(52,211,153,0.08)',
              border: '1px solid rgba(52,211,153,0.22)',
            }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#34d399', boxShadow: '0 0 6px #34d399' }} />
              <span className="font-mono text-xs" style={{ color: '#34d399', letterSpacing: '0.16em' }}>
                AVAILABLE FOR WORK &amp; COLLABORATIONS
              </span>
            </div>

            {/* Name */}
            <div className="mb-3">
              <h1 className="text-display-xl text-white leading-none select-none">
                Doane Marie<br />
                <span className="gradient-text glow-text">Horlador</span>
              </h1>
            </div>

            {/* Static professional tagline */}
            <p className="mb-5 font-body text-sm tracking-wide" style={{
              color: 'var(--text-secondary)',
              borderLeft: '2px solid var(--pink)',
              paddingLeft: '12px',
              lineHeight: '1.5',
            }}>
              Junior IT Programmer&nbsp;|&nbsp;Web &amp; Mobile Developer&nbsp;|&nbsp;Open for Opportunities
            </p>

            {/* Typewriter animated role */}
            <div className="flex items-center gap-3 mb-7 h-8">
              <div className="w-5 h-[1px]" style={{ background: 'var(--pink)' }} />
              <span className="font-mono" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontFamily: 'var(--font-mono)' }}>
                {text}<span className="typewriter-cursor" />
              </span>
            </div>

            {/* Bio */}
            <p className="text-base leading-relaxed mb-6 max-w-[480px]" style={{ color: 'var(--text-secondary)' }}>
              I&apos;m a junior IT programmer who is passionate about building{' '}
              <span style={{ color: 'var(--text-primary)' }}>web applications and mobile apps</span>.
              I focus on writing clean, functional code and continuously improving my skills through real-world projects.
            </p>

            {/* Open-for-work callout card */}
            <div className="mb-10 rounded-xl px-5 py-4 flex items-start gap-3" style={{
              background: 'rgba(255,45,135,0.06)',
              border: '1px solid rgba(255,45,135,0.18)',
            }}>
              <FiBriefcase size={16} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--pink)' }} />
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                I am a new IT Programmer who is continuously learning and improving my skills.{' '}
                <span style={{ color: 'var(--text-primary)' }}>
                  I am open to opportunities and negotiation for projects, collaborations, and work.
                </span>
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <button onClick={() => scrollTo('projects')} className="btn-primary">
                View My Projects
                <FiArrowDownRight size={14} />
              </button>
              <button onClick={() => scrollTo('contact')} className="btn-outline">
                Let&apos;s Talk
              </button>
            </div>

            {/* Social row */}
            <div className="flex items-center gap-5">
              <span className="font-mono text-[0.62rem] tracking-[0.2em] uppercase" style={{ color: 'var(--text-muted)' }}>
                Connect
              </span>
              <div className="w-7 h-[1px]" style={{ background: 'var(--border-mid)' }} />
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                    style={{
                      width: '37px', height: '37px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      borderRadius: '8px', background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-muted)',
                      transition: 'color 0.2s, border-color 0.2s, background 0.2s',
                    }}
                    onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color='var(--pink-bright)'; el.style.borderColor='rgba(255,45,135,0.35)'; el.style.background='rgba(255,45,135,0.07)' }}
                    onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color='var(--text-muted)'; el.style.borderColor='rgba(255,255,255,0.08)'; el.style.background='rgba(255,255,255,0.04)' }}
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT: portrait card ── */}
          <div className="hidden lg:flex flex-col items-center gap-5">
            <div className="relative w-64 h-72 rounded-2xl overflow-hidden" style={{
              background: 'linear-gradient(135deg, rgba(255,45,135,0.10) 0%, rgba(255,255,255,0.02) 100%)',
              border: '1px solid rgba(255,45,135,0.22)',
              boxShadow: '0 28px 70px rgba(0,0,0,0.55), 0 0 50px rgba(255,45,135,0.07)',
              animation: 'float-slow 7s ease-in-out infinite',
            }}>
              <Image
                src="/images/doane.png"
                alt="Doane Marie portrait"
                fill
                sizes="(min-width: 1024px) 256px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-grid-fine opacity-25" />
              {/* <div className="absolute top-4 left-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{
                  background: 'linear-gradient(135deg, rgba(255,45,135,0.22), rgba(255,45,135,0.04))',
                  border: '1px solid rgba(255,45,135,0.28)',
                  boxShadow: '0 0 28px rgba(255,45,135,0.14)',
                }}>
                  <span className="text-xl font-bold gradient-text" style={{ fontFamily: 'var(--font-display)' }}>AR</span>
                </div>
                <div className="text-white text-xs font-mono" style={{ letterSpacing: '0.08em' }}>
                  <p>Doane Marie</p>
                  <p className="mt-1 opacity-70">Web & Mobile Developer</p>
                </div>
              </div> */}
              <div className="absolute top-0 right-0 w-20 h-20 pointer-events-none" style={{
                background: 'radial-gradient(circle at top right, rgba(255,45,135,0.12), transparent 70%)',
              }} />
            </div>

            {/* Stat row */}
            <div className="flex gap-2.5 w-full">
              {[{ value: '7+', label: 'Projects' }, { value: '1', label: 'Year' }, { value: '10+', label: 'Skills' }].map(({ value, label }) => (
                <div key={label} className="flex-1 text-center rounded-xl py-3" style={{
                  background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.065)',
                }}>
                  <p className="gradient-text-static font-display font-bold" style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>{value}</p>
                  <p className="font-mono text-[0.58rem] mt-0.5 uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{label}</p>
                </div>
              ))}
            </div>

            {/* Open-to-work badge */}
            <div className="w-full rounded-xl px-4 py-3 flex items-center gap-2.5" style={{
              background: 'rgba(255,45,135,0.06)', border: '1px solid rgba(255,45,135,0.16)',
            }}>
              <FiBriefcase size={14} style={{ color: 'var(--pink)', flexShrink: 0 }} />
              <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                Open for job opportunities &amp; project negotiations
              </p>
            </div>
          </div>
        </div>

        {/* Scroll nudge */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => scrollTo('about')} style={{ opacity: 0.4 }}>
          <span className="font-mono text-[0.58rem] tracking-[0.25em] uppercase" style={{ color: 'var(--text-muted)' }}>Scroll</span>
          <div className="w-[1px] h-9" style={{ background: 'linear-gradient(180deg, var(--pink), transparent)' }} />
        </div>
      </div>
    </section>
  )
}
