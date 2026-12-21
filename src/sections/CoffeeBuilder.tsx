import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { calculateCoffeePrice, options } from '../data/cafe'
import { Reveal } from '../components/Reveal'
import { SplitTitle } from '../components/SplitTitle'
import { SceneViewport } from '../components/SceneViewport'
import { CupFallback } from '../components/CupFallback'
import { magnetMove, magnetReset } from '../hooks/pointerEffects'

export function CoffeeBuilder({ onAdd }: { onAdd: (name: string, price: number) => void }) {
  const [size, setSize] = useState(0), [milk, setMilk] = useState(0), [syrup, setSyrup] = useState(0)
  const [extras, setExtras] = useState<number[]>([])
  const reduced = useReducedMotion()
  const price = calculateCoffeePrice(size, milk, syrup, extras)
  const name = ['Кофе', options.size[size].name, options.milk[milk].name, options.syrup[syrup].name, ...extras.map(i => options.extras[i].name)].join(' · ')
  return <section id="builder" className="builder-section section">
    <div className="wrap"><Reveal className="builder-panel">
      <div className="builder-intro">
        <div className="section-kicker"><span>02</span> Твой рецепт</div>
        <SplitTitle>Собери свой кофе</SplitTitle>
        <p>Выбери объём и любимые добавки. Бариста приготовит чашку по твоему вкусу.</p>
        <div className="builder-price"><AnimatePresence mode="popLayout" initial={false}>
          <motion.strong key={price} initial={reduced ? false : {opacity: 0, y: 8}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}} transition={{duration: .18}}>{price} ₽</motion.strong>
        </AnimatePresence></div>
        <button className="button cream-button magnetic" onPointerMove={magnetMove} onPointerLeave={magnetReset} onClick={() => onAdd(name, price)}>Добавить в заказ <ArrowUpRight size={18}/></button>
      </div>
      <div className={'builder-visual milk-' + milk} aria-label="Визуализация выбранного кофе">
        <SceneViewport kind="cup" size={size} milk={milk} syrup={syrup} fallback={<CupFallback size={size} milk={milk} syrup={syrup}/>}/>
        <span>Твой напиток · {options.size[size].name}</span>
      </div>
      <div className="builder-options">
        {([['Объём', options.size, size, setSize], ['Молоко', options.milk, milk, setMilk], ['Сироп', options.syrup, syrup, setSyrup]] as const).map(([label, values, selected, set]) =>
          <fieldset key={label}><legend>{label}</legend><div className="option-row">{values.map((v, i) =>
            <button type="button" key={v.name} className={'option' + (selected === i ? ' selected' : '')} aria-pressed={selected === i} onClick={() => set(i)}>
              {v.name}{v.price > 0 && <small>+{v.price} ₽</small>}
            </button>)}</div></fieldset>)}
        <fieldset><legend>Добавки</legend><div className="option-row">{options.extras.map((v, i) =>
          <button type="button" key={v.name} className={'option' + (extras.includes(i) ? ' selected' : '')} aria-pressed={extras.includes(i)}
            onClick={() => setExtras(old => old.includes(i) ? old.filter(x => x !== i) : [...old, i])}>
            {extras.includes(i) && <Check size={14}/>} {v.name}<small>+{v.price} ₽</small>
          </button>)}</div></fieldset>
      </div>
    </Reveal></div>
  </section>
}

