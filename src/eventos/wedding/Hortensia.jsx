import foto from './hortensia.webp'

// ─── Hortensias ───
// Las florecillas dibujadas (cupula, FLOR) quedan para el relieve del sobre; la
// flor que se ve en la invitación es una lámina botánica real (más abajo).

const rng = (s) => () => ((s = Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5, ((s ^ (s >>> 7)) >>> 0) % 10007) / 10007)

// Pétalo de hortensia: ancho, redondeado y apenas acorazonado en la punta, con la base en (0,0)
const PETALO = 'M0 0C-5.5-2.5-8.5-8-7-12.5-5.6-16.4-2.2-17.6 0-15.6 2.2-17.6 5.6-16.4 7-12.5 8.5-8 5.5-2.5 0 0Z'
// Las cuatro en un solo trazo: girar 90° es (x, y) → (−y, x)
const gira = (d, k) => d.replace(/(-?[\d.]+)[ ,]?(-?[\d.]+)/g, (_, x, y) => { let a = +x, b = +y; for (let i = 0; i < k; i++) [a, b] = [-b, a]; return `${+a.toFixed(2)} ${+b.toFixed(2)} ` })
export const FLOR = [0, 1, 2, 3].map(k => gira(PETALO, k)).join('')

export function cupula(r, n, seed) {
  const azar = rng(seed)
  const fl = []
  for (let i = 0; i < n; i++) {
    const t = Math.sqrt((i + .5) / n), a = i * 2.39996 + azar() * .4
    const x = Math.cos(a) * r * t * (1 + (azar() - .5) * .12)
    const y = Math.sin(a) * r * t * .86 + (azar() - .5) * 3
    fl.push({ x, y, s: (1 - t * .32) * (.82 + azar() * .3), g: azar() * 90 })
  }
  return fl.sort((a, b) => a.y + a.s * 3 - (b.y + b.s * 3))   // las de abajo tapan a las de arriba
}

// La flor que se ve: una hortensia de verdad. Es la lámina 438 del Botanical
// Magazine de Curtis (1799, dominio público, Wikimedia Commons), grabado coloreado
// a mano: sin el papel, con la flor pasada de rosa a baby blue y las hojas a un
// verde fresco. Lo de arriba (cupula, FLOR) solo lo usa el grabado del sobre.
export default function Hortensia({ className = '' }) {
  return <img className={className} src={foto} alt="" aria-hidden="true" draggable="false" decoding="async" />
}
