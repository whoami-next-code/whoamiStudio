import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react'
import { useMediaQuery } from '../../hooks/useMediaQuery'

export function CursorAura() {
  const reduce = useReducedMotion()
  const finePointer = useMediaQuery('(pointer: fine)')
  const wideScreen = useMediaQuery('(min-width: 1024px)')
  const enabled = finePointer && wideScreen && !reduce
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 180, damping: 22 })
  const sy = useSpring(y, { stiffness: 180, damping: 22 })

  useEffect(() => {
    if (!enabled) return
    const move = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[5] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(159,62,32,0.12)_0%,transparent_65%)] blur-2xl"
      style={{ x: sx, y: sy }}
    />
  )
}
