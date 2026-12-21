export function BrandMark({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <rect width="64" height="64" rx="19" fill="currentColor" />
    <g stroke="var(--mark-ink, #f8f2e7)" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 49V29c0-5 3-8 7-10 5-9 18-9 25 0 4 2 6 6 6 11v19z" />
      <path d="M33 44V24m0 12c-7 0-10-4-10-9 6 0 10 4 10 9m0 5c7 0 10-4 10-9-6 0-10 4-10 9m0-14c-4-4-3-7 0-10 4 4 4 7 0 10" />
    </g>
  </svg>
}

export function Brand({ light = false }: { light?: boolean }) {
  return <a href="#top" className={'brand' + (light ? ' brand-light' : '')} aria-label="Хлеборезка — на главную">
    <BrandMark className="brand-mark" /><span>Хлеборезка</span>
  </a>
}

export function RoastSeal() {
  return <svg className="roast-seal" viewBox="0 0 100 100" aria-label="Свежая обжарка" role="img">
    <defs><path id="seal-text" d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0" /></defs>
    <circle cx="50" cy="50" r="48" fill="#e1a581" stroke="#9e593c" strokeWidth="1" />
    <circle cx="50" cy="50" r="29" fill="none" stroke="#9e593c" strokeWidth="1" />
    <text fill="#703b28" fontSize="10.1" fontWeight="700" letterSpacing="2"><textPath href="#seal-text">СВЕЖАЯ ОБЖАРКА • 100% АРАБИКА • </textPath></text>
    <g fill="none" stroke="#703b28" strokeWidth="2" strokeLinecap="round">
      <ellipse cx="50" cy="50" rx="11" ry="17" transform="rotate(32 50 50)" />
      <path d="M56 36c-12 9-2 17-13 28" />
    </g>
  </svg>
}

