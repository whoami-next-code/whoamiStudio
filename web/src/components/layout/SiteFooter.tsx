import { Logo } from '../ui/brand'
import { nav } from '../../data'

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted">Sitios administrativos y soporte técnico.</p>
        </div>
        <nav className="grid content-start gap-2 text-sm" aria-label="Pie">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-muted no-underline transition hover:text-copper">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="text-sm text-muted">
          <p className="font-semibold text-ink">Contacto</p>
          <a href="mailto:contacto@whoamistudios.com" className="mt-2 inline-flex text-muted no-underline hover:text-ink">
            contacto@whoamistudios.com
          </a>
          <p className="mt-6">© 2026 WhoamiStudios</p>
        </div>
      </div>
    </footer>
  )
}
