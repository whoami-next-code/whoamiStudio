import { Reveal } from '../motion/Reveal'
import { SectionTitle } from '../ui/SectionTitle'

const pillars = [
  {
    title: 'Desarrollo',
    text: 'Páginas, paneles, tiendas y apps. La persona del negocio entra y publica sin pedir un cambio de código.',
    accent: 'from-copper/15 to-navy/5',
  },
  {
    title: 'Soporte',
    text: 'El equipo del local: limpieza, redes, fallos y copias. En el sitio o a distancia.',
    accent: 'from-navy/10 to-copper/10',
  },
]

export function ApproachSection() {
  return (
    <section className="relative overflow-hidden px-5 pb-24 sm:px-8 lg:pb-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <Reveal className="relative order-2 lg:order-1 lg:pb-14">
          <div className="relative overflow-hidden rounded-[2rem] ring-1 ring-ink/5">
            <img
              src="/media/proyecto-merced.jpg"
              alt="Verduras de mercado junto a una tablet con una pantalla abstracta."
              className="aspect-[5/4] w-full object-cover transition duration-700 hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(18,26,46,0.35)_100%)]" />
          </div>
          <img
            src="/media/proyecto-lcda.jpg"
            alt=""
            className="absolute -bottom-6 left-4 w-44 rounded-2xl border-4 border-paper object-cover shadow-2xl sm:left-8"
          />
          <img
            src="/template/slider_shape02.png"
            alt=""
            className="absolute -top-8 -right-4 z-10 hidden w-28 sm:block"
          />
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionTitle
            mark="Cómo trabajamos"
            title="Un sitio que se administra y un equipo que no se queda solo"
          />
          <div className="mt-10 space-y-4">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.1}>
                <article
                  className={`group rounded-2xl border border-line bg-gradient-to-br ${pillar.accent} bg-card/90 p-6 transition duration-300 hover:-translate-y-0.5 hover:border-copper/40 hover:shadow-lg`}
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-1 font-display text-2xl font-bold text-ink/15">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="text-xl font-semibold">{pillar.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.text}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
