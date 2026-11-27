import { motion, useReducedMotion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1] as const

export function HeroTitle() {
  const reduce = useReducedMotion()

  if (reduce) {
    return (
      <h1 className="max-w-[14ch] text-[clamp(2.85rem,6vw,5.25rem)] font-semibold leading-[0.98] tracking-tight text-ink">
        Sitios que el negocio puede administrar
      </h1>
    )
  }

  return (
    <h1 className="max-w-[12ch] text-[clamp(2.85rem,6vw,5.25rem)] font-semibold leading-[0.98] tracking-tight text-ink">
      <motion.span
        className="block"
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
      >
        Sitios que el negocio
      </motion.span>
      <motion.span
        className="text-brand-gradient mt-1 block"
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.08, ease }}
      >
        puede administrar
      </motion.span>
    </h1>
  )
}
