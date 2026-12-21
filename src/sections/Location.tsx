import { ArrowUpRight, Clock3, MapPin, Phone } from 'lucide-react'
import { cafe } from '../data/cafe'
import { NeighborhoodMap } from '../components/NeighborhoodMap'
import { Reveal } from '../components/Reveal'
import { SplitTitle } from '../components/SplitTitle'

export function Location() {
  return <section id="location" className="section location-section"><div className="wrap">
    <Reveal><div className="section-kicker"><span>05</span> Как нас найти</div>
      <div className="location-panel">
        <div className="location-copy"><SplitTitle>Мы в Михайловске</SplitTitle>
          <div className="contact-line"><MapPin size={20}/><span>{cafe.address}</span></div>
          <div className="contact-line"><Clock3 size={20}/><span>{cafe.hours}</span></div>
          <div className="contact-line"><Phone size={20}/><a href={'tel:' + cafe.phone.replace(/[^+\d]/g, '')}>{cafe.phone}</a></div>
          <a className="button primary" href={cafe.map} target="_blank" rel="noreferrer">Открыть в Яндекс Картах <ArrowUpRight size={17}/></a>
        </div>
        <NeighborhoodMap/>
      </div>
    </Reveal>
  </div></section>
}

