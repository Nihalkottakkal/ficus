import { useRef, useEffect, useState } from 'react'

const steps = [
  {
    num: '01',
    title: 'Discovery & Consultation',
    desc: 'We begin by deeply understanding your brand, goals, target audience, and competitive landscape. Every great project starts with the right questions.',
  },
  {
    num: '02',
    title: 'Strategy & Concept',
    desc: 'Our creative and strategy teams craft a compelling narrative framework — defining the story, visual language, format, and messaging direction before a single frame is shot.',
  },
  {
    num: '03',
    title: 'Production & Execution',
    desc: 'Our in-house crew brings the concept to life with cinematic precision. From location shoots and studio setups to motion graphics and animation — executed flawlessly.',
  },
  {
    num: '04',
    title: 'Delivery & Deployment',
    desc: 'Post-production perfection: colour grading, sound mixing, motion design, and format optimization for every platform — delivered on schedule.',
  },
  {
    num: '05',
    title: 'Optimization & Support',
    desc: 'We track performance, gather insights, and fine-tune assets for maximum impact. Our relationship continues beyond delivery to ensure long-term brand success.',
  },
]

export default function ProcessScroll() {
  const containerRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const totalScrollable = containerRef.current.offsetHeight - window.innerHeight
      const scrolled = Math.max(0, -rect.top)
      const p = Math.min(1, scrolled / totalScrollable)
      const newIndex = Math.min(Math.floor(p * steps.length), steps.length - 1)
      setActiveIndex(newIndex)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      id="workflow"
      ref={containerRef}
      style={{ '--scroll-height': `${steps.length * 100 + 20}vh` }}
      className="relative h-[var(--scroll-height)]"
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-[#0d0d0d] lg:hidden">
        <div className="absolute left-0 right-0 top-10 px-4 text-center">
          <span className="text-xs font-bold text-brand-accent tracking-widest uppercase">
            Our Process
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tighter text-white">
            How We Work
          </h2>
        </div>

        {steps.map((step, i) => {
          const isActive = i === activeIndex
          const isPast = i < activeIndex

          return (
            <div
              key={step.num}
              className="absolute inset-0 flex items-start px-5 pt-36 pb-16 transition-all duration-700 ease-in-out"
              style={{
                opacity: isActive ? 1 : 0,
                pointerEvents: isActive ? 'auto' : 'none',
                transform: isActive
                  ? 'translateY(0)'
                  : isPast
                  ? 'translateY(-42px)'
                  : 'translateY(42px)',
              }}
            >
              <article className="relative mx-auto flex min-h-[350px] w-full max-w-[330px] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-brand-accent/25 bg-brand-card p-5 shadow-card">
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand-accent/10 blur-3xl" />
                <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-white/5 blur-3xl" />

                <div className="relative z-10">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand-accent text-lg font-bold text-brand-accent shadow-glow">
                      {step.num}
                    </div>
                    <p className="rounded-full bg-black/25 px-3 py-1 text-[10px] font-bold text-white/70">
                      {String(i + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
                    </p>
                  </div>

                  <h3 className="text-2xl font-bold leading-tight tracking-tighter text-white">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-xs leading-relaxed text-gray-300">
                    {step.desc}
                  </p>
                </div>

                <div className="relative z-10">
                  <div className="mb-4 h-px w-full bg-white/10" />
                  <div className="flex items-center justify-between gap-2">
                    {steps.map((item, dotI) => (
                      <div
                        key={item.num}
                        className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                          dotI === activeIndex
                            ? 'bg-brand-accent'
                            : dotI < activeIndex
                            ? 'bg-brand-accent/35'
                            : 'bg-white/10'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </article>
            </div>
          )
        })}

        {activeIndex === 0 && (
          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-gray-500 animate-bounce">
            <span className="text-[10px] tracking-widest uppercase">Scroll</span>
            <div className="h-6 w-px bg-gradient-to-b from-gray-500 to-transparent" />
          </div>
        )}
      </div>

      <div className="sticky top-0 hidden h-screen bg-[#0d0d0d] overflow-hidden lg:flex items-center">
        <div className="max-w-4xl mx-auto px-6 w-full">

          {/* Header */}
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-brand-accent tracking-widest uppercase">
              Our Process
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mt-2 text-white">
              How We Work
            </h2>
          </div>

          {/* Steps */}
          <div className="space-y-3 md:space-y-4">
            {steps.map((step, i) => {
              const isActive = i === activeIndex
              const isPast = i < activeIndex

              return (
                <div
                  key={i}
                  className={`flex items-start gap-5 md:gap-8 rounded-2xl px-5 md:px-8 py-4 md:py-5 transition-all duration-500 ease-in-out ${
                    isActive
                      ? 'bg-brand-accent/10 border border-brand-accent/40'
                      : 'border border-transparent'
                  }`}
                >
                  {/* Number */}
                  <div
                    className={`shrink-0 rounded-full border-2 flex items-center justify-center font-bold transition-all duration-500 ${
                      isActive
                        ? 'w-14 h-14 border-brand-accent text-brand-accent text-xl shadow-glow'
                        : isPast
                        ? 'w-10 h-10 border-brand-accent/40 text-brand-accent/40 text-sm'
                        : 'w-10 h-10 border-white/10 text-gray-600 text-sm'
                    }`}
                  >
                    {step.num}
                  </div>

                  {/* Content */}
                  <div className={`transition-all duration-500 ${isActive ? 'flex-1' : 'flex-1'}`}>
                    <h3
                      className={`font-bold tracking-tight transition-all duration-500 ${
                        isActive
                          ? 'text-2xl md:text-3xl text-white'
                          : isPast
                          ? 'text-base text-gray-500'
                          : 'text-base text-gray-600'
                      }`}
                    >
                      {step.title}
                    </h3>

                    <div
                      className={`overflow-hidden transition-all duration-500 ${
                        isActive ? 'max-h-20 opacity-100 mt-2' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>

                  {/* Done checkmark */}
                  {isPast && (
                    <div className="shrink-0 w-6 h-6 rounded-full bg-brand-accent/20 flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 mt-10">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-1 rounded-full transition-all duration-300 ${
                  i === activeIndex ? 'w-8 bg-brand-accent' : i < activeIndex ? 'w-4 bg-brand-accent/40' : 'w-4 bg-white/10'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
