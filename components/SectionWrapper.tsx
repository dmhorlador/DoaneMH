interface Props { id: string; children: React.ReactNode; className?: string }

export default function SectionWrapper({ id, children, className = '' }: Props) {
  return (
    <section
      id={id}
      className={`relative z-10 py-32 px-6 ${className}`}
      style={{ background: 'transparent' }}
    >
      <div className="max-w-6xl mx-auto">
        {children}
      </div>
    </section>
  )
}
