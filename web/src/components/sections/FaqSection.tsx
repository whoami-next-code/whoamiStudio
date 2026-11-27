import { AnimatePresence, motion } from 'motion/react'
import { Minus, Plus } from 'lucide-react'
import { useState } from 'react'
import { faqs } from '../../data'
import { Reveal } from '../motion/Reveal'

export function FaqSection() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <section id="preguntas" className="px-5 pb-24 sm:px-8 lg:pb-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:items-start">
        <Reveal className="lg:sticky lg:top-28">
          <h2 className="font-display text-[clamp(4rem,11vw,8.5rem)] leading-[0.9] font-semibold tracking-tight text-ink/[0.07]">
            FAQ
          </h2>
          <p className="mt-6 max-w-xs text-muted">Respuestas directas antes de escribir al estudio.</p>
        </Reveal>
        <div className="grid gap-3">
          {faqs.map((item, index) => {
            const open = openFaq === index
            return (
              <Reveal key={item.q} delay={index * 0.05}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-card transition duration-300 ${
                    open ? 'border-copper/40 shadow-[0_24px_50px_-32px_rgba(159,62,32,0.25)]' : 'border-line'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left text-base font-semibold"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? -1 : index)}
                    >
                      <span>
                        <span className="mr-3 font-mono text-sm text-copper">{String(index + 1).padStart(2, '0')}</span>
                        {item.q}
                      </span>
                      <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
                        {open ? <Minus size={18} className="mt-1 shrink-0" /> : <Plus size={18} className="mt-1 shrink-0" />}
                      </motion.span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-5 pb-5 pl-14 text-sm leading-relaxed text-muted">{item.a}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
