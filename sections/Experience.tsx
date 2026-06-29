import SectionWrapper from '@/components/SectionWrapper'
import { FiBook } from 'react-icons/fi'

const items = [
  // {
  //   icon: FiBriefcase, color: '#10b981', period: '2022 – Present',
  //   title: 'Freelance Web Developer',
  //   org: 'Self-Employed — Remote',
  //   desc: 'Developed and delivered custom web applications for small businesses and individuals. Built e-commerce sites, management systems, and company landing pages. Managed projects end-to-end from requirements to deployment.',
  //   tags: ['Next.js', 'PHP', 'MySQL', 'React', 'Client Work'],
  // },
  // {
  //   icon: FiCode, color: '#ff2d87', period: '2023 – 2024',
  //   title: 'Hospital Management System',
  //   org: 'Capstone / Academic Project',
  //   desc: 'Led development of a full hospital information system covering patient records, appointments, pharmacy, and billing. Presented to a panel of industry professionals and received highest marks in the batch.',
  //   tags: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
  // },
  // {
  //   icon: FiFileText, color: '#f59e0b', period: '2023',
  //   title: 'Research: Blockchain-Based E-Voting',
  //   org: 'Academic Research — Regional Symposium',
  //   desc: 'Co-authored and presented research on using Ethereum smart contracts for secure, transparent digital voting. Published in the regional IT research proceedings.',
  //   tags: ['Blockchain', 'Solidity', 'Research', 'Ethereum'],
  // },
  {
    icon: FiBook, color: '#37a5ef', period: '2022 – 2026',
    title: 'B.S. Information Technology',
    org: 'West Visayas State University - College of Information and Communications Technology',
    desc: "Completed a 4-year IT degree with focus on software development, databases, and networking.",
    tags: ['Software Engineering', 'Mobile and Web Developement', 'Databases', 'Networking'],
  },
]

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <div className="flex items-center gap-4 mb-20 reveal">
        <span className="label-tag">05 — Experience</span>
        <div className="flex-1 divider-pink" />
      </div>

      <div className="mb-14 reveal">
        <h2 className="text-display-md text-white mb-4">
          Education &amp; <span className="gradient-text">Background.</span>
        </h2>
        <p className="text-base max-w-lg" style={{ color: 'var(--text-secondary)' }}>
          Academic foundations, project work, and early professional experience as I grow my career in IT.
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-5 top-0 bottom-0 w-px md:left-1/2"
          style={{ background: 'linear-gradient(180deg, var(--pink) 0%, rgba(255,45,135,0.1) 70%, transparent 100%)' }} />
        <div className="space-y-8">
          {items.map((item, i) => {
            const Icon = item.icon
            const isRight = i % 2 === 1
            return (
              <div key={item.title} className={`reveal relative flex gap-6 md:gap-0 items-start ${isRight ? 'md:flex-row-reverse' : ''}`}
                style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className={`flex-1 ml-14 md:ml-0 md:w-[45%] ${isRight ? 'md:pl-10' : 'md:pr-10'}`}>
                  <div className="glass-card hover-lift rounded-2xl p-6" style={{ borderColor: `${item.color}18` }}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="font-mono text-xs px-2 py-0.5 rounded-md" style={{
                        background: `${item.color}14`, border: `1px solid ${item.color}28`, color: item.color, letterSpacing: '0.06em',
                      }}>{item.period}</span>
                    </div>
                    <h3 className="text-base font-semibold mb-1 leading-snug" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
                      {item.title}
                    </h3>
                    <p className="text-xs mb-3" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{item.org}</p>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>{item.desc}</p>
                    <div className={`flex flex-wrap gap-1.5 ${isRight ? 'md:justify-end' : ''}`}>
                      {item.tags.map(t => (
                        <span key={t} className="font-mono text-[0.6rem] px-2 py-0.5 rounded" style={{
                          background: `${item.color}10`, border: `1px solid ${item.color}22`, color: item.color,
                        }}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-4" style={{ zIndex: 10 }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{
                    background: `${item.color}14`, border: `2px solid ${item.color}48`,
                    boxShadow: `0 0 18px ${item.color}22, 0 0 0 4px rgba(5,5,15,1)`,
                  }}>
                    <Icon size={15} style={{ color: item.color }} />
                  </div>
                </div>
                <div className="hidden md:block md:w-[45%]" />
              </div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
