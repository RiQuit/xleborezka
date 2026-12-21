import { useEffect, useRef, useState } from 'react'
import { Coffee, X } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { SceneBackdrop } from './SceneBackdrop'

export function SceneEffects({trail}: {trail: boolean}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!trail || reduced || !window.matchMedia('(pointer: fine)').matches || !ref.current) return
    const dots = Array.from(ref.current.children) as HTMLElement[]
    let x = -100, y = -100, frame = 0, last = 0
    const pos = dots.map(()=>({x:-100,y:-100}))
    const draw = () => {
      frame = 0
      const active = Date.now() - last < 400
      dots.forEach((dot,i)=>{
        const target = i ? pos[i-1] : {x,y}
        pos[i].x += (target.x-pos[i].x) * (.36-i*.06)
        pos[i].y += (target.y-pos[i].y) * (.36-i*.06)
        dot.style.transform = `translate3d(${pos[i].x}px,${pos[i].y}px,0)`
        dot.style.opacity = active ? String(.75-i*.16) : '0'
      })
      if (active) frame = requestAnimationFrame(draw)
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !(e.target instanceof Element) ||
        !e.target.matches('.hero, .hero-inner, .section, .wrap, .pulse-zone, main, #top')) return
      x = e.clientX; y = e.clientY; last = Date.now()
      if (!frame) frame = requestAnimationFrame(draw)
    }
    window.addEventListener('pointermove', move, {passive:true})
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(frame); dots.forEach(d=>d.style.opacity='0') }
  }, [trail, reduced])
  return <><SceneBackdrop/><div ref={ref} className="light-trail" aria-hidden="true"><i/><i/><i/></div></>
}

const phrases = ['Для хорошего дня всегда найдётся чашка.', 'А корочку круассана оставьте мне.', 'Увидимся за следующим капучино!']
export function ScrollDetails() {
  const {scrollYProgress} = useScroll()
  const reduced = useReducedMotion()
  const [unlocked, setUnlocked] = useState(false)
  const [closed, setClosed] = useState(false)
  const [phrase, setPhrase] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', v => { if (v > .67) setUnlocked(true) })
  return <>
    {!reduced && <motion.div className="scroll-progress" style={{scaleX:scrollYProgress}} aria-hidden="true"/>}
    <AnimatePresence>{unlocked && !closed && <motion.aside className="barista-egg" initial={reduced ? false : {opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0}} aria-label="Записка бариста">
      <button className="egg-coffee" onClick={()=>setPhrase(i=>(i+1)%phrases.length)} aria-label="Следующая записка бариста"><Coffee size={22}/></button>
      <span>{phrases[phrase]}</span><button className="egg-close" onClick={()=>setClosed(true)} aria-label="Скрыть записку"><X size={15}/></button>
    </motion.aside>}</AnimatePresence>
  </>
}

