import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { Plus, Minus } from "@phosphor-icons/react";

const brandItems = [
  {
    title: "Logo & Visual Identity Design",
    desc: "We craft distinctive logos and comprehensive visual identity systems — from color palettes and typography to iconography — that make your brand instantly recognizable and consistently memorable across every touchpoint.",
  },
  {
    title: "Brand Guidelines & Systems",
    desc: "A detailed brand book that governs how your identity appears in the world. We document rules for logo usage, spacing, color codes, typography hierarchy, and tone — ensuring brand consistency whether used in-house or by external partners.",
  },
  {
    title: "Business Collateral",
    desc: "Every printed or digital asset that represents you — business cards, letterheads, brochures, presentations, email signatures, and more — designed with precision to carry your brand's visual language into the real world.",
  },
  {
    title: "Brand Story & Messaging",
    desc: "We uncover and articulate the core narrative of your brand: your origin, mission, values, and vision. This becomes the foundation from which all your communication flows — resonant, authentic, and compelling.",
  },
  {
    title: "Tone of Voice Strategy",
    desc: "We define how your brand speaks — formal or conversational, bold or refined, technical or human. A clear tone-of-voice guide ensures every caption, tagline, and campaign sounds unmistakably like you.",
  },
];

export default function BrandIdentity() {
  const [openIndex, setOpenIndex] = useState(0);
  const ref = useReveal();

  return (
    <section className="py-16 md:py-28 bg-[#161616]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left: Accordion */}
          <div className="reveal order-2 lg:order-1">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-8 md:mb-10 text-white">
              Brand Identity
              <br />& Strategy
            </h2>

            <div className="space-y-3">
              {brandItems.map((item, i) => (
                <div
                  key={i}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    openIndex === i
                      ? "border-brand-accent/40 bg-brand-accent/[0.06]"
                      : "border-brand-border bg-brand-card hover:border-white/15"
                  }`}
                >
                  <button
                    className="w-full flex items-center justify-between px-4 py-4 md:px-6 md:py-5 text-left group"
                    onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                  >
                    <span
                      className={`font-semibold text-sm md:text-base leading-tight transition-colors ${
                        openIndex === i
                          ? "text-brand-accent"
                          : "text-white group-hover:text-gray-200"
                      }`}
                    >
                      {item.title}
                    </span>
                    <span
                      className={`shrink-0 ml-4 transition-colors ${openIndex === i ? "text-brand-accent" : "text-gray-500"}`}
                    >
                      {openIndex === i ? (
                        <Minus size={18} />
                      ) : (
                        <Plus size={18} />
                      )}
                    </span>
                  </button>

                  <div
                    className={`transition-all duration-300 ease-in-out ${
                      openIndex === i
                        ? "max-h-48 opacity-100"
                        : "max-h-0 opacity-0"
                    } overflow-hidden`}
                  >
                    <p className="px-4 pb-4 md:px-6 md:pb-5 text-gray-400 text-xs md:text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image */}
          <div className="reveal reveal-delay-2 order-1 lg:order-2 lg:sticky lg:top-24">
            <div className="p-2 md:p-3 bg-brand-card rounded-2xl md:rounded-[2rem] border border-brand-border shadow-card">
              <img
                src="branding-solutions.jpg"
                alt="Branding Mockups"
                className="rounded-2xl md:rounded-3xl w-full h-[260px] sm:h-[340px] lg:h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
