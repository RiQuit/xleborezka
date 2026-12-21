export const pulseData = {
  opens: 8, closes: 22,
  monthlyTemperatures: [0, 2, 7, 13, 18, 22, 25, 24, 18, 12, 6, 2],
  occupancy: [0,0,0,0,0,0,0,0,1,3,2,2,3,5,4,3,2,4,5,4,3,2,0,0],
  baristas: [
    {name: 'Аня', phrase: 'варит фильтр'},
    {name: 'Илья', phrase: 'готовит капучино'},
    {name: 'Маша', phrase: 'взбивает матча-латте'},
  ],
}

export function getPulse(now: Date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Moscow', year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(now)
  const part = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find(p => p.type === type)?.value)
  const month = part('month'), day = part('day'), hour = part('hour'), minute = part('minute')
  const minutes = hour * 60 + minute
  const open = hour >= pulseData.opens && hour < pulseData.closes
  const elapsed = Math.max(0, Math.min(minutes - pulseData.opens * 60, (pulseData.closes - pulseData.opens) * 60))
  const batchAge = open ? elapsed % 45 : null
  const load = open ? pulseData.occupancy[hour] : 0
  const temperature = Math.round(pulseData.monthlyTemperatures[month - 1]
    + 3 * Math.sin((hour - 9) * Math.PI / 12) + 1.5 * Math.sin(day * 1.7))
  const weather = hour < 6 || hour >= 20 ? 'night' : day % 5 === 0 ? 'rain' : day % 3 === 0 ? 'cloud' : 'sun'
  return {
    open, load, temperature, weather, batchAge,
    freshness: batchAge === null ? 0 : 100 - batchAge / 45 * 100,
    cups: Math.floor(elapsed / 6) + Math.floor(elapsed / 19),
    barista: pulseData.baristas[Math.floor(hour / 5 + day) % pulseData.baristas.length],
    closing: String(pulseData.closes).padStart(2, '0') + ':00',
  }
}
