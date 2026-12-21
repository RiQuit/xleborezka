import { useId } from 'react'
import type { MenuItem } from '../data/cafe'

export function MenuArt({ art }: { art: MenuItem['art'] }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const ref = (name: string) => `url(#${id}${name})`
  const pastry = art === 'croissant'
  const breakfast = art === 'breakfast'
  const dark = art === 'espresso'
  const tea = art === 'tea'
  return <svg viewBox="0 0 320 210" className={'menu-art art-' + art} role="img" aria-label="Иллюстрация блюда">
    <defs>
      <linearGradient id={id+'cup'} x1="0" y1="0" x2=".85" y2="1">
        <stop stopColor="#fff5df"/><stop offset=".48" stopColor={dark ? '#a65638' : '#ead7b6'}/><stop offset="1" stopColor={dark ? '#683421' : '#ba9b75'}/>
      </linearGradient>
      <radialGradient id={id+'coffee'}><stop stopColor={tea ? '#f5ae39' : '#c98744'}/><stop offset=".75" stopColor={tea ? '#ce7120' : '#a95b25'}/><stop offset="1" stopColor="#75401d"/></radialGradient>
      <linearGradient id={id+'bread'} x1=".2" y1="0" x2=".65" y2="1"><stop stopColor="#ffe19a"/><stop offset=".3" stopColor="#e9a546"/><stop offset=".65" stopColor="#bc6526"/><stop offset="1" stopColor="#8c421d"/></linearGradient>
      <filter id={id+'shadow'} x="-40%" y="-70%" width="180%" height="240%"><feGaussianBlur stdDeviation="7"/></filter>
    </defs>
    <g opacity=".17" fill="none" stroke="#67432c" strokeWidth="1">
      <path d="M-20 174 Q58 106 108 11 M-15 192 Q68 124 120 0 M-5 210 Q79 142 132 -10"/>
      <path d="M218 223 Q271 136 340 112 M231 229 Q283 147 341 127 M247 233 Q293 161 342 140"/>
    </g>
    {pastry ? <g transform="translate(15 5) rotate(-12 145 100)">
      <ellipse cx="149" cy="158" rx="112" ry="15" fill="#6a341b" opacity=".3" filter={ref('shadow')}/>
      <path d="M40 143 Q34 119 58 87 Q82 54 117 54 Q150 32 183 55 Q225 58 250 93 Q269 121 259 144 Q247 152 225 139 Q199 124 183 119 Q151 139 118 121 Q89 127 69 143 Q51 155 40 143Z" fill={ref('bread')} stroke="#a95c27" strokeWidth="2"/>
      {[[61,106,-26],[88,82,-20],[117,69,-12],[150,62,3],[185,71,16],[214,89,25],[239,113,35]].map(([x,y,r],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
        <path d="M-15 29 Q-23 4 -14 -15 Q0 -29 15 -14 Q25 7 15 34 Q3 44 -15 29Z" fill={ref('bread')} stroke="#a95c27" strokeWidth="1.5"/>
        <path d="M-11 20 Q-16 0 -7 -12 M-5 24 Q-10 2 -1 -15 M2 25 Q-1 0 6 -12" fill="none" stroke="#ffe0a0" strokeWidth="2" opacity=".7"/>
      </g>)}
    </g> : breakfast ? <g transform="translate(0 5)">
      <ellipse cx="164" cy="155" rx="100" ry="17" fill="#61422d" opacity=".25" filter={ref('shadow')}/>
      <ellipse cx="160" cy="125" rx="108" ry="52" fill={ref('cup')}/>
      <path d="M80 111 Q77 89 101 77 L204 70 Q226 79 242 103 L226 137 Q163 162 89 138Z" fill="#995329"/>
      <path d="M82 106 Q84 83 105 79 L204 74 Q222 81 238 103 L222 125 Q159 145 89 127Z" fill="#cfa56b"/>
      {[0,1,2,3,4,5].map(i=><ellipse key={i} cx={110+i*20} cy={105-i*2} rx="17" ry="29" transform={`rotate(-38 ${110+i*20} ${105-i*2})`} fill={i%2?'#9bab55':'#b8c76b'} stroke="#78883d" strokeWidth="1.5"/>)}
    </g> : <g transform={dark ? 'translate(33 13) scale(.8)' : tea ? 'translate(5 3)' : ''}>
      <ellipse cx="160" cy="166" rx="87" ry="13" fill="#623a23" opacity=".29" filter={ref('shadow')}/>
      <ellipse cx="151" cy="145" rx="95" ry="33" fill={ref('cup')} stroke="#c6ad88" strokeWidth="1"/>
      <ellipse cx="151" cy="141" rx="78" ry="24" fill="none" stroke="#ad9374" opacity=".65"/>
      <path d="M217 86 C259 72 260 121 215 123" fill="none" stroke={dark?'#8a452d':'#d6bd99'} strokeWidth="13"/>
      <path d="M80 80 Q86 134 115 143 Q151 155 185 142 Q213 126 222 80Z" fill={ref('cup')}/>
      {Array.from({length:13},(_,i)=><path key={i} d={`M${91+i*10} 95 Q${94+i*9.4} 126 ${104+i*7.7} 139`} stroke="#a88967" strokeWidth="1.3" opacity=".26" fill="none"/>)}
      <ellipse cx="151" cy="80" rx="71" ry="27" fill="#f3e3c9"/>
      <ellipse cx="151" cy="80" rx="64" ry="22" fill={ref('coffee')}/>
      {tea ? <g fill="#f4cb69" stroke="#d7892b" strokeWidth="2"><circle cx="140" cy="77" r="13"/><path d="M140 64v26m-13-13h26m-22-9 18 18m0-18-18 18"/></g> :
        <g transform="translate(151 80) scale(1 .34)" fill="#f5dbaa">
          {[0,1,2,3,4].map(i=><path key={i} transform={`translate(0 ${32-i*16}) scale(${1-i*.1} 1)`} d="M0 10 C-21 5 -51 -6 -47 -22 C-24 -14 -6 -8 0 10 M0 10 C21 5 51 -6 47 -22 C24 -14 6 -8 0 10"/>)}
          <path d="M0 51 Q-3 0 0 -52" fill="none" stroke="#f5dbaa" strokeWidth="4"/>
        </g>}
    </g>}
  </svg>
}

