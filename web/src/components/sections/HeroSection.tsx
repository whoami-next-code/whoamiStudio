import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { AmbientScene } from '../effects/AmbientScene'
import { HeroTitle } from '../motion/HeroTitle'
import { Reveal } from '../motion/Reveal'
import { PillButton, SectionMark } from '../ui/brand'
import { BorderBeam } from '../ui/border-beam'
import { NumberTicker } from '../ui/number-ticker'

gsap.registerPlugin(ScrollTrigger)

export function HeroSection() {
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const springX = useSpring(pointerX, { stiffness: 100, damping: 22 })
  const springY = useSpring(pointerY, { stiffness: 100, damping: 22 })
  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-7, 7])

  useEffect(() => {
    if (reduce || !sectionRef.current || !visualRef.current) return
    const ctx = gsap.context(() => {
      gsap.to(visualRef.current, {
        y: -56,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [reduce])

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative min-h-[94svh] overflow-hidden pt-4 pb-20 sm:pt-8 lg:pb-28"
      onPointerMove={(event) => {
        if (reduce) return
        const rect = event.currentTarget.getBoundingClientRect()
        pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
        pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
      }}
    >
      <div className="hero-grid absolute inset-0 opacity-80" aria-hidden="true" />
      <AmbientScene />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:min-h-[calc(94svh-6rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
        <div>
          <Reveal delay={0.04}>
            <SectionMark>Estudio de sitios y soporte</SectionMark>
          </Reveal>
          <div className="mt-6">
            <HeroTitle />
          </div>
          <Reveal delay={0.2} y={18}>
            <p className="mt-8 max-w-[36rem] text-[1.125rem] leading-relaxed text-muted">
              Construimos páginas con panel de administración y damos soporte técnico cuando el hardware o el sitio se
              traban.
            </p>
          </Reveal>
          <Reveal delay={0.28} className="mt-10 flex flex-wrap gap-3">
            <PillButton href="#proyectos">Ver proyectos</PillButton>
            <PillButton href="#contacto" tone="ghost">
              Escribir al estudio
            </PillButton>
          </Reveal>

          <Reveal delay={0.34} className="mt-14 grid grid-cols-2 gap-4 sm:max-w-md">
            <div className="rounded-2xl border border-line/90 bg-card/80 p-4 backdrop-blur-sm">
              <p className="flex items-baseline gap-0.5 font-display text-4xl font-bold text-ink">
                <NumberTicker value={6} />
                <span className="text-brand-gradient">+</span>
              </p>
              <p className="mt-1 text-xs text-muted">Proyectos en producción</p>
            </div>
            <div className="rounded-2xl border border-line/90 bg-card/80 p-4 backdrop-blur-sm">
              <p className="font-display text-4xl font-bold text-ink">
                <NumberTicker value={2} />
              </p>
              <p className="mt-1 text-xs text-muted">Oficios integrados</p>
            </div>
          </Reveal>
        </div>

        <div ref={visualRef} className="relative lg:pt-6">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2.5rem] bg-[linear-gradient(135deg,rgba(159,62,32,0.35),rgba(21,57,154,0.35))] opacity-60 blur-2xl"
          />
          <img
            src="/template/slider-glob.png"
            alt=""
            className="absolute -top-6 -right-2 z-20 hidden w-20 opacity-90 lg:block"
          />
          <img
            src="/template/who-ani-01.png"
            alt=""
            className="absolute -bottom-4 -left-2 z-20 hidden w-32 lg:block"
          />
          <motion.div
            style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1400 }}
            className="relative [transform-style:preserve-3d]"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/40 bg-card shadow-[0_50px_100px_-45px_rgba(15,42,110,0.65)] ring-1 ring-ink/5">
              <BorderBeam />
              <img
                src="/media/hero-panel.jpg"
                alt="Composición de un panel de administración, con marcos en índigo y cian y sin texto."
                width={1280}
                height={720}
                fetchPriority="high"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.08)_0%,transparent_45%,rgba(18,26,46,0.2)_100%)]" />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20, x: -8 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ delay: 0.55, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-6 left-4 z-30 max-w-[15rem] rounded-2xl border border-line/80 bg-card/95 p-4 shadow-2xl backdrop-blur-md sm:left-0"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-copper">Panel en vivo</p>
              <p className="mt-1.5 text-sm leading-snug text-ink">Publicación, inventario y atención en el mismo sitio.</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <a
        href="#estudio"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium text-muted no-underline transition hover:text-ink lg:flex"
      >
        <span>Explorar</span>
        <ChevronDown size={16} className="animate-[drift_2s_ease-in-out_infinite]" aria-hidden="true" />
      </a>
    </section>
  )
}
