import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import { steps } from '../../data'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Reveal } from '../motion/Reveal'
import { SectionTitle } from '../ui/SectionTitle'

gsap.registerPlugin(ScrollTrigger)

export function ProcessSection() {
  const reduce = usePrefersReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduce || !sectionRef.current || !lineRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 40%',
            scrub: 1,
          },
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [reduce])

  return (
    <section id="proceso" ref={sectionRef} className="relative px-5 pb-24 sm:px-8 lg:pb-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle align="center" mark="Proceso" title="Del primer mensaje a la entrega" />

        <div className="relative mt-16 hidden lg:block">
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-8 right-8 left-8 h-0.5 origin-left bg-gradient-to-r from-copper via-navy to-gold"
          />
          <ol className="grid grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <ProcessStep key={step.title} step={step} index={index} variant="desktop" />
            ))}
          </ol>
        </div>

        <ol className="mt-12 space-y-6 lg:hidden">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.08}>
              <ProcessStep step={step} index={index} variant="mobile" />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ProcessStep({
  step,
  index,
  variant,
}: {
  step: (typeof steps)[number]
  index: number
  variant: 'desktop' | 'mobile'
}) {
  if (variant === 'mobile') {
    return (
      <li className="relative border-l-2 border-copper/30 pl-6">
        <span className="absolute -left-[9px] top-0 size-4 rounded-full border-2 border-paper bg-copper" />
        <p className="font-mono text-xs font-semibold text-copper">Paso {String(index + 1).padStart(2, '0')}</p>
        <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
        <p className="mt-2 text-sm text-muted">{step.text}</p>
      </li>
    )
  }

  return (
    <li className="rounded-2xl border border-line bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-6 flex size-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,#A93E17,#15399A)] font-mono text-xs font-bold text-white">
        {String(index + 1).padStart(2, '0')}
      </div>
      <h3 className="text-xl font-semibold">{step.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{step.text}</p>
    </li>
  )
}
