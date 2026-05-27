import { useReveal } from '../hooks/useReveal'
import { Sparkle, PenNib, Cpu } from '@phosphor-icons/react'

export default function About() {
  const ref = useReveal()

  return (
    <section id="about" className="py-28 bg-[#161616]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="reveal">
            <h2 className="text-xs font-bold text-brand-accent tracking-widest uppercase mb-5 flex items-center gap-3">
              <span className="w-8 h-px bg-brand-accent inline-block" />
              Who We Are
            </h2>
            <p className="text-3xl md:text-4xl font-light leading-snug tracking-tight mb-8 text-white">
              At Ficus Media, we believe every brand has a story worth telling.
            </p>
            <p className="text-gray-400 leading-relaxed text-lg">
              We transform ideas into compelling visual experiences that connect emotionally and communicate with clarity. Our team of filmmakers, designers, editors, animators, and sound engineers collaborate to build meaningful brand presence across digital and cinematic platforms.
            </p>
          </div>

          {/* Right */}
          <div className="reveal reveal-delay-2">
            <div className="bg-brand-card p-10 rounded-[2rem] border border-brand-border relative overflow-hidden shadow-card">
              {/* Accent corner */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-brand-accent/5 rounded-bl-[100px]" />

              <h2 className="text-xs font-bold text-gray-500 tracking-widest uppercase mb-8">Our Philosophy</h2>

              <div className="space-y-6 mb-8 text-2xl md:text-3xl font-medium tracking-tight text-white">
                <div className="flex items-center gap-4">
                  <Sparkle size={28} className="text-brand-accent shrink-0" />
                  Story leads.
                </div>
                <div className="flex items-center gap-4">
                  <PenNib size={28} className="text-brand-accent shrink-0" />
                  Design supports.
                </div>
                <div className="flex items-center gap-4">
                  <Cpu size={28} className="text-brand-accent shrink-0" />
                  Technology enhances.
                </div>
              </div>

              <div className="w-full h-px bg-white/10 mb-8" />
              <p className="text-gray-400 text-lg italic">
                "We create communication that is guided by emotion and delivered with precision."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
