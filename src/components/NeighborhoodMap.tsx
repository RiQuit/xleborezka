import { BrandMark } from './Brand'

export function NeighborhoodMap() {
  return <div className="neighborhood-map" aria-label="Стилизованная схема района кофейни">
    <svg viewBox="0 0 560 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="560" height="330" fill="#e1dfca"/>
      <g fill="#c6d0ad">
        <path d="M0 0h130l-13 48-56 24L0 59zM401 0h159v80l-79 13-67-36zM0 237l90-17 42 110H0zM381 251l91-30 88 20v89H411z"/>
      </g>
      <g fill="#d2cbb5" stroke="#c6bea7" strokeWidth="1">
        {Array.from({length:5},(_,row)=>Array.from({length:7},(_,col)=><rect key={row+'-'+col} x={27+col*80+(row%2)*14} y={16+row*68} width={43+(col%3)*5} height={30+(row%2)*7} rx="4" transform={`rotate(-12 ${27+col*80} ${16+row*68})`}/>))}
      </g>
      <g stroke="#f8f2de" strokeWidth="13" fill="none" strokeLinecap="round">
        <path d="M-20 100 Q190 105 580 15M-25 210 Q210 198 585 105M-20 316 Q230 287 580 200"/>
        <path d="M81 -20 Q89 148 156 350M228 -20 Q230 137 298 350M365 -20 Q365 140 436 350M501 -20 Q500 140 568 350"/>
      </g>
      <path d="M-20 209 Q220 193 580 105" fill="none" stroke="#e4bd7f" strokeWidth="5"/>
      <g fill="#77725f" fontSize="12" fontFamily="sans-serif">
        <text x="50" y="185" transform="rotate(-8 50 185)">ул. Ленина</text>
        <text x="343" y="89" transform="rotate(-13 343 89)">ул. Гагарина</text>
        <text x="166" y="283" transform="rotate(-9 166 283)">ул. Шпаковская</text>
      </g>
    </svg>
    <div className="map-pin"><BrandMark/></div>
    <span className="map-label">Схема района</span>
  </div>
}

