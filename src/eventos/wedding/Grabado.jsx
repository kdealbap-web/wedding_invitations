import { FLOR, cupula } from './Hortensia'

// ─── Hortensias grabadas en el papel del sobre ───
// Tono sobre tono, como el sobre estampado en seco: el mismo dibujo dos veces,
// un trazo de luz arriba-izquierda y uno de sombra abajo-derecha, sin color propio.
// Va en coordenadas del cuerpo del sobre (525 × 725); la solapa usa la franja de
// arriba (319 de alto), así el dibujo pasa entero de una pieza a otra.

const RAMOS = [
  { x: 70,  y: 70,  r: 95, seed: 4, rot: -18 },   // arriba a la izquierda, sobre la solapa
  { x: 480, y: 655, r: 110, seed: 9, rot: 14 },   // abajo a la derecha
  { x: 22,  y: 585, r: 62, seed: 2, rot: 30 },
]
const HOJA = 'M0 0C24-14 70-20 116-6 94 10 60 24 0 0ZM0 0C38-5 76-7 112-6'

function Ramo({ x, y, r, seed, rot }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={HOJA} transform={`translate(${-r * .2} ${r * .75}) rotate(150) scale(${r / 70})`} />
      <path d={HOJA} transform={`translate(${r * .25} ${r * .8}) rotate(35) scale(${r / 80})`} />
      {cupula(r, Math.round(r * .55), seed).map((f, i) => (
        <path key={i} d={FLOR} transform={`translate(${f.x.toFixed(1)} ${f.y.toFixed(1)}) rotate(${f.g.toFixed(0)}) scale(${(f.s * r / 50).toFixed(2)})`} />
      ))}
    </g>
  )
}

const dibujo = RAMOS.map((r, i) => <Ramo key={i} {...r} />)

export default function Grabado() {
  return (
    <g fill="none" strokeWidth=".9" strokeLinejoin="round" pointerEvents="none">
      <g stroke="#ffffff" strokeOpacity=".5" transform="translate(-.7 -.7)">{dibujo}</g>
      <g stroke="#6b5434" strokeOpacity=".2" transform="translate(.7 .7)">{dibujo}</g>
    </g>
  )
}
