'use client'

import SectionWrapper from '@/components/SectionWrapper'
import { useState } from 'react'
import { FiBriefcase, FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi'

const contactItems = [
  { icon: FiMail,     label: 'Email',    value: 'horlador.doanemarie@gmail.com',            href: 'mailto:horlador.doanemarie@gmail.com',               color: 'var(--pink)' },
  { icon: FiGithub,   label: 'GitHub',   value: 'github.com/dmhorlador',      href: 'https://github.com/dmhorlador',        color: '#e5e7eb' },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/doane-marie-horlador-0373a6280', href: 'https://linkedin.com/in/doane-marie-horlador-0373a6280',   color: '#38bdf8' },
  { icon: FiMapPin,   label: 'Location', value: 'Philippines 🇵🇭',              href: '#',                                     color: '#34d399' },
]

const openTo = [
  'Full-time Employment',
  'Freelance / Contract Work',
  'Project Collaborations',
  'Internship Opportunities',
  'Negotiations on Projects',
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle'|'sending'|'sent'|'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    await new Promise(r => setTimeout(r, 1500))
    setStatus('sent')
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <SectionWrapper id="contact">
      <div className="flex items-center gap-4 mb-20 reveal">
        <span className="label-tag">06 — Contact</span>
        <div className="flex-1 divider-pink" />
      </div>

      <div className="text-center mb-14 reveal">
        <h2 className="font-display mb-4" style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)',
          fontWeight: 700, lineHeight: 1.0, letterSpacing: '-0.03em',
        }}>
          <span style={{ color: 'var(--text-secondary)' }}>Open for work &amp;</span><br />
          <span className="gradient-text">opportunities.</span>
        </h2>
        <p className="text-base max-w-sm mx-auto" style={{ color: 'var(--text-muted)' }}>
          I&apos;m actively looking for my first full-time role and am open to freelance work and project collaborations.
        </p>
      </div>

      <div className="grid lg:grid-cols-1 gap-10 items-start">

        {/* ── LEFT ── */}
        <div className="reveal-left space-y-4">
          {/* Open-to list */}
          <div className="rounded-2xl p-5" style={{
            background: 'rgba(255,45,135,0.05)', border: '1px solid rgba(255,45,135,0.16)',
          }}>
            <div className="flex items-center gap-2 mb-4">
              <FiBriefcase size={14} style={{ color: 'var(--pink)' }} />
              <p className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--pink)' }}>I&apos;m open to</p>
            </div>
            <ul className="space-y-2.5">
              {openTo.map(item => (
                <li key={item} className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: 'var(--pink)' }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {contactItems.map(({ icon: Icon, label, value, href, color }) => (
            <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="flex items-center gap-4 p-4 rounded-xl transition-all duration-250"
              style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background='rgba(255,255,255,0.05)'; el.style.borderColor='rgba(255,255,255,0.12)'; el.style.transform='translateX(4px)' }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background='rgba(255,255,255,0.025)'; el.style.borderColor='rgba(255,255,255,0.07)'; el.style.transform='none' }}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{
                background: `${color}12`, border: `1px solid ${color}24`,
              }}>
                <Icon size={15} style={{ color }} />
              </div>
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-widest mb-0.5" style={{ color: 'var(--text-muted)' }}>{label}</p>
                <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{value}</p>
              </div>
            </a>
          ))}

          <div className="p-4 rounded-xl flex items-center gap-3" style={{
            background: 'rgba(52,211,153,0.05)', border: '1px solid rgba(52,211,153,0.18)',
          }}>
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: '#34d399', boxShadow: '0 0 7px #34d399' }} />
            <div>
              <p className="text-sm font-medium" style={{ color: '#34d399' }}>Currently Available</p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Junior IT Programmer | Open for Opportunities &amp; Negotiation</p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
