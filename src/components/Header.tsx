import { useState } from 'react'
import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react'
import { Brand } from './Brand'

const links = [['Меню', '#menu'], ['О нас', '#about'], ['События', '#events'], ['Контакты', '#location']]
export function Header({ onBook, onOrder, count }: { onBook: () => void; onOrder: () => void; count: number }) {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <div className="header-inner wrap">
      <Brand />
      <nav className={open ? 'main-nav open' : 'main-nav'} aria-label="Основная навигация">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <div className="header-actions">
        {count > 0 && <button className="icon-button cart-button" onClick={onOrder} aria-label={'Корзина, ' + count}><ShoppingBag size={18}/><b>{count}</b></button>}
        <button className="header-book" onClick={onBook}>Забронировать <ArrowUpRight size={17}/></button>
        <button className="icon-button mobile-toggle" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={21}/> : <Menu size={21}/>}</button>
      </div>
    </div>
  </header>
}

