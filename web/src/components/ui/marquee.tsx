import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

export function Marquee({
  children,
  className,
  pauseOnHover = true,
}: {
  children: ReactNode
  className?: string
  pauseOnHover?: boolean
}) {
  return (
    <div
      className={cn(
        'flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]',
        pauseOnHover && 'group',
        className,
      )}
    >
      <div className="animate-marquee flex shrink-0 gap-10 pr-10 group-hover:[animation-play-state:paused]">
        {children}
      </div>
      <div
        aria-hidden="true"
        className="animate-marquee flex shrink-0 gap-10 pr-10 group-hover:[animation-play-state:paused]"
      >
        {children}
      </div>
    </div>
  )
}
