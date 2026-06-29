'use client'

import { useEffect, useRef } from 'react'
import SectionWrapper from '@/components/SectionWrapper'
import skillsData from '@/data/skills.json'
import {
  SiReact, SiNextdotjs, SiFlutter, SiHtml5, SiJavascript, SiTypescript,
  SiNodedotjs, SiPhp, SiMysql, SiMongodb, SiEthereum, SiSolidity,
  SiGit, SiVercel, SiFirebase, SiDocker, SiFigma,
} from 'react-icons/si'
import { FaEthereum } from 'react-icons/fa'

const iconMap: Record<string, React.ElementType> = {
  SiReact, SiNextdotjs, SiFlutter, SiHtml5, SiJavascript, SiTypescript,
  SiNodedotjs, SiPhp, SiMysql, SiMongodb, SiEthereum, SiSolidity,
  SiGit, SiVercel, SiFirebase, SiDocker, SiFigma,
  SiWeb3Dotjs: FaEthereum,
}

const cats: Record<string, { label: string; color: string; desc: string }> = {
  frontend:   { label: 'Frontend',       color: '#ff2d87', desc: 'UI development, web apps, mobile apps' },
  backend:    { label: 'Backend',         color: '#6366f1', desc: 'Servers, databases, and APIs' },
  tools:      { label: 'Tools & DevOps',  color: '#10b981', desc: 'Dev workflow, deployment, design' },
  blockchain: { label: 'Blockchain',      color: '#f59e0b', desc: 'Smart contracts & Web3 (academic)' },
}

interface Skill { name: string; icon: string; level: number }

function SkillRow({ skill, color }: { skill: Skill; color: string }) {
  const barRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = barRef.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setTimeout(() => el.classList.add('animated'), 120) }, { threshold: 0.5 })
    obs.observe(el); return () => obs.disconnect()
  }, [])
  const Icon = iconMap[skill.icon] ?? SiReact

  return (
    <div className="group flex items-center gap-4 py-3 px-4 rounded-xl transition-all duration-200 cursor-default"
      style={{ background: 'transparent' }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)' }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
    >
      <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
        style={{ background: `${color}18`, border: `1px solid ${color}28` }}>
        <Icon style={{ color, fontSize: '1rem' }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{skill.name}</span>
          <span className="font-mono text-xs" style={{ color, fontFamily: 'var(--font-mono)' }}>{skill.level}%</span>
        </div>
        <div className="skill-bar-track">
          <div ref={barRef} className="skill-bar-fill" style={{
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
            width: `${skill.level}%`,
            boxShadow: `0 0 8px ${color}45`,
          }} />
        </div>
      </div>
    </div>
  )
}

export default function Skills() {
  const entries = Object.entries(skillsData)
  // Put blockchain last and make it visually smaller
  const sorted = [
    ...entries.filter(([k]) => k !== 'blockchain'),
    ...entries.filter(([k]) => k === 'blockchain'),
  ]

  return (
    <SectionWrapper id="skills">
      <div className="flex items-center gap-4 mb-20 reveal">
        <span className="label-tag">02 — Skills</span>
        <div className="flex-1 divider-pink" />
      </div>

      <div className="mb-14 reveal">
        <h2 className="text-display-md text-white mb-4">
          Technologies I <span className="gradient-text">work with.</span>
        </h2>
        <p className="text-base max-w-lg" style={{ color: 'var(--text-secondary)' }}>
          As a junior developer, I&apos;m focused on building strong foundations in web and mobile development while continuously expanding my skill set.
        </p>
      </div>

      {/* Main 2-col grid for frontend + backend */}
      <div className="grid md:grid-cols-2 gap-5 mb-5">
        {sorted.filter(([k]) => k !== 'blockchain').map(([cat, skills], ci) => {
          const { label, color, desc } = cats[cat] ?? { label: cat, color: 'var(--pink)', desc: '' }
          return (
            <div key={cat} className="glass-card rounded-2xl overflow-hidden reveal" style={{ transitionDelay: `${ci * 0.07}s` }}>
              <div className="flex items-center gap-3 px-5 py-4" style={{
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                background: `${color}0d`,
              }}>
                <div className="w-2 h-2 rounded-full" style={{ background: color, boxShadow: `0 0 7px ${color}` }} />
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest" style={{ color }}>{label}</span>
                  <span className="font-mono text-xs ml-3" style={{ color: 'var(--text-muted)' }}>{desc}</span>
                </div>
                <span className="ml-auto font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{(skills as Skill[]).length} skills</span>
              </div>
              <div className="p-2">
                {(skills as Skill[]).map(s => <SkillRow key={s.name} skill={s} color={color} />)}
              </div>
            </div>
          )
        })}
      </div>

      {/* Blockchain — smaller, de-emphasized */}
      {sorted.filter(([k]) => k === 'blockchain').map(([cat, skills]) => {
        const { label, color, desc } = cats[cat] ?? { label: cat, color: '#f59e0b', desc: '' }
        return (
          <div key={cat} className="glass-card rounded-2xl overflow-hidden reveal opacity-80">
            <div className="flex items-center gap-3 px-5 py-3.5" style={{
              borderBottom: '1px solid rgba(255,255,255,0.05)',
              background: `${color}0a`,
            }}>
              <div className="w-2 h-2 rounded-full" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
              <span className="font-mono text-xs uppercase tracking-widest" style={{ color }}>{label}</span>
              <span className="font-mono text-xs ml-2" style={{ color: 'var(--text-muted)' }}>{desc}</span>
              <span className="ml-auto font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{(skills as Skill[]).length} skills</span>
            </div>
            <div className="p-2 grid sm:grid-cols-3 gap-0">
              {(skills as Skill[]).map(s => <SkillRow key={s.name} skill={s} color={color} />)}
            </div>
          </div>
        )
      })}
    </SectionWrapper>
  )
}
