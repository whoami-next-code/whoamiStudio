import { motion, useReducedMotion } from 'motion/react'

export function AmbientScene() {
  const reduce = useReducedMotion()

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(21,57,154,0.14),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_90%_20%,rgba(159,62,32,0.12),transparent_50%)]" />
      <div className="grain absolute inset-0 opacity-40" />
      {!reduce ? (
        <>
          <motion.div
            className="absolute -top-32 right-[-12%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(21,57,154,0.22)_0%,transparent_68%)] blur-3xl"
            animate={{ x: [0, 24, -12, 0], y: [0, -18, 10, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute top-1/3 -left-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(159,62,32,0.18)_0%,transparent_70%)] blur-3xl"
            animate={{ x: [0, 16, -8, 0], y: [0, 12, -16, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      ) : null}
    </div>
  )
}
