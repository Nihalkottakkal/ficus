import { ArrowRight, MapPin, Phone, Globe, VideoCamera } from '@phosphor-icons/react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?q=80&w=2071&auto=format&fit=crop"
          alt="Cinematic Studio"
          className="w-full h-full object-cover"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
      </div>

      {/* Ambient gold glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-brand-accent/10 blur-[120px] z-0 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-accent/30 bg-brand-accent/10 text-xs font-semibold tracking-widest uppercase text-brand-accent mb-8">
            Premium Corporate Profile
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.05] mb-6 text-white">
            Stories Crafted.<br />
            <span className="relative inline-block">
              <span className="text-gradient">Brands Elevated.</span>
            </span>
          </h1>

          {/* Info */}
          <div className="space-y-2 mb-10 text-gray-300 font-light border-l-2 border-brand-accent/40 pl-5">
            <p className="flex items-center gap-2 text-sm">
              <MapPin size={16} className="text-brand-accent shrink-0" />
              Kudappanakkunnu, Trivandrum
            </p>
            <p className="flex items-center gap-2 text-sm">
              <Phone size={16} className="text-brand-accent shrink-0" />
              +91 9995570836 | +91 9746610836
            </p>
            <p className="flex items-center gap-2 text-sm">
              <Globe size={16} className="text-brand-accent shrink-0" />
              www.ficusmedia.in
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-brand-accent text-black rounded-full font-semibold text-sm hover:bg-yellow-400 transition-all duration-200 shadow-glow"
            >
              Start Your Project
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm border border-white/20 text-white hover:bg-white/10 transition-all duration-200"
            >
              View Our Work
            </a>
          </div>
        </div>

        {/* Floating badge */}
        <div className="absolute bottom-16 right-8 md:right-16 glass-dark p-4 rounded-2xl shadow-card hidden md:flex items-center gap-4 border border-white/10">
          <div className="w-12 h-12 rounded-full bg-brand-accent flex items-center justify-center text-black">
            <VideoCamera size={22} weight="fill" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Production</p>
            <p className="font-semibold text-sm text-white">Cinematic Quality</p>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#111111] to-transparent z-10 pointer-events-none" />
    </section>
  )
}
