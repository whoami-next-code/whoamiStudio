import { cn } from '../../lib/utils'

export function BorderBeam({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-beam pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]',
        className,
      )}
    />
  )
}
