import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'

export function SectionMark({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-copper uppercase">
      <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-copper to-transparent" />
      {children}
    </p>
  )
}

export function PillButton({
  href,
  children,
  tone = 'solid',
}: {
  href: string
  children: ReactNode
  tone?: 'solid' | 'ghost'
}) {
  const solid = tone === 'solid'
  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`group relative inline-flex min-h-14 items-center overflow-hidden rounded-full py-1 pr-1 pl-6 text-sm font-semibold no-underline ${
        solid
          ? 'bg-[linear-gradient(135deg,#A93E17_0%,#15399A_100%)] text-white shadow-[0_24px_55px_-22px_rgba(21,57,154,0.6)]'
          : 'border border-line bg-card/80 text-ink backdrop-blur-sm hover:border-copper/50'
      }`}
    >
      {solid ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition duration-500 group-hover:opacity-100"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent group-hover:animate-[shimmer_1.2s_ease-out_forwards]" />
        </span>
      ) : null}
      {!solid ? (
        <span
          aria-hidden="true"
          className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(120px circle at var(--mx,50%) var(--my,50%), rgba(159,62,32,0.08), transparent 60%)',
          }}
        />
      ) : null}
      <span className="relative z-10">{children}</span>
      <span
        className={`relative z-10 ml-4 grid size-12 place-items-center rounded-full transition duration-300 ${
          solid
            ? 'bg-ink text-white group-hover:rotate-45'
            : 'bg-[linear-gradient(135deg,#A93E17_0%,#15399A_100%)] text-white group-hover:scale-110'
        }`}
      >
        <ArrowUpRight size={18} aria-hidden="true" />
      </span>
    </motion.a>
  )
}

export function Logo() {
  return (
    <a href="#inicio" className="group flex items-center gap-3 no-underline">
      <span className="relative grid size-10 place-items-center overflow-hidden rounded-full bg-[linear-gradient(135deg,#A93E17_0%,#15399A_100%)] font-display text-lg font-semibold text-white shadow-lg">
        <span className="absolute inset-0 bg-white/20 opacity-0 transition group-hover:opacity-100" />
        W
      </span>
      <span>
        <strong className="block font-display text-lg leading-none font-semibold tracking-tight text-ink">
          WhoamiStudios
        </strong>
        <span className="text-xs text-muted">Estudio digital</span>
      </span>
    </a>
  )
}
