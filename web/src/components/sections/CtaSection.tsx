import { Reveal } from '../motion/Reveal'
import { PillButton, SectionMark } from '../ui/brand'

export function CtaSection() {
  return (
    <section className="px-5 pb-10 sm:px-8">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-line bg-[linear-gradient(135deg,rgba(255,255,255,0.95),rgba(239,232,222,0.9))] px-6 py-20 text-center sm:px-12">
          <img
            src="/template/cta-ani-img-01.png"
            alt=""
            className="pointer-events-none absolute -top-8 left-6 hidden w-28 animate-[drift_8s_ease-in-out_infinite] sm:block"
          />
          <img
            src="/template/cta-ani-img-03.png"
            alt=""
            className="pointer-events-none absolute right-6 -bottom-10 hidden w-32 animate-[drift_9s_ease-in-out_infinite] sm:block"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(21,57,154,0.08),transparent_55%)]"
          />
          <div className="relative">
            <SectionMark>Siguiente encargo</SectionMark>
            <h2 className="mx-auto mt-5 max-w-2xl text-[clamp(2rem,3.8vw,3.35rem)] font-semibold">
              El sitio, el panel o el equipo que se trabó
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <PillButton href="#contacto">Escribir</PillButton>
              <PillButton href="#proyectos" tone="ghost">
                Ver el trabajo
              </PillButton>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
