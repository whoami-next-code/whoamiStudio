import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { projects } from '../../data'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Reveal } from '../motion/Reveal'
import { SectionTitle } from '../ui/SectionTitle'

gsap.registerPlugin(ScrollTrigger)

export function ProjectsSection() {
  const reduce = usePrefersReducedMotion()
  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduce) return
    const mq = window.matchMedia('(min-width: 1024px)')
    if (!mq.matches || !pinRef.current || !trackRef.current) return

    const track = trackRef.current
    const ctx = gsap.context(() => {
      const getScroll = () => track.scrollWidth - window.innerWidth + 120
      gsap.to(track, {
        x: () => -getScroll(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinRef.current,
          start: 'top top',
          end: () => `+=${getScroll()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
    }, pinRef)

    const onResize = () => ScrollTrigger.refresh()
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      ctx.revert()
    }
  }, [reduce])

  return (
    <section id="proyectos" className="px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl lg:hidden">
        <SectionTitle mark="Proyectos" title="Catálogo, showroom, tienda, landing, app y blog" />
        <div className="mt-10 grid gap-5">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05}>
              <ProjectCard project={project} large={index === 0} />
            </Reveal>
          ))}
        </div>
      </div>

      <div ref={pinRef} className="relative hidden lg:block">
        <div className="mx-auto mb-12 max-w-6xl px-8">
          <SectionTitle
            mark="Proyectos"
            title="Catálogo, showroom, tienda, landing, app y blog"
            description="Desliza hacia abajo para recorrer el portafolio."
          />
        </div>
        <div className="overflow-hidden pl-8">
          <div ref={trackRef} className="flex w-max gap-6 pr-24">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={index === 0 ? 'w-[min(72vw,56rem)] shrink-0' : 'w-[min(42vw,28rem)] shrink-0'}
              >
                <ProjectCard project={project} large={index === 0} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({
  project,
  large,
}: {
  project: (typeof projects)[number]
  large?: boolean
}) {
  const content = (
    <>
      <img
        src={project.image}
        alt={project.alt}
        width={1200}
        height={900}
        loading="lazy"
        className={`w-full object-cover transition duration-700 group-hover:scale-[1.04] ${
          large ? 'aspect-[16/9] min-h-80' : 'aspect-[4/3]'
        }`}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(21,32,51,0.92)_100%)] opacity-90 transition group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          {project.stack.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-white/90 backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
          {'url' in project && project.url ? (
            <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
              Ver sitio <ArrowUpRight size={12} aria-hidden="true" />
            </span>
          ) : null}
        </div>
        <p className="mt-3 text-sm text-white/75">{project.type}</p>
        <h3 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">{project.title}</h3>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/85">{project.text}</p>
      </div>
    </>
  )

  const className =
    'group relative block overflow-hidden rounded-[1.75rem] border border-line/80 bg-card shadow-[0_28px_60px_-38px_rgba(21,32,51,0.5)] ring-1 ring-ink/[0.03] no-underline'

  if ('url' in project && project.url) {
    return (
      <a href={project.url} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    )
  }

  return <article className={className}>{content}</article>
}
