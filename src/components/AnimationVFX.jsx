import { useReveal } from "../hooks/useReveal";

const vfxCards = [
  {
    img: "3d-animation.jpg",
    title: "2D & 3D Animation",
  },
  {
    img: "motion-graphics.jpg",
    title: "Motion Graphics",
  },
  {
    img: "vfx.jpg",
    title: "Visual Effects (VFX)",
  },
];

export default function AnimationVFX() {
  const ref = useReveal();

  return (
    <section className="py-16 md:py-28 bg-[#111111]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 md:mb-12 reveal">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4 text-white">
              Animation & VFX
            </h2>
            <p className="text-gray-400 text-base md:text-lg max-w-xl">
              Bringing imagination to life with cutting-edge visual technology
              and design.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
          {vfxCards.map((card, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 1} rounded-2xl md:rounded-[2rem] relative overflow-hidden group h-[210px] sm:h-[260px] md:h-[400px] shadow-card border border-brand-border ${i === 2 ? "col-span-2 md:col-span-1" : ""}`}
            >
              <img
                src={card.img}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4 md:p-8 w-full">
                <h3 className="text-white text-base sm:text-lg md:text-2xl font-bold mb-3 leading-tight">
                  {card.title}
                </h3>
                <div className="w-10 h-1 bg-brand-accent rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
