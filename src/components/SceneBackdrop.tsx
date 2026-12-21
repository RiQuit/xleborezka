import { useEffect, useId, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

export function SceneBackdrop({hero = false}: {hero?: boolean}) {
  const ref = useRef<HTMLDivElement>(null)
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const reduced = useReducedMotion()
  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    let x = 0, y = 0, frame = 0
    const draw = () => {
      frame = 0
      el.style.setProperty('--px', x + 'px')
      el.style.setProperty('--py', y + 'px')
      el.style.setProperty('--sy', Math.min(window.scrollY * .06, 55) + 'px')
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw) }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x = (e.clientX / window.innerWidth - .5) * 18
      y = (e.clientY / window.innerHeight - .5) * 18
      queue()
    }
    window.addEventListener('pointermove', move, {passive:true})
    window.addEventListener('scroll', queue, {passive:true})
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('scroll', queue); cancelAnimationFrame(frame) }
  }, [reduced])
  const icons = hero ? ['bean','spark','leaf','drop'] : ['bean','leaf','sugar','spark','bean','pastry']
  return <div ref={ref} className={'scene-backdrop ' + (hero ? 'backdrop-hero' : 'backdrop-page')} aria-hidden="true">
    <svg className="sprite-defs" width="0" height="0"><defs>
      <linearGradient id={id+'bean'} x2=".8" y2="1"><stop stopColor="#d29a65"/><stop offset=".5" stopColor="#895236"/><stop offset="1" stopColor="#593823"/></linearGradient>
      <symbol id={id+'-bean'} viewBox="0 0 64 64"><ellipse cx="32" cy="32" rx="18" ry="28" transform="rotate(35 32 32)" fill={`url(#${id}bean)`}/><path d="M43 10C18 27 36 37 19 54" stroke="#573523" strokeWidth="4" fill="none" strokeLinecap="round"/><path d="M41 11C19 27 34 36 19 51" stroke="#d19a69" strokeWidth="1.5" fill="none"/></symbol>
      <symbol id={id+'-leaf'} viewBox="0 0 64 64"><path d="M8 56Q2 12 57 5Q62 49 8 56Z" fill="#80996c"/><path d="M7 57L48 16M19 44L17 25M31 33L48 32" stroke="#bdc99b" strokeWidth="2" fill="none"/></symbol>
      <symbol id={id+'-spark'} viewBox="0 0 64 64"><path d="M32 2Q35 26 62 32Q35 37 32 62Q27 37 2 32Q27 27 32 2" fill="#e7ba77"/></symbol>
      <symbol id={id+'-drop'} viewBox="0 0 64 64"><path d="M32 3Q10 30 12 43Q14 61 32 61Q52 59 52 43Q53 31 32 3Z" fill="#be784c"/><path d="M21 39Q17 50 28 54" fill="none" stroke="#e9b786" strokeWidth="4" strokeLinecap="round"/></symbol>
      <symbol id={id+'-sugar'} viewBox="0 0 64 64"><path d="M8 20L33 8L57 21L31 34Z" fill="#fff4dd"/><path d="M8 20L31 34V58L8 43Z" fill="#dfcfaf"/><path d="M31 34L57 21V45L31 58Z" fill="#c6b392"/></symbol>
      <symbol id={id+'-pastry'} viewBox="0 0 64 64"><path d="M3 47Q0 24 20 17Q31 5 44 17Q61 24 61 47Q53 52 44 40Q32 47 20 39Q8 53 3 47Z" fill="#d4994d" stroke="#a4632c" strokeWidth="2"/><path d="M13 24Q22 30 20 41M23 15Q32 27 30 43M35 14Q43 27 42 40M47 22Q54 31 53 44" fill="none" stroke="#f4c078" strokeWidth="3"/></symbol>
    </defs></svg>
    <div className="blur-orb orb-one"/><div className="blur-orb orb-two"/>
    <div className="decor-layer">
      {icons.map((icon,i)=><div key={i} className={'decor-object decor-' + i}>
        <svg viewBox="0 0 64 64" className="decor-icon"><use href={`#${id}-${icon}`}/></svg>
      </div>)}
      <svg className="edge-bean" viewBox="0 0 64 64"><use href={`#${id}-bean`}/></svg>
    </div>
  </div>
}

