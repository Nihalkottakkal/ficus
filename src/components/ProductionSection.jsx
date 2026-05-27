import { useReveal } from '../hooks/useReveal'
import {
  Buildings, MonitorPlay, Lightbulb, FilmStrip,
  PresentationChart, UsersThree, Popcorn, DeviceMobile,
} from '@phosphor-icons/react'

const cards = [
  {
    id: 'corporate',
    span: 'md:col-span-2 md:row-span-2',
    bg: 'bg-brand-card',
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop',
    icon: <Buildings size={28} />,
    title: 'Corporate Videos',
    desc: 'Premium profiles and overviews.',
    dark: false,
  },
  {
    id: 'social',
    span: '',
    icon: <MonitorPlay size={28} className="text-brand-accent" />,
    title: 'Social Media Films',
    desc: 'High-converting ad content.',
  },
  {
    id: 'campaign',
    span: '',
    icon: <Lightbulb size={28} className="text-brand-accent" />,
    title: 'Campaign Videos',
    desc: 'Concept & execution.',
  },
  {
    id: 'docs',
    span: 'md:col-span-2',
    dark: true,
    icon: <FilmStrip size={32} className="text-brand-accentLight" />,
    title: 'Documentaries & Brand Stories',
    desc: 'Deep, narrative-driven content that builds lasting connections.',
  },
  {
    id: 'explainer',
    span: '',
    icon: <PresentationChart size={28} className="text-brand-accent" />,
    title: 'Explainer Videos',
    desc: 'Product & Service.',
  },
  {
    id: 'testimonials',
    span: '',
    icon: <UsersThree size={28} className="text-brand-accent" />,
    title: 'Testimonials',
    desc: 'Case study films.',
  },
  {
    id: 'theatre',
    span: '',
    icon: <Popcorn size={28} className="text-brand-accent" />,
    title: 'Theatre Ads',
    desc: 'Cinematic commercials.',
  },
  {
    id: 'reels',
    span: '',
    icon: <DeviceMobile size={28} className="text-brand-accent" />,
    title: 'Reels & Shorts',
    desc: 'Short-form content.',
  },
]

export default function ProductionSection() {
  const ref = useReveal()

  return (
    <section id="services" className="py-16 md:py-28 bg-[#111111]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16 reveal">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4 text-white">
            Full-Suite Production
          </h2>
          <p className="text-gray-400 text-base md:text-lg">
            Modern cinematic storytelling designed for impact across all platforms.
          </p>
        </div>

        <div className="reveal grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5 auto-rows-[160px] sm:auto-rows-[180px] md:auto-rows-[200px]">
          {cards.map((card) => {
            if (card.img) {
              return (
                <div
                  key={card.id}
                  className={`${card.span} rounded-2xl md:rounded-3xl bg-brand-card relative overflow-hidden group border border-brand-border flex flex-col justify-end col-span-2 md:col-span-2 md:row-span-2`}
                >
                  <img
                    src={card.img}
                    alt={card.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-40 transition-opacity duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="relative z-10 p-4 md:p-6">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-brand-accent/20 border border-brand-accent/30 rounded-full flex items-center justify-center mb-3 md:mb-4 text-brand-accent">
                      {card.icon}
                    </div>
                    <h3 className="text-lg md:text-xl font-bold mb-1 text-white">{card.title}</h3>
                    <p className="text-sm text-gray-400">{card.desc}</p>
                  </div>
                </div>
              )
            }

            if (card.dark) {
              return (
                <div
                  key={card.id}
                  className={`${card.span} rounded-2xl md:rounded-3xl bg-gradient-to-r from-brand-accent/20 to-brand-card border border-brand-accent/20 p-4 md:p-8 relative overflow-hidden group flex items-center col-span-2 md:col-span-2`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-brand-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    {card.icon}
                    <h3 className="text-lg md:text-2xl font-bold mt-3 md:mt-4 mb-2 text-white">{card.title}</h3>
                    <p className="text-gray-400 text-sm max-w-sm">{card.desc}</p>
                  </div>
                </div>
              )
            }

            return (
              <div
                key={card.id}
                className={`${card.span} rounded-2xl md:rounded-3xl bg-brand-card border border-brand-border p-4 md:p-8 hover:border-brand-accent/30 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group shadow-card`}
              >
                {card.icon}
                <div>
                  <h3 className="font-bold text-sm sm:text-base md:text-lg mb-1 text-white leading-tight">{card.title}</h3>
                  <p className="text-xs text-gray-500">{card.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
