import { useReveal } from "../hooks/useReveal";
import { ArrowUpRight } from "@phosphor-icons/react";

export default function CTA() {
  const ref = useReveal();

  return (
    <section
      id="contact"
      className="py-32 bg-[#111111] relative overflow-hidden"
      ref={ref}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 opacity-[0.3] bg-cover bg-center scale-105"
        style={{
          backgroundImage: "url('/cta.jpg')",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/75" />

      {/* Gold ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brand-accent/8 rounded-full blur-[140px] pointer-events-none" />

      {/* Additional subtle radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.08),transparent_65%)]" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 reveal">
        <span className="inline-block text-xs font-bold text-brand-accent tracking-widest uppercase px-4 py-1.5 rounded-full border border-brand-accent/30 bg-brand-accent/10 mb-8">
          Let's Connect
        </span>

        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 text-white leading-tight">
          LET'S BUILD SOMETHING
          <br />
          <span className="text-gradient">REMARKABLE</span>
        </h2>

        <p className="text-xl text-gray-400 font-light mb-12 max-w-2xl mx-auto leading-relaxed">
          From concept to execution, we create powerful media experiences that
          elevate brands and move audiences.
        </p>

        <div className="flex flex-wrap justify-center gap-5">
          <a
            href="mailto:ficusartlab@gmail.com"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-brand-accent text-black rounded-full font-semibold hover:bg-yellow-400 transition-all duration-200 shadow-glow text-lg"
          >
            Contact Us
            <ArrowUpRight
              size={20}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </a>

          <a
            href="tel:+919995570836"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-semibold text-lg border border-white/15 text-white hover:bg-white/8 transition-all duration-200"
          >
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
