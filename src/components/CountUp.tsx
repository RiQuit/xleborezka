import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'

export function CountUp({value}: {value: number}) {
  const ref = useRef<HTMLSpanElement>(null)
  const visible = useInView(ref, {once: true})
  const reduced = useReducedMotion()
  const number = useMotionValue(reduced ? value : 0)
  const spring = useSpring(number, {stiffness: 85, damping: 22})
  const display = useTransform(spring, n => Math.round(n).toLocaleString('ru-RU'))
  useEffect(() => { if (visible || reduced) number.set(value) }, [value, visible, reduced, number])
  return <motion.span ref={ref} aria-label={String(value)}>{reduced ? value.toLocaleString('ru-RU') : display}</motion.span>
}

