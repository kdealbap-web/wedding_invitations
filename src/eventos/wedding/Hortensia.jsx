import { useId, useMemo } from 'react'

// ─── Hortensias ───
// Dibujadas, no fotografiadas: no hay foto con licencia y recortada, y así salen
// nítidas a cualquier tamaño. Lo que las hace creíbles es la cantidad y la
// irregularidad: decenas de florecillas de cuatro pétalos, cada una con su giro,
// su tamaño y su tono (del celeste al lila, como las de verdad), sombreadas como
// una cúpula —más claras arriba, más hundidas al borde—, con hojas de nervadura.
// Todo sale de una semilla: la misma flor en cada visita.

const rng = (s) => () => ((s = Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5, ((s ^ (s >>> 7)) >>> 0) % 10007) / 10007)

// Pétalo de hortensia: ancho, redondeado y apenas acorazonado en la punta, con la base en (0,0)
const PETALO = 'M0 0C-5.5-2.5-8.5-8-7-12.5-5.6-16.4-2.2-17.6 0-15.6 2.2-17.6 5.6-16.4 7-12.5 8.5-8 5.5-2.5 0 0Z'
// Las cuatro en un solo trazo: girar 90° es (x, y) → (−y, x)
const gira = (d, k) => d.replace(/(-?[\d.]+)[ ,]?(-?[\d.]+)/g, (_, x, y) => { let a = +x, b = +y; for (let i = 0; i < k; i++) [a, b] = [-b, a]; return `${+a.toFixed(2)} ${+b.toFixed(2)} ` })
export const FLOR = [0, 1, 2, 3].map(k => gira(PETALO, k)).join('')
const TONOS = [['#f4f9fe', '#bcd8f1', '#8fb7de'], ['#f5f8fe', '#c6d8f3', '#9cb4e0'], ['#f7fafe', '#cfe2f4', '#a3c3e3'], ['#f5f6fe', '#cdd3f1', '#a4addf'], ['#f2f9fd', '#b4d6ec', '#82b1d4']]

export function cupula(r, n, seed) {
  const azar = rng(seed)
  const fl = []
  for (let i = 0; i < n; i++) {
    const t = Math.sqrt((i + .5) / n), a = i * 2.39996 + azar() * .4
    const x = Math.cos(a) * r * t * (1 + (azar() - .5) * .12)
    const y = Math.sin(a) * r * t * .86 + (azar() - .5) * 3
    const borde = t                                         // 0 centro → 1 borde de la cúpula
    fl.push({ x, y, s: (1 - borde * .32) * (.82 + azar() * .3), g: azar() * 90, tono: Math.floor(azar() * TONOS.length), luz: 1 - borde * .55 - Math.max(0, y / r) * .25 })
  }
  return fl.sort((a, b) => a.y + a.s * 3 - (b.y + b.s * 3))   // las de abajo tapan a las de arriba
}

function Hoja({ rot, x, y, esc = 1, id }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${esc})`}>
      <path d="M0 0C14-8 40-12 66-4 54 6 34 14 0 0Z" fill={`url(#${id}-hoja)`} />
      <path d="M0 0C22-3 44-4 64-4" fill="none" stroke="#3f5a37" strokeOpacity=".45" strokeWidth=".8" />
      {[14, 26, 38, 50].map(v => <path key={v} d={`M${v} ${-v * .062}q5-4 9-7M${v} ${-v * .062}q5 3 8 5`} fill="none" stroke="#3f5a37" strokeOpacity=".3" strokeWidth=".5" />)}
    </g>
  )
}

export default function Hortensia({ className = '', r = 46, n = 58, seed = 7, hojas = true }) {
  const id = useId().replace(/:/g, '')
  const flores = useMemo(() => cupula(r, n, seed), [r, n, seed])
  const w = r * 2 + 70, h = r * 2 + 50
  return (
    <svg className={className} viewBox={`${-w / 2} ${-r - 18} ${w} ${h}`} aria-hidden="true">
      <defs>
        {TONOS.map(([c0, c1, c2], k) => (
          <radialGradient key={k} id={`${id}-p${k}`} cx=".5" cy=".5" r=".56">
            <stop offset=".05" stopColor={c0} /><stop offset=".5" stopColor={c1} /><stop offset="1" stopColor={c2} />
          </radialGradient>
        ))}
        <linearGradient id={`${id}-hoja`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9db58a" /><stop offset=".55" stopColor="#6f8c5e" /><stop offset="1" stopColor="#4d6645" />
        </linearGradient>
        <filter id={`${id}-f`} x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="1.2" stdDeviation="1.1" floodColor="#1e3550" floodOpacity=".28" />
        </filter>
      </defs>
      {hojas && (
        <g filter={`url(#${id}-f)`}>
          <Hoja id={id} x={-r * .35} y={r * .55} rot={152} esc={r / 58} />
          <Hoja id={id} x={r * .3} y={r * .6} rot={22} esc={r / 62} />
          <Hoja id={id} x={-r * .05} y={r * .7} rot={96} esc={r / 80} />
        </g>
      )}
      <g filter={`url(#${id}-f)`}>
        {flores.map((f, i) => (
          <g key={i} transform={`translate(${f.x.toFixed(1)} ${f.y.toFixed(1)}) rotate(${f.g.toFixed(0)}) scale(${(f.s * r / 46).toFixed(2)})`}>
            <path d={FLOR} fill={`url(#${id}-p${f.tono})`} stroke="#5f82ad" strokeOpacity=".4" strokeWidth=".45" />
            <path d={FLOR} fill="#21406a" opacity={((1 - f.luz) * .32).toFixed(2)} />
            <circle r="1.5" fill="#f3f6ee" /><circle r=".7" fill="#7b8f5a" />
          </g>
        ))}
      </g>
    </svg>
  )
}
