import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import {
  Megaphone,
  MagnifyingGlass,
  Article,
  RocketLaunch,
  MapTrifold,
  Strategy,
} from "@phosphor-icons/react";
import { TrendUp, Users } from "@phosphor-icons/react";

const services = [
  {
    icon: <Megaphone size={22} weight="fill" />,
    label: "Social Media Marketing",
    img: "social-media-marketing.jpg",
  },
  {
    icon: <MagnifyingGlass size={22} weight="fill" />,
    label: "SEO",
    img: "seo.jpg",
  },
  {
    icon: <Article size={22} weight="fill" />,
    label: "Content Marketing",
    img: "content-marketing.jpg",
  },
  {
    icon: <Strategy size={22} weight="fill" />,
    label: "Branding Solutions",
    img: "branding-solutions.jpg",
  },
  {
    icon: <RocketLaunch size={22} weight="fill" />,
    label: "Online Promotions",
    img: "online-promotions.jpg",
  },
  {
    icon: <MapTrifold size={22} weight="fill" />,
    label: "Content Strategy",
    img: "content-strategy.jpg",
  },
];

export default function DigitalMarketing() {
  const [hovered, setHovered] = useState(0);
  const ref = useReveal();

  return (
    <section className="py-16 md:py-28 bg-[#161616] overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Dynamic Image */}
          <div className="reveal order-2 lg:order-1 relative">
            <div className="relative rounded-2xl md:rounded-[2rem] overflow-hidden h-[260px] sm:h-[340px] lg:h-[500px] shadow-card border border-brand-border">
              {services.map((s, i) => (
                <img
                  key={i}
                  src={s.img}
                  alt={s.label}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out ${
                    i === hovered
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105"
                  }`}
                />
              ))}
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              {/* Active label */}
              <div className="absolute bottom-6 left-6">
                <span className="text-xs font-bold text-brand-accent tracking-widest uppercase">
                  {services[hovered].label}
                </span>
              </div>
            </div>

            {/* Floating stats */}
            <div className="absolute right-2 top-4 md:-right-4 md:top-10 glass-dark p-3 md:p-4 rounded-xl shadow-card border border-brand-border animate-float z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                  <TrendUp size={18} weight="bold" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500">Conversion</p>
                  <p className="font-bold text-white text-sm">+124%</p>
                </div>
              </div>
            </div>

            <div className="absolute left-2 bottom-6 md:-left-4 md:bottom-20 glass-dark p-3 md:p-4 rounded-xl shadow-card border border-brand-border animate-float-delayed z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <Users size={18} weight="bold" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500">Reach</p>
                  <p className="font-bold text-white text-sm">2.5M+</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Tiles */}
          <div className="reveal reveal-delay-2 order-1 lg:order-2">
            <p className="text-xs font-bold text-brand-accent tracking-widest uppercase mb-4">
              Digital Marketing
            </p>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tighter mb-6 md:mb-8 leading-tight text-white">
              Your Brand, Amplified
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {services.map((s, i) => (
                <div
                  key={i}
                  onMouseEnter={() => setHovered(i)}
                  onFocus={() => setHovered(i)}
                  className={`flex min-h-[92px] flex-col items-start justify-between gap-3 p-3 sm:p-4 rounded-2xl cursor-pointer transition-all duration-200 border sm:flex-row sm:items-center sm:justify-start sm:min-h-0 ${
                    hovered === i
                      ? "bg-brand-accent/15 border-brand-accent/40 shadow-glow"
                      : "bg-brand-card border-brand-border hover:border-brand-accent/20 hover:bg-white/5"
                  }`}
                >
                  <span
                    className={`${hovered === i ? "text-brand-accent" : "text-gray-500"} transition-colors`}
                  >
                    {s.icon}
                  </span>
                  <span
                    className={`font-medium text-xs sm:text-sm leading-tight ${hovered === i ? "text-white" : "text-gray-300"} transition-colors`}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
