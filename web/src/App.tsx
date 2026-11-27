import { CursorAura } from './components/effects/CursorAura'
import { ScrollProgress } from './components/effects/ScrollProgress'
import { SiteFooter } from './components/layout/SiteFooter'
import { SiteHeader } from './components/layout/SiteHeader'
import { ApproachSection } from './components/sections/ApproachSection'
import { ContactSection } from './components/sections/ContactSection'
import { CtaSection } from './components/sections/CtaSection'
import { FaqSection } from './components/sections/FaqSection'
import { HeroSection } from './components/sections/HeroSection'
import { ProcessSection } from './components/sections/ProcessSection'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { ServicesSection } from './components/sections/ServicesSection'
import { StudioSection } from './components/sections/StudioSection'
import { ToolsMarquee } from './components/sections/ToolsMarquee'
import { useSmoothScroll } from './hooks/useSmoothScroll'

export default function App() {
  useSmoothScroll()

  return (
    <div className="mesh-page relative min-h-svh overflow-x-clip text-ink">
      <ScrollProgress />
      <CursorAura />
      <a
        href="#contenido"
        className="absolute top-4 left-4 z-[70] -translate-y-24 rounded-full bg-copper px-4 py-2 text-sm font-semibold text-white focus:translate-y-0"
      >
        Saltar al contenido
      </a>

      <SiteHeader />

      <main id="contenido">
        <HeroSection />
        <ToolsMarquee />
        <StudioSection />
        <ApproachSection />
        <ServicesSection />
        <ProjectsSection />
        <ProcessSection />
        <FaqSection />
        <CtaSection />
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  )
}
