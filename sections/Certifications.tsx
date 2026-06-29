'use client'

import SectionWrapper from '@/components/SectionWrapper'
import certsData from '@/data/certifications.json'
import { useEffect, useState } from 'react'
import { FiAward, FiChevronLeft, FiChevronRight, FiExternalLink, FiX } from 'react-icons/fi'

interface Cert {
  id: number; title: string; issuer: string; date: string
  image: string; credential: string; color: string
  verified?: boolean
}

const issuerLogos: Record<string, string> = {
  'freeCodeCamp':     '🎓',
  'Google / Coursera':'🟦',
  'IBM / Coursera':   '🔵',
  'Udemy':            '🟣',
  'Coursera':         '📘',
  'Meta':             '🔷',
}

/* ── Modal ── */
function CertModal({ cert, onClose, onPrev, onNext, hasPrev, hasNext }: {
  cert: Cert; onClose: () => void
  onPrev: () => void; onNext: () => void
  hasPrev: boolean; hasNext: boolean
}) {
  const [pdfFailed, setPdfFailed] = useState(false)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && hasPrev) onPrev()
      if (e.key === 'ArrowRight' && hasNext) onNext()
    }
    window.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', handler); document.body.style.overflow = '' }
  }, [onClose, onPrev, onNext, hasPrev, hasNext])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-hidden"
      style={{ background: 'rgba(5,5,15,0.92)', backdropFilter: 'blur(16px)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl overflow-hidden max-h-[calc(100vh-2rem)]"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: '0 40px 100px rgba(0,0,0,0.7)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Top color bar */}
        <div className="h-1" style={{ background: `linear-gradient(90deg, ${cert.color}, ${cert.color}80)` }} />

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg" style={{
              background: `${cert.color}18`, border: `1px solid ${cert.color}30`,
            }}>
              {issuerLogos[cert.issuer] ?? '🏆'}
            </div>
            <div>
              <p className="font-mono text-[0.62rem] uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{cert.issuer}</p>
              <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{cert.title}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
            style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.12)'; (e.currentTarget as HTMLElement).style.color='#fff' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.06)'; (e.currentTarget as HTMLElement).style.color='var(--text-muted)' }}
          >
            <FiX size={16} />
          </button>
        </div>

        {/* Certificate preview - PDF or image viewer */}
        <div className="relative mx-6 my-6 rounded-xl overflow-hidden" style={{
          height: '420px',
          background: `linear-gradient(135deg, ${cert.color}20, rgba(255,255,255,0.03))`,
          border: '1px solid rgba(255,255,255,0.08)',
        }}>
          {!pdfFailed ? (
            cert.image.endsWith('.pdf') ? (
              <iframe
                src={`${cert.image}#toolbar=0&navpanes=0&scrollbar=0&statusbar=0&view=FitH`}
                className="w-full h-full"
                scrolling="no"
                style={{
                  border: 'none',
                  borderRadius: '0.5rem',
                  overflow: 'hidden',
                  display: 'block',
                  width: 'calc(100% + 18px)',
                  height: 'calc(100% + 30px)',
                  marginLeft: '-9px',
                  marginTop: '-9px',
                }}
                title={cert.title}
                onError={() => setPdfFailed(true)}
                onLoad={() => setPdfFailed(false)}
              />
            ) : (
              <img
                src={cert.image}
                alt={cert.title}
                className="w-full h-full object-contain"
                style={{ display: 'block' }}
                onError={() => setPdfFailed(true)}
              />
            )
          ) : null}
          
          {pdfFailed && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-6">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl" style={{
                background: `${cert.color}20`, border: `1px solid ${cert.color}35`,
              }}>
                <FiAward style={{ color: cert.color, fontSize: '2.2rem' }} />
              </div>
              <div className="text-center">
                <p className="font-display text-lg font-bold mb-2" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                  {cert.title}
                </p>
                <p className="font-mono text-xs mb-3" style={{ color: 'var(--text-muted)' }}>
                  Issued by {cert.issuer} · {cert.date}
                </p>
                <p className="font-mono text-xs mb-4" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  PDF file not found at {cert.image}
                </p>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  Add PDF files to <code className="bg-black/30 px-2 py-1 rounded">public/certs/</code> directory
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 pb-5 gap-4">
          {/* Prev/next */}
          <div className="flex gap-2">
            <button onClick={onPrev} disabled={!hasPrev}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
              style={{
                background: hasPrev ? 'rgba(255,255,255,0.06)' : 'transparent',
                border: '1px solid rgba(255,255,255,0.08)',
                color: hasPrev ? 'var(--text-primary)' : 'var(--text-muted)',
                opacity: hasPrev ? 1 : 0.3,
              }}
            >
              <FiChevronLeft size={15} />
            </button>
            <button onClick={onNext} disabled={!hasNext}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
              style={{
                background: hasNext ? 'rgba(255,255,255,0.06)' : 'transparent',
                border: '1px solid rgba(255,255,255,0.08)',
                color: hasNext ? 'var(--text-primary)' : 'var(--text-muted)',
                opacity: hasNext ? 1 : 0.3,
              }}
            >
              <FiChevronRight size={15} />
            </button>
          </div>

          <a href={cert.credential} target="_blank" rel="noopener noreferrer" className="btn-primary flex items-center gap-2" style={{ padding: '0.5rem 1.25rem', fontSize: '0.72rem' }}>
            <FiExternalLink size={13} /> View Credential
          </a>
        </div>
      </div>
    </div>
  )
}

/* ── Cert card ── */
function CertCard({ cert, onClick }: { cert: Cert; onClick: () => void }) {
  const [hov, setHov] = useState(false)
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="text-left w-full rounded-2xl overflow-hidden transition-all duration-300 group"
      style={{
        background: 'rgba(255,255,255,0.025)',
        border: '1px solid rgba(255,255,255,0.07)',
        transform: hov ? 'translateY(-5px)' : 'none',
        boxShadow: hov ? `0 20px 50px rgba(0,0,0,0.45), 0 0 25px ${cert.color}18` : '0 4px 16px rgba(0,0,0,0.2)',
        borderColor: hov ? 'rgba(255,255,255,0.13)' : 'rgba(255,255,255,0.07)',
      }}
    >
      {/* Color accent top */}
      <div className="h-0.5 w-full" style={{ background: `linear-gradient(90deg, ${cert.color}, transparent)` }} />

      {/* Preview area */}
      <div className="relative h-28 overflow-hidden" style={{
        background: `linear-gradient(135deg, ${cert.color}15, rgba(255,255,255,0.02))`,
      }}>
        {!imgFailed ? (
          <>
            {cert.image.endsWith('.pdf') ? (
              <iframe
                src={`${cert.image}#toolbar=0&navpanes=0&scrollbar=0&statusbar=0&view=FitH`}
                className="w-full h-full"
                scrolling="no"
                style={{
                  border: 'none',
                  pointerEvents: 'none',
                  overflow: 'hidden',
                  width: 'calc(100% + 12px)',
                  height: 'calc(100% + 12px)',
                  marginLeft: '-6px',
                  marginTop: '-6px',
                  display: 'block',
                }}
                title={cert.title}
                onError={() => setImgFailed(true)}
              />
            ) : (
              <img
                src={cert.image}
                alt={cert.title}
                className="w-full h-full object-cover"
                onError={() => setImgFailed(true)}
              />
            )}
          </>
        ) : null}

        {imgFailed && (
          <>
            <div className="absolute inset-0 bg-grid-fine opacity-20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl" style={{
                background: `${cert.color}18`, border: `1px solid ${cert.color}28`,
                transform: hov ? 'scale(1.1)' : 'none',
                transition: 'transform 0.3s',
              }}>
                <FiAward style={{ color: cert.color, fontSize: '1.5rem' }} />
              </div>
            </div>
          </>
        )}

        {/* Click hint */}
        <div className="absolute bottom-2 right-2 font-mono text-[0.55rem] uppercase tracking-widest px-2 py-0.5 rounded" style={{
          background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)',
          opacity: hov ? 1 : 0, transition: 'opacity 0.2s',
        }}>
          Click to view
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="font-mono text-[0.6rem] uppercase tracking-widest mb-1.5" style={{ color: cert.color }}>
          {cert.issuer}
        </p>
        <h4 className="text-sm font-semibold leading-snug mb-2" style={{
          fontFamily: 'var(--font-display)', color: 'var(--text-primary)', lineHeight: '1.3',
        }}>
          {cert.title}
        </h4>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[0.6rem]" style={{ color: 'var(--text-muted)' }}>{cert.date}</span>
          {cert.verified ?? true ? (
            <span className="font-mono text-[0.58rem] uppercase tracking-widest px-2 py-0.5 rounded" style={{
              background: `${cert.color}12`, border: `1px solid ${cert.color}22`, color: cert.color,
            }}>
              Verified
            </span>
          ) : null}
        </div>
      </div>
    </button>
  )
}

export default function Certifications() {
  const [selected, setSelected] = useState<number | null>(null)
  const certs = certsData as Cert[]
  const selectedCert = selected !== null ? certs[selected] : null

  return (
    <>
      {selectedCert && (
        <CertModal
          cert={selectedCert}
          onClose={() => setSelected(null)}
          onPrev={() => setSelected(s => (s !== null && s > 0 ? s - 1 : s))}
          onNext={() => setSelected(s => (s !== null && s < certs.length - 1 ? s + 1 : s))}
          hasPrev={selected !== null && selected > 0}
          hasNext={selected !== null && selected < certs.length - 1}
        />
      )}

      <SectionWrapper id="certifications" className="overflow-hidden">
        <div className="flex items-center gap-4 mb-20 reveal">
          <span className="label-tag">04 — Certifications</span>
          <div className="flex-1 divider-pink" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal">
          <div>
            <h2 className="text-display-md text-white mb-3">
              Credentials &amp; <span className="gradient-text">Learning.</span>
            </h2>
            <p className="text-base max-w-md" style={{ color: 'var(--text-secondary)' }}>
              Certifications I&apos;ve earned through structured learning and online courses. Click any card to view the certificate.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl px-4 py-3" style={{
            background: 'rgba(255,45,135,0.06)', border: '1px solid rgba(255,45,135,0.16)',
          }}>
            <FiAward size={15} style={{ color: 'var(--pink)', flexShrink: 0 }} />
            <span className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
              {certs.length} certificates earned
            </span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 reveal">
          {certs.map((cert, i) => (
            <CertCard key={cert.id} cert={cert} onClick={() => setSelected(i)} />
          ))}
        </div>

        <p className="text-center font-mono text-xs mt-10" style={{ color: 'var(--text-muted)' }}>
          // Click any certificate card to view in full size
        </p>
      </SectionWrapper>
    </>
  )
}
