import { useState } from 'react'
import { ArrowRight, Send } from 'lucide-react'
import { Brand } from './Brand'
import { cafe } from '../data/cafe'

export function Footer({trail, onTrailChange}: {trail: boolean; onTrailChange: (value: boolean) => void}) {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  return <footer className="site-footer"><div className="wrap">
    <div className="footer-main">
      <div><Brand light/><p>Кофе, выпечка и тёплые встречи<br/>в Михайловске.</p>
        <div className="socials"><a href={cafe.telegram} target="_blank" rel="noreferrer" aria-label="Telegram"><Send size={17}/></a><a href={cafe.vk} target="_blank" rel="noreferrer" aria-label="ВКонтакте">VK</a></div>
      </div>
      <div className="newsletter"><h3>Новости кофейни</h3><p>Афиша и свежая выпечка в одном письме.</p>
        <form onSubmit={e=>{e.preventDefault(); try { localStorage.setItem('khleborezka-newsletter', email); setMessage('Подписка сохранена на этом устройстве (демо).'); setEmail('') } catch { setMessage('Не удалось сохранить подписку на устройстве.') }}}>
          <label className="sr-only" htmlFor="newsletter-email">Электронная почта</label>
          <input id="newsletter-email" type="email" placeholder="Ваш email" required value={email} onChange={e=>setEmail(e.target.value)}/>
          <button aria-label="Подписаться"><ArrowRight size={20}/></button>
        </form><div className="form-message" role="status">{message}</div>
      </div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Хлеборезка</span><span>Михайловск · Демо-сайт</span>
      <label className="effect-toggle"><input type="checkbox" checked={trail} onChange={e=>onTrailChange(e.target.checked)}/> Световой шлейф</label>
    </div>
  </div></footer>
}

