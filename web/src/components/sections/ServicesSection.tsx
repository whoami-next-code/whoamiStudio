import { services } from '../../data'
import { MagicCard } from '../ui/magic-card'
import { Reveal } from '../motion/Reveal'
import { PillButton } from '../ui/brand'
import { SectionTitle } from '../ui/SectionTitle'

const layout = ['md:col-span-2 md:row-span-2', 'md:col-span-1', 'md:col-span-1', 'md:col-span-2'] as const

export function ServicesSection() {
  return (
    <section id="oficio" className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(235,228,216,0.65)_50%,transparent_100%)]"
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle mark="Oficio" title="Del panel al equipo que lo usa" />
          <Reveal delay={0.08} className="pb-1">
            <PillButton href="#contacto" tone="ghost">
              Encargar
            </PillButton>
          </Reveal>
        </div>

        <div className="mt-14 grid auto-rows-fr gap-4 md:grid-cols-3">
          {services.map((service, index) => {
            const featured = index === 0
            return (
              <Reveal key={service.title} delay={index * 0.06} className={layout[index] ?? ''}>
                <MagicCard
                  className={`group flex h-full min-h-[17rem] flex-col justify-between p-7 transition duration-300 hover:-translate-y-1 ${
                    featured
                      ? 'border-ink/10 bg-ink text-white shadow-[0_40px_80px_-40px_rgba(18,26,46,0.8)] hover:shadow-[0_50px_90px_-35px_rgba(159,62,32,0.45)]'
                      : 'bg-card hover:shadow-[0_28px_60px_-32px_rgba(159,62,32,0.3)]'
                  }`}
                >
                  <div>
                    <p className={`font-mono text-xs ${featured ? 'text-gold' : 'text-copper/80'}`}>
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className={`mt-3 max-w-sm text-2xl font-semibold ${featured ? 'text-white' : ''}`}>
                      {service.title}
                    </h3>
                    <p className={`mt-3 max-w-md text-sm leading-relaxed ${featured ? 'text-white/75' : 'text-muted'}`}>
                      {service.text}
                    </p>
                  </div>
                  <div
                    className={`mt-8 overflow-hidden rounded-xl ${featured ? 'ring-1 ring-white/10' : 'border border-line/80'}`}
                  >
                    <img
                      src={service.image}
                      alt=""
                      className="h-36 w-full object-cover object-left transition duration-500 group-hover:scale-[1.04] md:h-44"
                    />
                  </div>
                </MagicCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
