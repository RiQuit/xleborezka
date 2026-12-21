import { ArrowRight, CalendarDays, MapPin, Wheat } from 'lucide-react'
import { RoastSeal } from '../components/Brand'
import { CupFallback } from '../components/CupFallback'
import { SceneBackdrop } from '../components/SceneBackdrop'
import { SceneViewport } from '../components/SceneViewport'
import { magnetMove, magnetReset } from '../hooks/pointerEffects'

export function Hero({ onBook }: { onBook: () => void }) {
  const magnetic = {onPointerMove: magnetMove, onPointerLeave: magnetReset}
  return <section className="hero" aria-labelledby="hero-title">
    <SceneBackdrop hero/>
    <div className="hero-inner wrap">
      <div className="hero-copy">
        <div className="eyebrow hero-eyebrow"><MapPin size={15}/> Кофейня в Михайловске</div>
        <h1 id="hero-title">Хлеборезка<span className="title-dot">.</span></h1>
        <p className="hero-subtitle">Кофе, который согревает</p>
        <p className="hero-description">Место для неспешного утра, свежей выпечки и встреч, которые хочется повторить.</p>
        <div className="hero-actions">
          <a className="button primary magnetic" href="#menu" {...magnetic}>Заказать <ArrowRight size={19}/></a>
          <button className="button secondary magnetic" onClick={onBook} {...magnetic}><CalendarDays size={18}/> Забронировать столик</button>
        </div>
        <div className="hero-note"><Wheat size={17}/> Печём каждый день <span/> Кофе свежей обжарки</div>
      </div>
      <div className="hero-art">
        <div className="art-disc"><div className="disc-lines"/></div>
        <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
        <SceneViewport kind="hero" desktopOnly={false} className="cup-stage" fallback={<CupFallback/>}/>
        <RoastSeal/>
        <span className="art-caption"><i/> Фирменный капучино</span>
      </div>
    </div>
  </section>
}
