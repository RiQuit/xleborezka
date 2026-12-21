import { useId } from 'react'

export function CupFallback({size = 2, milk = 0, syrup = 0}: {size?: number; milk?: number; syrup?: number}) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const surfaceY = 150 + (2-size)*4
  return <svg className="cup-fallback" viewBox="0 0 500 390" role="img" aria-label="Чашка капучино на блюдце">
    <defs>
      <linearGradient id={id+'ceramic'} x2=".8" y2="1"><stop stopColor="#fff4dd"/><stop offset=".5" stopColor="#e9d7b8"/><stop offset="1" stopColor="#b99c75"/></linearGradient>
      <radialGradient id={id+'coffee'}><stop stopColor={['#cb8a48','#d7ad76','#cf9a60'][milk]}/><stop offset=".85" stopColor={syrup ? '#b97936' : '#a85d26'}/><stop offset="1" stopColor="#e4a95c"/></radialGradient>
      <filter id={id+'shadow'}><feGaussianBlur stdDeviation="9"/></filter>
    </defs>
    <ellipse cx="250" cy="320" rx="165" ry="25" fill="#795332" opacity=".22" filter={`url(#${id}shadow)`}/>
    <ellipse cx="242" cy="280" rx="177" ry="48" fill={`url(#${id}ceramic)`}/>
    <ellipse cx="242" cy="273" rx="151" ry="35" fill="none" stroke="#c6ad88" strokeWidth="2"/>
    <ellipse cx="373" cy="194" rx="36" ry="39" fill="none" stroke="#d3bd9a" strokeWidth="16"/>
    <path d="M112 149 Q121 262 181 277 Q240 299 299 271 Q337 247 350 149Z" fill={`url(#${id}ceramic)`}/>
    <ellipse cx="231" cy="150" rx="120" ry="46" fill="#f3e5cc"/>
    <ellipse cx="231" cy={surfaceY} rx={109-(2-size)*5} ry={38-(2-size)*2} fill={`url(#${id}coffee)`}/>
    <g fill="#f6dfb4" transform={`translate(231 ${surfaceY-1}) scale(${1-(2-size)*.04} .37)`}>
      {[0,1,2,3,4,5].map(i => <g key={i} transform={`translate(0 ${55-i*19}) scale(${1-i*.07} 1)`}>
        <path d="M0 10 C-28 4 -67 -9 -60 -27 C-35 -19 -9 -12 0 10 M0 10 C28 4 67 -9 60 -27 C35 -19 9 -12 0 10"/>
      </g>)}
      <path d="M0 75 Q-5 0 0 -70" stroke="#f6dfb4" strokeWidth="5" fill="none"/>
    </g>
  </svg>
}
export function CupLoader() {
  return <div className="cup-loader" role="status" aria-label="Загрузка чашки">
    <svg viewBox="0 0 80 66" aria-hidden="true">
      <defs><clipPath id="loader-cup"><path d="M12 19h45v17c0 12-10 19-22 19S12 48 12 36z"/></clipPath></defs>
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <path d="M12 19h45v17c0 12-10 19-22 19S12 48 12 36zM57 23h6c13 0 13 19-6 19M8 60h54"/>
      </g>
      <g clipPath="url(#loader-cup)"><rect className="loader-fill" x="12" y="19" width="45" height="36" fill="#b46d42"/></g>
      <path className="loader-steam" d="M25 14q-7-5 0-10m11 10q-7-5 0-10m11 10q-7-5 0-10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  </div>
}

