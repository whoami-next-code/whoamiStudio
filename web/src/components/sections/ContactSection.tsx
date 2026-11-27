import { ArrowUpRight, Mail } from 'lucide-react'
import type { FormEvent } from 'react'
import { motion } from 'motion/react'
import { Reveal } from '../motion/Reveal'
import { ShineBorder } from '../ui/shine-border'

function onContact(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const data = new FormData(event.currentTarget)
  const body = `Nombre: ${String(data.get('nombre')).trim()}\nCorreo: ${String(data.get('correo')).trim()}\n\n${String(data.get('mensaje')).trim()}`
  window.location.href = `mailto:contacto@whoamistudios.com?subject=${encodeURIComponent('Proyecto para WhoamiStudios')}&body=${encodeURIComponent(body)}`
}

export function ContactSection() {
  return (
    <section id="contacto" className="px-5 py-16 sm:px-8 lg:py-24">
      <Reveal>
        <div className="relative mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] bg-[linear-gradient(125deg,#A93E17_0%,#6D4AE8_45%,#15399A_100%)] lg:grid-cols-[0.9fr_1.1fr]">
          <ShineBorder className="opacity-60" />
          <div className="relative p-8 text-white sm:p-10">
            <Mail aria-hidden="true" className="opacity-90" />
            <h2 className="mt-5 text-[clamp(2rem,3.5vw,3rem)] font-semibold text-white">
              Hablemos del siguiente encargo
            </h2>
            <p className="mt-4 max-w-md text-white/90">
              Cuéntanos qué hay que construir o qué equipo está fallando. El formulario abre tu correo hacia el estudio.
            </p>
            <a
              href="mailto:contacto@whoamistudios.com"
              className="mt-8 inline-flex text-sm font-semibold text-white no-underline underline-offset-4 hover:underline"
            >
              contacto@whoamistudios.com
            </a>
          </div>

          <form
            onSubmit={onContact}
            className="relative m-3 grid gap-4 rounded-[1.5rem] border border-white/10 bg-card/95 p-6 text-ink backdrop-blur-md sm:m-4 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-medium">
                Nombre
                <input
                  name="nombre"
                  required
                  maxLength={80}
                  autoComplete="name"
                  className="min-h-12 rounded-xl border border-line bg-paper/80 px-3 transition focus:border-copper focus:ring-2 focus:ring-copper/20"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Correo
                <input
                  name="correo"
                  type="email"
                  required
                  maxLength={120}
                  autoComplete="email"
                  className="min-h-12 rounded-xl border border-line bg-paper/80 px-3 transition focus:border-copper focus:ring-2 focus:ring-copper/20"
                />
              </label>
            </div>
            <label className="grid gap-1.5 text-sm font-medium">
              Proyecto
              <textarea
                name="mensaje"
                required
                maxLength={2000}
                className="min-h-32 rounded-xl border border-line bg-paper/80 px-3 py-3 transition focus:border-copper focus:ring-2 focus:ring-copper/20"
              />
            </label>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-[linear-gradient(135deg,#A93E17_0%,#15399A_100%)] px-6 font-semibold text-white shadow-lg"
            >
              Preparar correo <ArrowUpRight size={16} aria-hidden="true" />
            </motion.button>
          </form>
        </div>
      </Reveal>
    </section>
  )
}
