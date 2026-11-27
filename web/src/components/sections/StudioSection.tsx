import { NumberTicker } from '../ui/number-ticker'
import { SectionTitle } from '../ui/SectionTitle'
import { Reveal } from '../motion/Reveal'

export function StudioSection() {
  return (
    <section id="estudio" className="relative px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-12 lg:items-start">
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <SectionTitle
            mark="El estudio"
            title="Pantalla y equipo, en el mismo taller"
            description="Un solo contacto para lo que se ve en la web y para lo que falla en el mostrador o la oficina."
          />
          <a
            href="#oficio"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-copper no-underline hover:text-copper-deep"
          >
            Ver el oficio
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.08}>
            <blockquote className="relative overflow-hidden rounded-[2rem] border border-line bg-card p-8 shadow-[0_40px_80px_-50px_rgba(21,32,51,0.45)] sm:p-10">
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 h-32 w-32 bg-[radial-gradient(circle,rgba(159,62,32,0.12),transparent_70%)]"
              />
              <p className="relative text-2xl leading-snug font-medium text-ink sm:text-[1.8rem]">
                WhoamiStudios combina desarrollo web con soporte técnico.{' '}
                <span className="text-brand-gradient">El mismo estudio que publica el panel</span> también responde
                cuando un equipo se queda corto.
              </p>
            </blockquote>
          </Reveal>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            <Reveal delay={0.12}>
              <li className="group relative overflow-hidden rounded-2xl border border-line bg-soft p-5 transition duration-300 hover:-translate-y-1 hover:border-copper/35 hover:shadow-xl">
                <p
                  aria-hidden="true"
                  className="absolute -right-2 -bottom-4 font-display text-7xl font-bold text-ink/[0.04]"
                >
                  06
                </p>
                <img src="/template/slider-glob.png" alt="" className="relative size-14 object-contain" />
                <p className="relative mt-4 font-display text-4xl font-bold text-ink">
                  <NumberTicker value={6} />
                </p>
                <p className="relative text-sm text-muted">Proyectos publicados</p>
              </li>
            </Reveal>
            <Reveal delay={0.18}>
              <li className="group relative overflow-hidden rounded-2xl border border-line bg-soft p-5 transition duration-300 hover:-translate-y-1 hover:border-copper/35 hover:shadow-xl">
                <p
                  aria-hidden="true"
                  className="absolute -right-2 -bottom-4 font-display text-7xl font-bold text-ink/[0.04]"
                >
                  02
                </p>
                <img src="/template/cta-ani-img-01.png" alt="" className="relative size-14 object-contain" />
                <p className="relative mt-4 font-display text-4xl font-bold text-ink">
                  <NumberTicker value={2} />
                </p>
                <p className="relative text-sm text-muted">Oficios: web y soporte</p>
              </li>
            </Reveal>
          </ul>
        </div>
      </div>
    </section>
  )
}
