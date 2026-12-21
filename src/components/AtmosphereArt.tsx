import { useId } from 'react'

export function AtmosphereArt() {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  return <svg viewBox="0 0 560 390" className="atmosphere-art" role="img" aria-label="Столик с лампой, чашкой и круассаном">
    <defs>
      <radialGradient id={id+'glow'}><stop stopColor="#f4cc83"/><stop offset="1" stopColor="#9b6036"/></radialGradient>
      <linearGradient id={id+'wood'} x2=".8" y2="1"><stop stopColor="#d59255"/><stop offset="1" stopColor="#81472b"/></linearGradient>
      <linearGradient id={id+'cup'} x2="1" y2="1"><stop stopColor="#fff0d0"/><stop offset="1" stopColor="#c6a579"/></linearGradient>
    </defs>
    <g opacity=".22" fill="none" stroke="#e1ae6e">
      {[110,135,160,185].map(r=><circle key={r} cx="280" cy="188" r={r}/>)}
    </g>
    <ellipse cx="282" cy="354" rx="114" ry="15" fill="#192c21" opacity=".38"/>
    <path d="M271 244h18l7 96q28 4 41 13q-55 13-112 0q14-10 42-13z" fill="#46523a"/>
    <ellipse cx="280" cy="237" rx="166" ry="51" fill="#78452c"/>
    <ellipse cx="280" cy="225" rx="166" ry="51" fill={`url(#${id}wood)`}/>
    {Array.from({length:5},(_,i)=><path key={i} d={`M${145+i*9} ${218+i*5} Q280 ${184+i*9} ${416-i*6} ${216+i*5}`} fill="none" stroke="#e3a469" opacity=".37"/>)}
    <g transform="translate(217 188)">
      <ellipse cy="12" rx="29" ry="8" fill="#a77c3e"/><path d="M-4 9L-3-93H3L5 9Z" fill="#c59c57"/>
      <path d="M-36-85Q-30-118 0-122Q30-118 36-85Z" fill="#395d40"/>
      <ellipse cy="-85" rx="36" ry="8" fill="#d2a35c"/><ellipse cy="-85" rx="24" ry="5" fill="#f3c477"/>
      <circle cy="-85" r="13" fill={`url(#${id}glow)`} opacity=".55"/>
    </g>
    <g transform="translate(343 205)">
      <ellipse cy="20" rx="46" ry="12" fill="#d8bb8d"/><ellipse cy="17" rx="40" ry="9" fill="#f1dcb7"/>
      <path d="M24-11q25-4 17 14q-4 7-18 6" fill="none" stroke="#d9bd94" strokeWidth="7"/>
      <path d="M-27-13q3 35 27 35t27-35Z" fill={`url(#${id}cup)`}/>
      <ellipse cy="-13" rx="27" ry="10" fill="#f7e5c4"/><ellipse cy="-13" rx="23" ry="7" fill="#a76631"/>
      <path d="M-12-13q12-9 24 0q-12 9-24 0" fill="#f5d69f"/>
    </g>
    <g transform="translate(269 247) rotate(-12)">
      <path d="M-35 5q-5-17 17-25q18-12 36 0q23 7 19 25q-11 5-19-4q-18 7-36 0q-12 10-17 4Z" fill="#d68c3e"/>
      <path d="M-21-19q9 8 7 23M-8-24q8 12 6 28M6-23q8 11 7 27M20-17q7 8 6 18" fill="none" stroke="#f3b86e" strokeWidth="5"/>
    </g>
  </svg>
}

