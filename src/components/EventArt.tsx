import { useId } from 'react'

export function EventArt({ kind }: { kind: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  return <svg className={'event-art event-' + kind} viewBox="0 0 360 170" aria-hidden="true">
    <defs>
      <linearGradient id={id+'gold'} x2=".8" y2="1"><stop stopColor="#f8d59b"/><stop offset="1" stopColor="#a86035"/></linearGradient>
    </defs>
    {kind === 'music' ? <g transform="translate(185 86) rotate(-13)">
      <ellipse cx="5" cy="8" rx="70" ry="64" fill="#553323" opacity=".18"/>
      <circle r="65" fill="#49382f"/>
      {[55,49,43,37,31].map(r=><circle key={r} r={r} fill="none" stroke="#766052" strokeWidth="1.2"/>)}
      <circle r="24" fill="#d39164"/><circle r="5" fill="#49382f"/>
      <path d="M66 -61 L42 -23 L31 -13" stroke="#e1bc84" strokeWidth="5" fill="none" strokeLinecap="round"/>
    </g> : kind === 'tasting' ? <g>
      {[0,1,2].map((n)=><g key={n} transform={`translate(${86+n*92} ${n===1?73:91})`}>
        <ellipse cy="28" rx="35" ry="12" fill="#795332" opacity=".2"/>
        <path d="M-27 -9 Q-24 28 0 30 Q24 28 27 -9Z" fill="#eedec2"/>
        <ellipse cy="-9" rx="27" ry="12" fill="#f7e7cf"/><ellipse cy="-9" rx="22" ry="9" fill="#844a26"/>
      </g>)}
    </g> : <g transform="translate(180 87) rotate(-8)">
      <ellipse cy="43" rx="86" ry="14" fill="#704628" opacity=".2"/>
      <ellipse rx="87" ry="47" fill="#e8d5af"/><ellipse rx="75" ry="38" fill="none" stroke="#bca17c"/>
      <path d="M-61 7 Q-62 -15 -38 -24 L38 -23 Q58 -15 64 6 L43 23 Q-5 32 -54 22Z" fill={`url(#${id}gold)`}/>
      <ellipse cx="-18" cy="-1" rx="27" ry="19" fill="#f9edcf"/><ellipse cx="-18" cy="-1" rx="12" ry="10" fill="#d99a32"/>
      <ellipse cx="29" cy="2" rx="21" ry="12" fill="#9eaa60"/>
    </g>}
  </svg>
}

