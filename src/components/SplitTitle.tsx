import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

export function SplitTitle({children}: {children: string}) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLHeadingElement>(null)
  const visible = useInView(ref, {once: true, amount: .2})
  return <h2 ref={ref} className="split-title" aria-label={children}>
    {children.split(' ').map((word,i)=><span className="split-word" key={i} aria-hidden="true"><motion.span
      initial={reduced ? false : {y:'105%'}} animate={{y: reduced || visible ? 0 : '105%'}}
      transition={{duration:.55, delay:i*.07, ease:[.22,1,.36,1]}}>{word}</motion.span></span>)}
  </h2>
}

