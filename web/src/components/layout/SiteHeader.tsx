import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Logo } from '../ui/brand'
import { nav } from '../../data'

export function SiteHeader() {
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menu) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenu(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu])

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <motion.div
        layout
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border px-3 py-2 transition duration-300 sm:px-4 ${
          scrolled
            ? 'border-line/80 bg-card/90 shadow-[0_20px_50px_-30px_rgba(21,32,51,0.5)] backdrop-blur-xl'
            : 'border-transparent bg-card/60 backdrop-blur-md'
        }`}
      >
        <Logo />
        <nav className="hidden items-center gap-7 text-sm text-muted lg:flex" aria-label="Secciones">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative no-underline transition duration-200 hover:text-ink after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-copper after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="#contacto"
            className="hidden min-h-11 items-center rounded-full bg-[linear-gradient(135deg,#121a2e_0%,#15399a_100%)] px-5 text-sm font-semibold text-white no-underline shadow-[0_12px_30px_-18px_rgba(21,57,154,0.8)] transition duration-200 hover:brightness-110 sm:inline-flex"
          >
            Hablemos
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line bg-card text-ink lg:hidden"
            aria-expanded={menu}
            aria-controls="menu-movil"
            onClick={() => setMenu((open) => !open)}
          >
            {menu ? <X size={18} /> : <Menu size={18} />}
            <span className="sr-only">{menu ? 'Cerrar menú' : 'Abrir menú'}</span>
          </button>
        </div>
      </motion.div>
      <AnimatePresence>
        {menu ? (
          <motion.nav
            id="menu-movil"
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-line bg-card/95 px-3 py-2 backdrop-blur-xl lg:hidden"
            aria-label="Secciones"
          >
            {nav.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.04 }}
                onClick={() => setMenu(false)}
                className="block rounded-2xl px-3 py-3 text-ink no-underline hover:bg-soft"
              >
                {item.label}
              </motion.a>
            ))}
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
