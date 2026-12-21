import type { PointerEvent } from 'react'

const enabled = () => window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches
export function magnetMove(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse' || !enabled()) return
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mag-x', (e.clientX - r.left - r.width/2) * .17 + 'px')
  e.currentTarget.style.setProperty('--mag-y', (e.clientY - r.top - r.height/2) * .23 + 'px')
}
export function magnetReset(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.removeProperty('--mag-x'); e.currentTarget.style.removeProperty('--mag-y')
}
export function tiltMove(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse' || !enabled()) return
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--tilt-x', (0.5 - (e.clientY-r.top)/r.height)*9 + 'deg')
  e.currentTarget.style.setProperty('--tilt-y', ((e.clientX-r.left)/r.width - .5)*9 + 'deg')
}
export function tiltReset(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.removeProperty('--tilt-x'); e.currentTarget.style.removeProperty('--tilt-y')
}

