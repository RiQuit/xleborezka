import { SceneViewport } from './SceneViewport'

export function BeanDivider() {
  return <div className="bean-divider" aria-hidden="true">
    <span/><small>Свежая обжарка</small>
    <SceneViewport kind="bean" className="divider-bean" fallback={<svg viewBox="0 0 64 64"><ellipse cx="32" cy="32" rx="18" ry="26" transform="rotate(38 32 32)" fill="#9a603d"/><path d="M43 10Q19 27 34 39L20 54" stroke="#d29a63" strokeWidth="3" fill="none"/></svg>}/>
    <small>Каждый день</small><span/>
  </div>
}

