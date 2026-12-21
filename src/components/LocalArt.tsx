export function LocalArt() {
  return <svg viewBox="0 0 520 350" className="local-art" role="img" aria-label="Иллюстрация ставропольских холмов и пшеничных полей">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stopColor="#d38c63"/><stop offset="1" stopColor="#f1c891"/></linearGradient>
      <clipPath id="local-clip"><rect width="520" height="350" rx="26"/></clipPath>
    </defs>
    <g clipPath="url(#local-clip)">
      <rect width="520" height="350" fill="url(#sky)"/>
      <circle cx="366" cy="91" r="44" fill="#f8db9e"/>
      <path d="M0 191 Q70 123 161 161 T320 145 Q424 103 520 153 V350H0Z" fill="#a9a574"/>
      <path d="M0 211 Q101 148 205 194 T399 174 Q464 147 520 169 V350H0Z" fill="#74865d"/>
      <path d="M0 238 Q103 186 233 215 T520 190 V350H0Z" fill="#506b4c"/>
      <path d="M0 277 Q112 215 242 237 T520 211 V350H0Z" fill="#c09354"/>
      <g fill="none" stroke="#e2bb79" strokeWidth="2" opacity=".8">
        {Array.from({length:12},(_,i)=><path key={i} d={`M${-110+i*34} 365 Q${30+i*28} ${261+i*1.5} ${250+i*26} ${238-i*1.7}`}/>)}
      </g>
      <g stroke="#f1cf8b" fill="none" strokeLinecap="round" strokeWidth="3">
        {[32,54,76,101,125].map((x,i)=><g key={x} transform={`translate(${x} 353) rotate(${-18+i*5})`}>
          <path d={`M0 0 Q-4 -46 0 -${85+i*9}`}/>
          {[0,1,2,3].map(n=><path key={n} d={`M0 -${65+i*9-n*8} q-12 -2 -12 -12 q11 3 12 12 m0 0 q12 -2 12 -12 q-11 3 -12 12`}/>)}
        </g>)}
      </g>
    </g>
  </svg>
}

