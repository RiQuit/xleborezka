import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { events } from '../data/cafe'
import { EventArt } from '../components/EventArt'
import { Reveal } from '../components/Reveal'
import { SplitTitle } from '../components/SplitTitle'

function eventDate(offset: number) {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' }).format(date)
}
export function Events() {
  const reduced = useReducedMotion()
  const rail = useRef<HTMLDivElement>(null)
  const [atStart, setStart] = useState(true), [atEnd, setEnd] = useState(false)
  function move(direction: number) {
    const el = rail.current
    if (el) el.scrollBy({left: direction * ((el.firstElementChild?.getBoundingClientRect().width || 320) + 18), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})
  }
  return <section id="events" className="section events-section"><div className="wrap">
    <Reveal><div className="section-kicker"><span>04</span> Афиша</div>
      <div className="section-heading"><div><SplitTitle>События</SplitTitle><p>Поводы встретиться в «Хлеборезке».</p></div>
        <div className="arrow-controls"><button className="icon-button" disabled={atStart} onClick={() => move(-1)} aria-label="Предыдущее событие"><ChevronLeft/></button>
          <button className="icon-button" disabled={atEnd} onClick={() => move(1)} aria-label="Следующее событие"><ChevronRight/></button></div>
      </div>
    </Reveal>
    <div className="event-rail" ref={rail} onScroll={e => {const el = e.currentTarget; setStart(el.scrollLeft < 3); setEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 3)}}>
      {events.map(event => <motion.article className="event-card" key={event.title}
        initial={reduced ? false : {opacity: 0, y: 12}} whileInView={{opacity: 1, y: 0}} viewport={{once: true, amount: .15}} transition={{duration: .4}}>
        <EventArt kind={event.art}/><div className="event-body"><span className="event-type">{event.type}</span><h3>{event.title}</h3>
          <p><CalendarDays size={16}/> {eventDate(event.offset)} · {event.time}</p></div>
      </motion.article>)}
    </div>
  </div></section>
}

