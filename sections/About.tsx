import SectionWrapper from '@/components/SectionWrapper'
import { FiCode, FiGlobe, FiSmartphone, FiTrendingUp } from 'react-icons/fi'

const focuses = [
  { icon: FiGlobe,       color: '#ff2d87', title: 'Web Development',    desc: 'Building responsive, fast, and modern web applications using React, Next.js, and PHP.' },
  { icon: FiSmartphone,  color: '#6366f1', title: 'Mobile Development', desc: 'Creating cross-platform mobile apps with Flutter and Firebase for Android and iOS.' },
  { icon: FiCode,        color: '#f59e0b', title: 'Clean Code',         desc: 'Writing maintainable, well-structured code that follows best practices and patterns.' },
  { icon: FiTrendingUp,  color: '#10b981', title: 'Continuous Learning', desc: 'Always improving through online courses, personal projects, and hands-on practice.' },
]

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="flex items-center gap-4 mb-20 reveal">
        <span className="label-tag">01 — About</span>
        <div className="flex-1 divider-pink" />
      </div>

      <div className="grid lg:grid-cols-2 gap-20 items-start">

        {/* ── LEFT: bio ── */}
        <div className="reveal-left">
          <h2 className="text-display-md text-white mb-6">
            Passionate about building<br />
            <span className="gradient-text">software that works.</span>
          </h2>

          <div className="space-y-4 mb-8 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <p>
              I&apos;m <span style={{ color: 'var(--text-primary)' }}>Doane Marie I. Horlador</span>, a junior IT programmer from the Philippines with a Bachelor&apos;s degree in Information Technology. My journey in tech started with a curiosity about how websites and apps are built — and that curiosity quickly became a passion.
            </p>
            <p>
              I enjoy building <span style={{ color: 'var(--text-primary)' }}>web applications and mobile apps</span> that solve real problems. Whether it&apos;s a management system, a shopping platform, or a cross-platform mobile app, I focus on writing clean code and delivering functional, user-friendly software.
            </p>
            <p>
              As an early-career developer, I am focused on <span style={{ color: 'var(--text-primary)' }}>growing through practice and real projects</span>. I take on personal and freelance work to sharpen my skills and build experience across the full stack.
            </p>
          </div>

          {/* The open-for-work statement */}
          <div className="rounded-2xl p-6 mb-8" style={{
            background: 'linear-gradient(135deg, rgba(255,45,135,0.08) 0%, rgba(255,255,255,0.02) 100%)',
            border: '1px solid rgba(255,45,135,0.20)',
          }}>
            <p className="font-mono text-xs mb-2 uppercase tracking-widest" style={{ color: 'var(--pink)' }}>
              // Professional Statement
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              &ldquo;I am a new IT Programmer who is continuously learning and improving my skills. I am{' '}
              <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                open to opportunities and negotiation for projects, collaborations, and work.
              </span>{' '}
              I bring dedication, a willingness to learn, and a genuine interest in delivering quality software.&rdquo;
            </p>
          </div>

          {/* Education highlight */}
          <div className="flex items-start gap-4 p-5 rounded-xl" style={{
            background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)',
          }}>
            <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{
              background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.25)',
            }}>
              <span style={{ fontSize: '1.1rem' }}>🎓</span>
            </div>
            <div>
              <p className="text-sm font-medium mb-0.5" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                B.S. Information Technology
              </p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                University of Science &amp; Technology &nbsp;·&nbsp; 2022 – 2026
              </p>
            </div>
          </div>
        </div>

        {/* ── RIGHT: focus areas ── */}
        <div className="reveal-right" style={{ transitionDelay: '0.15s' }}>
          <p className="font-mono text-xs uppercase tracking-widest mb-6" style={{ color: 'var(--text-muted)' }}>
            What I focus on
          </p>
          <div className="space-y-4 mb-10">
            {focuses.map(({ icon: Icon, color, title, desc }) => (
              <div
                key={title}
                className="glass-card hover-lift-pink rounded-xl p-5 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{
                  background: `${color}15`, border: `1px solid ${color}28`,
                }}>
                  <Icon size={17} style={{ color }} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                    {title}
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Terminal code card */}
          <div className="glass-card rounded-xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3" style={{
              borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)',
            }}>
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff5f57' }} />
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#febc2e' }} />
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#28c840' }} />
              <span className="ml-2 font-mono text-xs" style={{ color: 'var(--text-muted)' }}>profile.ts</span>
            </div>
            <div className="px-5 py-4 font-mono leading-relaxed" style={{ fontSize: '0.78rem' }}>
              <p><span style={{ color: '#6366f1' }}>const</span> <span style={{ color: '#f4f4fb' }}>Doane</span> <span style={{ color: 'var(--text-muted)' }}>=</span> {'{'}</p>
              {[
                { k: 'name',      v: '"Doane Marie Horlador"',             c: '#a5f3a5' },
                { k: 'level',     v: '"Junior Developer"',        c: '#a5f3a5' },
                { k: 'location',  v: '"Philippines 🇵🇭"',          c: '#a5f3a5' },
                { k: 'available', v: 'true',                      c: '#7dd3fc' },
                { k: 'focus',     v: '"Web + Mobile Apps"',       c: '#a5f3a5' },
                { k: 'openTo',    v: '["Jobs","Freelance","Collabs"]', c: '#fcd34d' },
              ].map(({ k, v, c }) => (
                <p key={k} className="pl-4">
                  <span style={{ color: '#ff9a5c' }}>{k}</span>
                  <span style={{ color: 'var(--text-muted)' }}>: </span>
                  <span style={{ color: c }}>{v}</span>
                  <span style={{ color: 'var(--text-muted)' }}>,</span>
                </p>
              ))}
              <p>{'}'}</p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
