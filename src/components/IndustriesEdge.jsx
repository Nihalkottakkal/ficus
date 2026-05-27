import { useReveal } from "../hooks/useReveal";
import {
  Heartbeat,
  GraduationCap,
  Buildings,
  HouseLine,
  ShoppingBag,
  Sparkle,
  Confetti,
  FilmSlate,
  Check,
} from "@phosphor-icons/react";

const industries = [
  { icon: <Heartbeat size={32} />, label: "Healthcare" },
  { icon: <GraduationCap size={32} />, label: "Education" },
  { icon: <Buildings size={32} />, label: "Corporates" },
  { icon: <HouseLine size={32} />, label: "Real Estate" },
  { icon: <ShoppingBag size={32} />, label: "FMCG & Retail" },
  { icon: <Sparkle size={32} />, label: "Beauty" },
  { icon: <Confetti size={32} />, label: "Events" },
  { icon: <FilmSlate size={32} />, label: "Media" },
];

const edges = [
  "Full in-house production ecosystem",
  "Advanced dubbing studio",
  "Story-first creative approach",
  "Strong corporate storytelling experience",
  "Consistent brand design systems",
  "Transparent execution & timelines",
  "Multi-language & regional expertise",
  "Data-driven creative decisions",
];

export default function IndustriesEdge() {
  const ref = useReveal();

  return (
    <section className="py-28 bg-[#161616]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-stretch">
          {/* Industries */}
          <div className="reveal h-full flex flex-col">
            <p className="text-xs font-bold text-brand-accent tracking-widest uppercase mb-3 flex items-center gap-2">
              <span className="w-6 h-px bg-brand-accent" />
              Industries We Serve
            </p>

            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-10 text-white">
              Built for Every Sector
            </h2>

            <div className="grid grid-cols-2 gap-4 flex-1">
              {industries.map((item, i) => (
                <div
                  key={i}
                  className="bg-brand-card rounded-2xl border border-brand-border p-6 flex flex-col items-center justify-center gap-3 text-center min-h-[140px] h-full
                  hover:border-brand-accent/40 hover:bg-brand-accent/5 transition-all duration-200 group"
                  style={{ transitionDelay: `${i * 0.04}s` }}
                >
                  <span className="text-gray-400 group-hover:text-brand-accent transition-colors">
                    {item.icon}
                  </span>

                  <p className="text-xs font-semibold text-gray-300 group-hover:text-white transition-colors">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Our Edge */}
          <div className="reveal reveal-delay-2 h-full flex flex-col">
            <p className="text-xs font-bold text-brand-accent tracking-widest uppercase mb-3 flex items-center gap-2">
              <span className="w-6 h-px bg-brand-accent" />
              Our Edge
            </p>

            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-10 text-white">
              Why Choose Ficus Media
            </h2>

            <div className="space-y-3 flex-1 flex flex-col">
              {edges.map((edge, i) => (
                <div
                  key={i}
                  className="bg-brand-card p-5 rounded-2xl flex items-center gap-4 border border-brand-border flex-1
                  hover:border-brand-accent/30 hover:bg-brand-accent/5 transition-all duration-200 group"
                >
                  <div className="w-8 h-8 rounded-full bg-brand-accent/15 flex items-center justify-center shrink-0 text-brand-accent group-hover:bg-brand-accent group-hover:text-black transition-all duration-200">
                    <Check size={16} weight="bold" />
                  </div>

                  <p className="font-medium text-sm text-gray-300 group-hover:text-white transition-colors">
                    {edge}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
