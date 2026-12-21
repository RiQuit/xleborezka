import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { CupLoader } from './CupFallback'

const Scene3D = lazy(() => import('./Scene3D'))
export type SceneKind = 'hero' | 'cup' | 'pastry' | 'bean' | 'atmosphere'
type Props = {
  kind: SceneKind; fallback: ReactNode; className?: string; desktopOnly?: boolean; size?: number; milk?: number; syrup?: number
}
class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}
export function SceneViewport({kind, fallback, className = '', desktopOnly = true, size, milk, syrup}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [ready, setReady] = useState(false)
  const compact = useMediaQuery('(max-width: 760px)')
  const reduced = !!useReducedMotion()
  useEffect(() => {
    if (!ref.current) return
    if (!('IntersectionObserver' in window)) { setVisible(true); return }
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (!entry.isIntersecting) setReady(false)
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  useEffect(() => { if (compact && desktopOnly) setReady(false) }, [compact, desktopOnly])
  return <div ref={ref} className={'scene-viewport ' + className} role="img" aria-label={{
    hero: 'Фирменный капучино', cup: 'Чашка кофе', pastry: 'Круассан', bean: 'Кофейное зерно',
    atmosphere: 'Столик с лампой, чашкой и круассаном',
  }[kind]}>
    {visible && !(compact && desktopOnly)
      ? <>
        <div className={'scene-placeholder' + (ready ? ' is-ready' : '')} aria-hidden="true">{fallback}</div>
        <SceneBoundary fallback={null}><Suspense fallback={kind === 'hero' ? <CupLoader/> : null}>
          <motion.div className="scene-canvas" initial={reduced ? false : {opacity:0}} animate={{opacity:1}} transition={{duration:.45}}>
            <Scene3D kind={kind} compact={compact} reduced={reduced} size={size} milk={milk} syrup={syrup} onReady={()=>setReady(true)}/>
          </motion.div>
        </Suspense></SceneBoundary>
      </>
      : fallback}
  </div>
}

