import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { reviews } from '../data/cafe'
import { SplitTitle } from '../components/SplitTitle'

export function Reviews() {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()
  const step = (n: number) => setIndex(i => (i + n + reviews.length) % reviews.length)
  const review = reviews[index]
  return <section className="section reviews-section" aria-label="Отзывы гостей"><div className="wrap">
    <div className="section-kicker"><span>06</span> Голоса гостей</div>
    <div className="review-panel" tabIndex={0} onKeyDown={e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); step(e.key === 'ArrowLeft' ? -1 : 1) }
    }}>
      <div className="review-heading"><SplitTitle>Отзывы</SplitTitle><Quote size={36}/></div>
      <div aria-live="polite">
        <AnimatePresence mode="wait" initial={false}><motion.div key={index} initial={reduced ? false : {opacity:0, y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.18}}>
          <div className="stars" aria-label="5 из 5">{Array.from({length:5},(_,i)=><Star key={i} size={16} fill="currentColor"/>)}</div>
          <blockquote>«{review.text}»</blockquote>
          <div className="review-author"><span className="avatar">{review.name[0]}</span><div><strong>{review.name}</strong><small>{review.detail}</small></div></div>
        </motion.div></AnimatePresence>
      </div>
      <div className="review-controls"><span>{String(index+1).padStart(2,'0')} / {String(reviews.length).padStart(2,'0')}</span>
        <div className="arrow-controls"><button className="icon-button" onClick={()=>step(-1)} aria-label="Предыдущий отзыв"><ChevronLeft/></button>
          <button className="icon-button" onClick={()=>step(1)} aria-label="Следующий отзыв"><ChevronRight/></button></div>
      </div>
    </div>
  </div></section>
}

