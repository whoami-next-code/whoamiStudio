import { Marquee } from '../ui/marquee'
import { tools } from '../../data'

export function ToolsMarquee() {
  return (
    <div className="relative overflow-hidden border-y border-ink/10 bg-ink py-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(159,62,32,0.15)_0%,transparent_35%,transparent_65%,rgba(21,57,154,0.2)_100%)]"
      />
      <Marquee>
        {tools.map((tool) => (
          <span
            key={tool}
            className="font-display text-xl font-semibold tracking-tight text-white/90"
          >
            {tool}
          </span>
        ))}
      </Marquee>
    </div>
  )
}
