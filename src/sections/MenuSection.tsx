import { useState } from 'react'
import { Plus } from 'lucide-react'
import { categories, menu, type MenuItem } from '../data/cafe'
import { MenuArt } from '../components/MenuArt'
import { Reveal } from '../components/Reveal'
import { SplitTitle } from '../components/SplitTitle'
import { SceneViewport } from '../components/SceneViewport'
import { tiltMove, tiltReset } from '../hooks/pointerEffects'

export function MenuSection({ onAdd }: { onAdd: (item: MenuItem) => void }) {
  const [category, setCategory] = useState<string>('Популярное')
  const visible = category === 'Популярное' ? menu.slice(0, 4) : menu.filter(item => item.category === category)
  return <section id="menu" className="menu-section section">
    <div className="wrap">
      <Reveal>
        <div className="section-kicker"><span>01</span> Наша витрина</div>
        <div className="section-heading menu-heading">
          <div><SplitTitle>Меню</SplitTitle><p>Любимые вкусы на каждый день.</p></div>
          <div className="filters" aria-label="Категории меню">
            {['Популярное', ...categories].map(c => <button key={c} className={category === c ? 'filter active' : 'filter'} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}
          </div>
        </div>
      </Reveal>
      <div className="menu-grid">
        {visible.map(item => <article key={item.id} className="menu-card" onPointerMove={tiltMove} onPointerLeave={tiltReset}>
          <div className={'menu-image art-' + item.art}>
            {item.art === 'cappuccino' || item.art === 'croissant'
              ? <SceneViewport kind={item.art === 'croissant' ? 'pastry' : 'cup'} className="menu-scene" fallback={<MenuArt art={item.art}/>}/>
              : <MenuArt art={item.art}/>}
            <span className="item-tag">{item.tag}</span>
          </div>
          <div className="menu-card-body"><h3>{item.name}</h3><p>{item.description}</p>
            <div className="card-bottom"><strong>{item.price} ₽</strong><button className="add-button" onClick={() => onAdd(item)} aria-label={'Добавить в заказ: ' + item.name}><Plus size={19}/></button></div>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

