import { useReveal } from "../hooks/useReveal";
import {
  MicrophoneStage,
  Translate,
  UserSound,
  MusicNotes,
  Sliders,
} from "@phosphor-icons/react";

const audioServices = [
  {
    icon: <MicrophoneStage size={22} weight="fill" />,
    label: "Voice Over Recording",
  },
  {
    icon: <Translate size={22} weight="fill" />,
    label: "Multi-Language Dubbing",
  },
  {
    icon: <UserSound size={22} weight="fill" />,
    label: "Narrative & Corporate Voice",
  },
  {
    icon: <MusicNotes size={22} weight="fill" />,
    label: "Sound Design & Background Score",
  },
  { icon: <Sliders size={22} weight="fill" />, label: "Mixing & Mastering" },
];

const brands = [
  { name: "SANTHOOR", style: "font-bold tracking-tighter" },
  { name: "Savlon", style: "font-serif italic" },
  { name: "Reliance Digital", style: "font-bold" },
  { name: "KIRLOSKAR", style: "font-medium tracking-wide" },
  { name: "Kerala Matrimony", style: "font-bold text-red-400" },
  { name: "Dabur", style: "font-bold text-green-400" },
  { name: "JK TYRES", style: "font-black italic" },
  { name: "Asian Paints", style: "font-bold text-orange-400" },
  { name: "UltraTech", style: "font-bold tracking-tight" },
  { name: "HDFC Bank", style: "font-bold text-blue-400" },
  { name: "Durashin", style: "font-bold" },
  { name: "City Union Bank", style: "font-medium" },
];

export default function DubbingAudio() {
  const ref = useReveal();

  return (
    <section
      className="py-16 md:py-28 bg-[#0d0d0d] text-white relative overflow-hidden"
      ref={ref}
    >
      {/* SVG soundwave BG */}
      <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
        <svg viewBox="0 0 800 200" className="w-[150%] h-auto">
          <path
            d="M0,100 C150,200 250,0 400,100 C550,200 650,0 800,100"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="2"
          />
          <path
            d="M0,100 C150,150 250,50 400,100 C550,150 650,50 800,100"
            fill="none"
            stroke="#fff"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16 md:mb-24">
          {/* Image */}
          <div className="reveal">
            <img
              src="/audio.jpg"
              alt="Audio Studio"
              className="rounded-2xl md:rounded-[2rem] shadow-card w-full h-[260px] sm:h-[340px] lg:h-[500px] object-cover border border-white/10"
            />
          </div>

          {/* Content */}
          <div className="reveal reveal-delay-2">
            <p className="text-xs font-bold text-brand-accent tracking-widest uppercase mb-4">
              Studio Facilities
            </p>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tighter mb-6 md:mb-8 text-white">
              Dubbing & Audio Production
            </h3>

            <ul className="grid grid-cols-2 gap-3 md:block md:space-y-3">
              {audioServices.map((s, i) => (
                <li
                  key={i}
                  className="flex min-h-[100px] flex-col items-start justify-between gap-3 bg-white/[0.04] p-3 md:min-h-0 md:flex-row md:items-center md:justify-start md:gap-4 md:p-4 rounded-xl border border-white/8 hover:border-brand-accent/30 hover:bg-brand-accent/5 transition-all duration-200"
                >
                  <span className="text-brand-accent">{s.icon}</span>
                  <span className="text-gray-300 font-light text-xs sm:text-sm md:text-base leading-tight">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trusted Brands Marquee */}
        <div className="reveal border-t border-white/10 pt-12 md:pt-16">
          <p className="text-center text-xs font-bold text-gray-500 tracking-widest uppercase mb-10">
            Trusted By Industry Leaders
          </p>
          <div className="w-full overflow-hidden relative">
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0d0d0d] to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0d0d0d] to-transparent z-10" />
            <div className="flex w-[200%] animate-marquee">
              {[...brands, ...brands].map((b, i) => (
                <span
                  key={i}
                  className={`flex-shrink-0 px-5 md:px-10 text-base md:text-xl text-gray-400 hover:text-white transition-colors ${b.style}`}
                >
                  {b.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
