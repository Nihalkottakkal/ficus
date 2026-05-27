import { useRef, useEffect, useState } from "react";

const slides = [
  {
    sub: "Social Media Creatives",
    desc: "Eye-catching, scroll-stopping visuals crafted for every platform — Instagram, Facebook, LinkedIn, and beyond. Each creative is built to reflect your brand and speak directly to your audience.",
    img: "social-media-creatives.jpg",
  },
  {
    sub: "Reels Production",
    desc: "Short-form video content that captures attention in the first second. We script, shoot, and edit platform-native Reels that are designed to go viral and keep your brand in the conversation.",
    img: "reels-production.jpg",
  },
  {
    sub: "Platform Management",
    desc: "We handle your social presence end-to-end — content calendars, scheduling, community engagement, and analytics — so you can focus on running your business while we keep your audience growing.",
    img: "platform-management.jpg",
  },
  {
    sub: "Content Strategy",
    desc: "A data-informed roadmap that aligns your social presence with your business goals. We define themes, formats, cadence, and KPIs — giving every post a clear purpose and direction.",
    img: "content-strategy2.jpg",
  },
  {
    sub: "Festival & Moment Marketing",
    desc: "Never miss a cultural moment. We plan and execute timely, on-brand creative campaigns around festivals, trending events, and key calendar dates — keeping your brand relevant and relatable.",
    img: "festival.jpg",
  },
];

export default function SocialMediaScroll() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable =
        containerRef.current.offsetHeight - window.innerHeight;
      const scrolled = Math.max(0, -rect.top);
      const p = Math.min(1, scrolled / totalScrollable);
      setProgress(p);

      const rawIndex = p * slides.length;
      const newIndex = Math.min(Math.floor(rawIndex), slides.length - 1);
      setActiveIndex(newIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={containerRef}
      style={{ "--scroll-height": `${slides.length * 100 + 20}vh` }}
      className="relative h-[var(--scroll-height)]"
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-[#111111] lg:hidden">
        {slides.map((slide, i) => (
          <div
            key={slide.sub}
            className="absolute inset-0 flex items-center px-4 pt-16 pb-14 transition-all duration-700 ease-in-out"
            style={{
              opacity: i === activeIndex ? 1 : 0,
              pointerEvents: i === activeIndex ? "auto" : "none",
              transform:
                i === activeIndex
                  ? "translateY(0)"
                  : i < activeIndex
                    ? "translateY(-42px)"
                    : "translateY(42px)",
            }}
          >
            <article className="relative mx-auto h-[68vh] max-h-[560px] min-h-[430px] w-full max-w-sm overflow-hidden rounded-3xl border border-brand-border bg-brand-card shadow-card">
              <img
                src={slide.img}
                alt={slide.sub}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/5" />

              <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                <p className="rounded-full border border-brand-accent/30 bg-black/35 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-brand-accent backdrop-blur">
                  Creative Services
                </p>
                <p className="rounded-full bg-black/35 px-3 py-1 text-[10px] font-bold text-white/80 backdrop-blur">
                  {String(i + 1).padStart(2, "0")} /{" "}
                  {String(slides.length).padStart(2, "0")}
                </p>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="mb-4 flex items-center gap-2">
                  {slides.map((_, dotI) => (
                    <div
                      key={dotI}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        dotI === activeIndex
                          ? "w-7 bg-brand-accent"
                          : "w-1.5 bg-white/30"
                      }`}
                    />
                  ))}
                </div>

                <h2 className="mb-3 text-3xl font-bold leading-none tracking-tighter text-white">
                  {slide.sub}
                </h2>
                <p className="text-sm leading-relaxed text-gray-300">
                  {slide.desc}
                </p>
              </div>
            </article>
          </div>
        ))}

        {activeIndex === 0 && (
          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-gray-500 animate-bounce">
            <span className="text-[10px] tracking-widest uppercase">Scroll</span>
            <div className="h-6 w-px bg-gradient-to-b from-gray-500 to-transparent" />
          </div>
        )}
      </div>

      {/* Progress bar */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-brand-accent z-[100] transition-all duration-100"
        style={{
          width: `${progress * 100}%`,
          opacity: progress > 0 && progress < 1 ? 1 : 0,
        }}
      />

      <div className="sticky top-0 hidden h-screen overflow-hidden bg-[#111111] lg:block">
        {/* Section label */}

        {/* Slides */}
        {slides.map((slide, i) => (
          <div
            key={i}
            className="absolute inset-0 flex items-center transition-all duration-700 ease-in-out"
            style={{
              opacity: i === activeIndex ? 1 : 0,
              pointerEvents: i === activeIndex ? "auto" : "none",
              transform:
                i === activeIndex
                  ? "translateY(0)"
                  : i < activeIndex
                    ? "translateY(-60px)"
                    : "translateY(60px)",
            }}
          >
            <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center">
              {/* Text */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  {slides.map((_, dotI) => (
                    <div
                      key={dotI}
                      className={`rounded-full transition-all duration-300 ${
                        dotI === activeIndex
                          ? "w-8 h-2 bg-brand-accent"
                          : "w-2 h-2 bg-white/20"
                      }`}
                    />
                  ))}
                </div>

                <p className="text-xs font-bold text-brand-accent tracking-widest uppercase mb-3">
                  {String(i + 1).padStart(2, "0")} /{" "}
                  {String(slides.length).padStart(2, "0")}
                </p>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-6 leading-tight">
                  {slide.sub}
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed max-w-lg">
                  {slide.desc}
                </p>
              </div>

              {/* Image */}
              <div className="relative rounded-[2rem] overflow-hidden h-[420px] md:h-[520px] shadow-card border border-brand-border">
                <img
                  src={slide.img}
                  alt={slide.sub}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </div>
          </div>
        ))}

        {/* Scroll hint */}
        {activeIndex === 0 && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 animate-bounce">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <div className="w-px h-8 bg-gradient-to-b from-gray-500 to-transparent" />
          </div>
        )}
      </div>
    </section>
  );
}
