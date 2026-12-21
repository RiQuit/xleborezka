import { AtmosphereArt } from '../components/AtmosphereArt'
import { CountUp } from '../components/CountUp'
import { SceneViewport } from '../components/SceneViewport'
import { SplitTitle } from '../components/SplitTitle'
import { Reveal } from '../components/Reveal'

function CafeWindow() {
  return <svg className="cafe-window" viewBox="0 0 680 390" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="window-light" x2="0" y2="1"><stop stopColor="#d2a56d" stopOpacity=".34"/><stop offset="1" stopColor="#7d926b" stopOpacity=".08"/></linearGradient>
      <clipPath id="window-arch"><path d="M142 365V155a198 198 0 0 1 396 0v210Z"/></clipPath>
    </defs>
    <g clipPath="url(#window-arch)">
      <rect x="142" y="0" width="396" height="365" fill="url(#window-light)"/>
      <circle cx="451" cy="106" r="32" fill="#e1b77b" opacity=".22"/>
      <path d="M128 235Q211 174 294 216T446 205Q506 174 555 200V369H128Z" fill="#9c9b6b" opacity=".22"/>
      <path d="M128 268Q228 214 318 247T548 226V369H128Z" fill="#607957" opacity=".38"/>
      <path d="M128 300Q241 245 338 280T552 257V369H128Z" fill="#3c6348" opacity=".5"/>
    </g>
    <g fill="none" stroke="#d9b17a" opacity=".27">
      <path d="M142 365V155a198 198 0 0 1 396 0v210Z" strokeWidth="3"/>
      <path d="M153 365V155a187 187 0 0 1 374 0v210M340 0v365M142 163h396M240 0v365M440 0v365" strokeWidth="2"/>
      <path d="M126 369h429" strokeWidth="4"/>
    </g>
  </svg>
}

export function Atmosphere() {
  return <section id="atmosphere" className="section atmosphere-section">
    <div className="wrap">
      <Reveal className="atmosphere-panel">
        <div className="atmosphere-copy">
          <div className="section-kicker"><span>03</span> Внутри кофейни</div>
          <SplitTitle>Атмосфера</SplitTitle>
          <p>Тёплый свет, столик у окна и запах свежей выпечки. Загляните в наш маленький мир.</p>
          <div className="cafe-stats">
            <div><strong><CountUp value={3}/></strong><span>года вместе</span></div>
            <div><strong><CountUp value={12}/></strong><span>сортов кофе</span></div>
            <div><strong><CountUp value={128}/></strong><span>чашек в день</span></div>
          </div>
        </div>
        <div className="atmosphere-stage">
          <CafeWindow/>
          <SceneViewport kind="atmosphere" className="di-stage" fallback={<AtmosphereArt/>}/>
          <span className="di-caption">01 / Столик у окна</span>
        </div>
      </Reveal>
    </div>
  </section>
}

