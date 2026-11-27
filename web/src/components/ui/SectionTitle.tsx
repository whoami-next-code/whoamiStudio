import type { ReactNode } from 'react'
import { Reveal } from '../motion/Reveal'
import { SectionMark } from './brand'

export function SectionTitle({
  mark,
  title,
  description,
  align = 'left',
}: {
  mark: string
  title: string
  description?: ReactNode
  align?: 'left' | 'center'
}) {
  const centered = align === 'center'
  return (
    <Reveal className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'}>
      <SectionMark>{mark}</SectionMark>
      <h2
        className={`mt-5 text-[clamp(2.15rem,4.2vw,3.55rem)] font-semibold leading-[1.02] ${
          centered ? '' : 'max-w-3xl'
        }`}
      >
        {title}
      </h2>
      {description ? <p className={`mt-4 text-muted ${centered ? 'mx-auto max-w-lg' : 'max-w-xl'}`}>{description}</p> : null}
    </Reveal>
  )
}
