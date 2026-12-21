import { useEffect, useRef, useState } from 'react'
import { Activity, ChevronDown, ChevronUp, CloudRain, CloudSun, Coffee, Croissant, Moon, Sun, UserRound, UsersRound } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { getPulse } from '../data/pulse'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { CountUp } from './CountUp'

type PulseState = ReturnType<typeof getPulse>
function Panel({pulse, collapsed, onToggle, floating = false}: {
  pulse: PulseState; collapsed: boolean; onToggle: () => void; floating?: boolean
}) {
  const reduced = useReducedMotion()
  const WeatherIcon = pulse.weather === 'night' ? Moon : pulse.weather === 'rain' ? CloudRain : pulse.weather === 'cloud' ? CloudSun : Sun
  const loadLabel = pulse.load <= 2 ? 'Сейчас свободно' : pulse.load < 5 ? 'Людно' : 'Аншлаг'
  return <div className={'pulse-panel' + (collapsed ? ' pulse-collapsed' : '') + (floating ? ' pulse-floating' : '')}>
    <div className="pulse-heading">
      <span className="pulse-logo"><Activity size={21}/></span>
      <div><strong>Пульс Хлеборезки</strong><small>Демо-панель кофейни</small></div>
    </div>
    <div className="pulse-status"><i className={pulse.open ? 'status-dot open' : 'status-dot'}/><strong>{pulse.open ? 'Открыто до ' + pulse.closing : 'Закрыто'}</strong></div>
    <button className="pulse-toggle" onClick={onToggle} aria-expanded={!collapsed} aria-label={collapsed ? 'Развернуть пульс' : 'Свернуть пульс'}>
      {collapsed ? <ChevronUp size={19}/> : <ChevronDown size={19}/>}
    </button>
    <AnimatePresence initial={false}>
      {!collapsed && <motion.div className="pulse-metrics" initial={reduced ? false : {opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}} style={{overflow:'hidden'}} transition={{duration:reduced ? 0 : .22}}>
        <div className="pulse-metric"><span className="metric-label"><UsersRound size={15}/> Гости</span>
          <strong>{pulse.open ? loadLabel : 'Заведение закрыто'}</strong>
          <div className="load-dots" aria-label={'Загруженность ' + pulse.load + ' из 5'}>{[1,2,3,4,5].map(n=><i key={n} className={n <= pulse.load ? 'lit' : ''}/>)}</div>
        </div>
        <div className="pulse-metric"><span className="metric-label"><Croissant size={15}/> Выпечка</span>
          <strong>{pulse.batchAge === null ? 'Новая утром' : 'Круассаны — ' + pulse.batchAge + ' мин назад'}</strong>
          <div className="batch-track" role="progressbar" aria-label="Свежесть выпечки" aria-valuenow={Math.round(pulse.freshness)} aria-valuemin={0} aria-valuemax={100}><i style={{width:pulse.freshness + '%'}}/></div>
        </div>
        <div className="pulse-metric"><span className="metric-label"><WeatherIcon size={15}/> Михайловск</span>
          <strong>{pulse.temperature > 0 ? '+' : ''}{pulse.temperature}°</strong>
        </div>
        <div className="pulse-metric"><span className="metric-label"><Coffee size={15}/> Сегодня</span>
          <strong><CountUp value={pulse.cups}/> чашек</strong>
        </div>
        <div className="pulse-metric"><span className="metric-label"><UserRound size={15}/> За баром</span>
          <strong>{pulse.open ? pulse.barista.name + ' ' + pulse.barista.phrase : 'Бариста отдыхает'}</strong>
        </div>
      </motion.div>}
    </AnimatePresence>
  </div>
}
export function Pulse() {
  const compact = useMediaQuery('(max-width: 900px)')
  const [collapsed, setCollapsed] = useState(compact)
  const [floating, setFloating] = useState(false)
  const [floatCollapsed, setFloatCollapsed] = useState(true)
  const [pulse, setPulse] = useState(() => getPulse(new Date()))
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const timer = window.setInterval(() => setPulse(getPulse(new Date())), 15000)
    return () => window.clearInterval(timer)
  }, [])
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => setFloating(!entry.isIntersecting && entry.boundingClientRect.bottom < 0))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return <>
    <section className="pulse-zone" ref={ref} aria-label="Пульс кофейни"><div className="wrap">
      <Panel pulse={pulse} collapsed={collapsed} onToggle={()=>setCollapsed(v=>!v)}/>
    </div></section>
    {floating && <aside className="pulse-dock" aria-label="Плавающий пульс кофейни">
      <Panel pulse={pulse} collapsed={floatCollapsed} onToggle={()=>setFloatCollapsed(v=>!v)} floating/>
    </aside>}
  </>
}

