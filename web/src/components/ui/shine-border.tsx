import { cn } from '../../lib/utils'

export function ShineBorder({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-shine pointer-events-none absolute inset-0 rounded-[inherit] p-px',
        className,
      )}
      style={{
        backgroundImage:
          'radial-gradient(transparent, transparent, #e8c98a, #c46a3a, transparent, transparent)',
        backgroundSize: '300% 300%',
        WebkitMask:
          'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
      }}
    />
  )
}
