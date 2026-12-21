import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ShoppingBag } from 'lucide-react'
import '@fontsource/manrope/400.css'
import '@fontsource/manrope/500.css'
import '@fontsource/manrope/600.css'
import '@fontsource/manrope/700.css'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource/cormorant-garamond/600-italic.css'
import './styles/site.css'
import './styles/scene.css'
import { Header } from './components/Header'
import { Modal } from './components/Modal'
import { Pulse } from './components/Pulse'
import { SceneEffects, ScrollDetails } from './components/SceneEffects'
import { BeanDivider } from './components/BeanDivider'
import { Footer } from './components/Footer'
import { Hero } from './sections/Hero'
import { MenuSection } from './sections/MenuSection'
import { CoffeeBuilder } from './sections/CoffeeBuilder'
import { Events } from './sections/Events'
import { Location } from './sections/Location'
import { Reviews } from './sections/Reviews'
import { About } from './sections/About'
import { Atmosphere } from './sections/Atmosphere'

type CartItem = { name: string; price: number; quantity: number }
function App() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [dialog, setDialog] = useState<'order' | 'booking' | null>(null)
  const [done, setDone] = useState(false)
  const [trail, setTrail] = useState(true)
  const count = cart.reduce((n, item) => n + item.quantity, 0)
  const total = cart.reduce((n, item) => n + item.price * item.quantity, 0)
  const open = (type: 'order' | 'booking') => { setDone(false); setDialog(type) }
  function add(name: string, price: number) {
    setCart(old => old.some(item => item.name === name)
      ? old.map(item => item.name === name ? {...item, quantity: item.quantity + 1} : item)
      : [...old, {name, price, quantity: 1}])
    open('order')
  }
  function change(name: string, delta: number) {
    setCart(old => old.map(item => item.name === name ? {...item, quantity: item.quantity + delta} : item).filter(item => item.quantity > 0))
  }
  const today = new Date()
  const dateMin = [today.getFullYear(), String(today.getMonth()+1).padStart(2,'0'), String(today.getDate()).padStart(2,'0')].join('-')
  return <div id="top">
    <SceneEffects trail={trail}/>
    <a className="skip-link" href="#main">К содержимому</a>
    <Header onBook={()=>open('booking')} onOrder={()=>open('order')} count={count}/>
    <main id="main">
      <Hero onBook={()=>open('booking')}/>
      <Pulse/>
      <MenuSection onAdd={item=>add(item.name, item.price)}/>
      <BeanDivider/>
      <CoffeeBuilder onAdd={add}/>
      <Atmosphere/>
      <Events/><Location/><Reviews/><About/>
    </main>
    <Footer trail={trail} onTrailChange={setTrail}/><ScrollDetails/>
    {dialog && <Modal title={done ? 'Готово' : dialog === 'order' ? 'Ваш заказ' : 'Забронировать столик'} onClose={()=>setDialog(null)}>
      {done ? <div className="modal-success" role="status"><p>{dialog === 'order' ? 'Демо-заказ сформирован.' : 'Демо-бронирование сформировано.'} Данные никуда не отправлены.</p>
        <button className="button primary" onClick={()=>setDialog(null)}>Закрыть</button></div>
      : dialog === 'order' ? <>
        {cart.length ? <>
          <div className="cart-list">{cart.map(item=><div className="cart-row" key={item.name}>
            <div><strong>{item.name}</strong><small>{item.price} ₽ за шт.</small></div>
            <div className="quantity"><button aria-label={'Уменьшить: ' + item.name} onClick={()=>change(item.name,-1)}>−</button><span>{item.quantity}</span><button aria-label={'Увеличить: ' + item.name} onClick={()=>change(item.name,1)}>+</button></div>
          </div>)}</div>
          <div className="cart-total"><span>Итого</span><strong>{total} ₽</strong></div>
          <p className="demo-note">Демо-режим. Заказ не передаётся в кофейню.</p>
          <button className="button primary full-button" onClick={()=>{setCart([]);setDone(true)}}><ShoppingBag size={18}/> Сформировать заказ</button>
        </> : <p>Корзина пуста. Выберите что-нибудь в меню.</p>}
        <button className="text-button" onClick={()=>setDialog(null)}>Продолжить выбор</button>
      </> : <form className="booking-form" onSubmit={e=>{e.preventDefault();setDone(true)}}>
        <label>Имя<input required name="name" autoComplete="given-name" placeholder="Как к вам обращаться?"/></label>
        <div className="form-grid"><label>Дата<input required type="date" min={dateMin} name="date"/></label>
          <label>Время<select name="time" defaultValue="10:00">{['08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00','21:00'].map(t=><option key={t}>{t}</option>)}</select></label></div>
        <label>Гости<select name="guests" defaultValue="2">{[1,2,3,4,5,6].map(n=><option key={n}>{n}</option>)}</select></label>
        <p className="demo-note">Демо-режим. Бронь не передаётся в кофейню.</p>
        <button className="button primary full-button">Сформировать бронь</button>
      </form>}
    </Modal>}
  </div>
}
createRoot(document.getElementById('root')!).render(<App/>)

