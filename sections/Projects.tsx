'use client'

import SectionWrapper from '@/components/SectionWrapper'
import projectsData from '@/data/projects.json'
import { useState } from 'react'
import { FiArrowUpRight, FiExternalLink, FiGithub } from 'react-icons/fi'

const filters = [
  { id: 'all',       label: 'All' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'mobile',    label: 'Mobile' },
  { id: 'blockchain',label: 'Blockchain' },
  { id: 'command',   label: 'Command Line'}
]

const gradients: Record<string, [string, string]> = {
  fullstack:  ['#ff2d87', '#6d0033'],
  mobile:     ['#6366f1', '#1e1b4b'],
  blockchain: ['#f59e0b', '#78350f'],
  backend:    ['#10b981', '#064e3b'],
  command:    ['#030806', '#b2b6b5']
}

interface Project {
  image: string | undefined
  id: number; title: string; description: string
  technologies: string[]; category: string
  github: string; demo: string; featured: boolean
}

/* ── Featured card — large, 2-column on desktop ── */
function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const [hov, setHov] = useState(false)
  const [ga, gb] = gradients[project.category] ?? ['#ff2d87', '#6d0033']
  const isReversed = index % 2 === 1

  return (
    <div
      className="group grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden"
      style={{
        border: '1px solid rgba(255,255,255,0.08)',
        background: 'rgba(255,255,255,0.02)',
        transition: 'border-color 0.3s, box-shadow 0.4s',
        boxShadow: hov ? '0 28px 60px rgba(0,0,0,0.55), 0 0 35px rgba(255,45,135,0.07)' : '0 4px 24px rgba(0,0,0,0.3)',
        borderColor: hov ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.08)',
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {/* Visual side */}
      <div
        className={`relative h-56 md:h-auto overflow-hidden ${isReversed ? 'md:order-2' : ''}`}
        style={{
          background: `linear-gradient(135deg, ${ga}20, ${gb}50)`,
          minHeight: '220px',
        }}
      >
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: hov ? 0.65 : 0.8, transition: 'opacity 0.4s' }}
        />
        <div className="absolute inset-0 bg-grid-fine opacity-30" />
        {/* Large letter watermark */}
        <div className="absolute inset-0 flex items-center justify-center" style={{
          fontSize: '9rem', fontFamily: 'var(--font-display)', fontWeight: 700,
          color: `${ga}20`, letterSpacing: '-0.04em', userSelect: 'none',
          transform: hov ? 'scale(1.06)' : 'scale(1)',
          transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1)',
        }}>
          {project.title.charAt(0)}
        </div>
        {/* Category pill */}
        <div className="absolute top-4 left-4 font-mono text-[0.6rem] uppercase tracking-widest px-2.5 py-1 rounded-full" style={{
          background: `${ga}22`, border: `1px solid ${ga}40`, color: ga,
          backdropFilter: 'blur(8px)',
        }}>
          {project.category}
        </div>
        {/* Featured badge */}
        <div className="absolute top-4 right-4 font-mono text-[0.6rem] uppercase tracking-widest px-2.5 py-1 rounded-full" style={{
          background: 'rgba(255,45,135,0.15)', border: '1px solid rgba(255,45,135,0.35)',
          color: 'var(--pink)', backdropFilter: 'blur(8px)',
        }}>
          ★ Featured
        </div>

        {/* Hover action buttons */}
        <div className="absolute inset-0 flex items-center justify-center gap-3" style={{
          background: 'rgba(5,5,15,0.82)', opacity: hov ? 1 : 0,
          transition: 'opacity 0.3s', backdropFilter: 'blur(8px)',
        }}>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              className="flex items-center gap-2 text-xs font-mono py-2 px-4 rounded-lg"
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)', color: 'var(--text-primary)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.14)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)' }}
            >
              <FiGithub size={13} /> GitHub
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              className="flex items-center gap-2 text-xs font-mono py-2 px-4 rounded-lg"
              style={{ background: 'var(--pink)', color: '#fff' }}
            >
              <FiExternalLink size={13} /> Live Demo
            </a>
          )}
        </div>
      </div>

      {/* Content side */}
      <div className={`flex flex-col justify-center p-8 ${isReversed ? 'md:order-1' : ''}`}>
        <p className="font-mono text-xs mb-3 uppercase tracking-widest" style={{ color: ga }}>
          // Featured Project
        </p>
        <h3 className="mb-3 leading-tight" style={{
          fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)',
        }}>
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.technologies.map(t => (
            <span key={t} className="tech-tag">{t}</span>
          ))}
        </div>
        <div className="flex gap-3">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono transition-colors"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--pink-bright)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)' }}
            >
              <FiGithub size={13} /> View Code
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono transition-colors"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--pink-bright)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)' }}
            >
              <FiExternalLink size={13} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── Small grid card ── */
function GridCard({ project, index }: { project: Project; index: number }) {
  const [hov, setHov] = useState(false)
  const [ga, gb] = gradients[project.category] ?? ['#ff2d87', '#6d0033']

  return (
    <div
      className="group relative rounded-2xl overflow-hidden"
      style={{
        background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)',
        transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s, border-color 0.3s',
        transform: hov ? 'translateY(-7px)' : 'none',
        boxShadow: hov ? '0 28px 60px rgba(0,0,0,0.5), 0 0 30px rgba(255,45,135,0.06)' : '0 4px 16px rgba(0,0,0,0.25)',
        borderColor: hov ? 'rgba(255,255,255,0.13)' : 'rgba(255,255,255,0.07)',
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {/* Visual header */}
      <div className="relative h-36 overflow-hidden" style={{ background: `linear-gradient(135deg, ${ga}18, ${gb}40)` }}>
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: hov ? 0.75 : 0.9, transition: 'opacity 0.4s' }}
        />
        <div className="absolute inset-0 bg-grid-fine opacity-25" />
        <div className="absolute inset-0 flex items-center justify-center" style={{
          fontSize: '5rem', fontFamily: 'var(--font-display)', fontWeight: 700,
          color: `${ga}22`, userSelect: 'none',
          transform: hov ? 'scale(1.08)' : 'scale(1)',
          transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)',
        }}>
          {project.title.charAt(0)}
        </div>
        <div className="absolute top-3 left-3 font-mono text-[0.58rem] uppercase tracking-widest px-2 py-0.5 rounded-full" style={{
          background: `${ga}18`, border: `1px solid ${ga}35`, color: ga, backdropFilter: 'blur(8px)',
        }}>
          {project.category}
        </div>
        {/* Hover overlay links */}
        <div className="absolute inset-0 flex items-center justify-center gap-2.5" style={{
          background: 'rgba(5,5,15,0.8)', opacity: hov ? 1 : 0,
          transition: 'opacity 0.3s', backdropFilter: 'blur(8px)',
        }}>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-xs"
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)', color: 'var(--text-primary)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.16)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.08)' }}
            >
              <FiGithub size={14} />
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--pink)', color: '#fff' }}
            >
              <FiExternalLink size={14} />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-sm font-semibold leading-snug" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
            {project.title}
          </h3>
          <FiArrowUpRight size={14} style={{
            color: hov ? 'var(--pink)' : 'var(--text-muted)',
            transform: hov ? 'translate(2px,-2px)' : 'none',
            transition: 'all 0.2s', flexShrink: 0, marginTop: '2px',
          }} />
        </div>
        <p className="text-xs leading-relaxed mb-3 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1">
          {project.technologies.slice(0, 3).map(t => <span key={t} className="tech-tag">{t}</span>)}
          {project.technologies.length > 3 && <span className="tech-tag">+{project.technologies.length - 3}</span>}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [active, setActive] = useState('all')

  const featured = projectsData.filter(p => p.featured)
  const allRest = projectsData.filter(p => !p.featured)
  const filteredRest = active === 'all' ? allRest : allRest.filter(p => p.category === active)
  const allFiltered = active === 'all' ? allRest : projectsData.filter(p => p.category === active && !p.featured)

  return (
    <SectionWrapper id="projects">
      <div className="flex items-center gap-4 mb-20 reveal">
        <span className="label-tag">03 — Projects</span>
        <div className="flex-1 divider-pink" />
      </div>

      {/* ── Section header ── */}
      <div className="mb-14 reveal">
        <h2 className="text-display-md text-white mb-4">
          Things I&apos;ve <span className="gradient-text">Built.</span>
        </h2>
        <p className="text-base max-w-lg" style={{ color: 'var(--text-secondary)' }}>
          A mix of academic projects, personal builds, and freelance work. Each one taught me something new.
        </p>
      </div>

      {/* ── FEATURED PROJECTS ── */}
      <div className="mb-6 reveal">
        <div className="flex items-center gap-3 mb-8">
          <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--pink)' }}>
            ★ Featured Projects
          </span>
          <div className="flex-1 h-[1px]" style={{ background: 'rgba(255,45,135,0.15)' }} />
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{featured.length} projects</span>
        </div>

        <div className="space-y-6">
          {featured.map((p, i) => (
            <FeaturedCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>

      {/* ── MORE PROJECTS ── */}
      <div className="mt-16 reveal">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
              More Projects
            </span>
            <div className="w-16 h-[1px]" style={{ background: 'rgba(255,255,255,0.08)' }} />
          </div>

          {/* Filter pills */}
          <div className="flex gap-1 p-1 rounded-xl" style={{
            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
          }}>
            {filters.map(f => (
              <button
                key={f.id}
                onClick={() => setActive(f.id)}
                className="font-mono text-xs px-3 py-1.5 rounded-lg transition-all duration-200"
                style={{
                  letterSpacing: '0.06em',
                  background: active === f.id ? 'var(--pink)' : 'transparent',
                  color: active === f.id ? '#fff' : 'var(--text-muted)',
                  boxShadow: active === f.id ? '0 4px 14px rgba(255,45,135,0.35)' : 'none',
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {filteredRest.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRest.map((p, i) => <GridCard key={p.id} project={p} index={i} />)}
          </div>
        ) : (
          <div className="text-center py-16" style={{ color: 'var(--text-muted)' }}>
            <p className="font-mono text-sm">// No projects in this category yet</p>
          </div>
        )}
      </div>

      <div className="flex justify-center mt-14 reveal">
        <a href="https://github.com/dmhorlador" target="_blank" rel="noopener noreferrer" className="btn-outline flex items-center gap-2">
          <FiGithub size={15} /> All repositories on GitHub
        </a>
      </div>
    </SectionWrapper>
  )
}
