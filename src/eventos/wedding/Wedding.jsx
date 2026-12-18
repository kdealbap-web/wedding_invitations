import { useEffect, useMemo, useRef, useState } from 'react'
import { useGuest } from '../../invitacion/GuestContext'
import Deck from '../../invitacion/Deck'
import Sobre from '../../invitacion/Sobre'
import { TEMAS_SOBRE } from '../../invitacion/temasSobre'
import HechoPor from '../../invitacion/HechoPor'
import { fechaCorta, fechaLarga } from '../../invitacion/fechas'
import { manifiestoDe, urlFoto } from '../xv/fotos'
import {
  XMensaje, XExclusiva, XDetalles, XVestuario, XRegalos, XRsvp, XCierre,
  XDecoracion, Orn, useCuentaRegresiva,
} from '../xv/secciones'
import '../xv/xv.css'
import Hortensia from './Hortensia'
import Grabado from './Grabado'
import ramo    from './flores/ramo.webp'
import esquina from './flores/esquina.webp'
import pie     from './flores/pie.webp'
import rama    from './flores/rama.webp'
import './wedding.css'

// ─── Plantilla «wedding» ───
// La misma maqueta del 15 de Mauren (tarjeta esmerilada, panel de foto en
// escritorio, sobre de apertura) con sello de boda: hero de la pareja,
// hortensias y su paleta en wedding.css. Todo el texto sale de event.config.
// Va con las dos clases (tpl-xv tpl-wedding): xv.css pone la maqueta y
// wedding.css solo repinta, así el 15 no se toca.

const OV_CLARO = 'linear-gradient(170deg,rgba(248,250,252,.24),rgba(214,226,240,.3))'
const OV_HERO  = 'linear-gradient(to bottom,rgba(248,250,252,.04) 0%,rgba(230,238,246,.12) 55%,rgba(199,214,232,.38) 100%)'
const OV_FORM  = 'linear-gradient(170deg,rgba(248,250,252,.55),rgba(214,226,240,.6))'

const ICONOS = {
  x1:  '<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="M9 6l1.5-2h3L15 6"/>',                    // anillos
  x2:  '<path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/>',              // biblia abierta
  x3:  '<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 7v10" stroke-dasharray="2 2"/>', // boleto
  x4:  '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',               // lugar
  x5:  '<path d="M12 2L8 6l4 2 4-2-4-4z"/><path d="M8 6l-4 1v14h16V7l-4-1"/><line x1="12" y1="8" x2="12" y2="20"/>',      // traje
  x8:  '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',                                  // sobre
  x9:  '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',                                                  // confirmar
  x10: '<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z"/>',                         // corazón
}

const TEMA_SOBRE = TEMAS_SOBRE.wedding   // en invitacion/temasSobre.js: también lo usa el sobre de carga

function WHero() {
  const { event } = useGuest()
  const cfg = event?.config || {}
  const cd = useCuentaRegresiva(event?.fecha)
  return (
    <>
      <Hortensia className="wd-hortensia" seed={7} />
      <p className="xv-eyebrow">{cfg.eyebrow || 'Nos casamos'}</p>
      <h1 className="xv-nombre wd-novios">
        {cfg.novio}<span className="wd-y">&amp;</span>{cfg.novia}
      </h1>
      {cfg.anfitrion && <p className="xv-apellido">{cfg.anfitrion}</p>}
      <Orn />
      {event?.fecha && <p className="xv-fecha">{fechaLarga(event.fecha)}</p>}
      {cfg.hora_texto && <p className="xv-fecha wd-hora">{cfg.hora_texto}</p>}
      {cd && (
        <div className="xv-cd" aria-label="Cuenta regresiva">
          {[['d', 'días'], ['h', 'horas'], ['m', 'min'], ['s', 'seg']].map(([k, l]) => (
            <div key={k} className="xv-cd-i"><b>{String(cd[k]).padStart(2, '0')}</b><span>{l}</span></div>
          ))}
        </div>
      )}
    </>
  )
}

// Vestuario y, en el mismo slide, los tonos que las damas deben evitar: solos en
// un slide aparte («Tonos reservados») no se entendía a quién ni qué pedían.
function WVestuario() {
  const { event } = useGuest()
  const t = event?.config?.tonos_reservados
  return (
    <>
      <XVestuario />
      {t?.colores?.length > 0 && (
        <div className="wd-evitar">
          <p className="xv-det-r">{t.titulo || 'Tonos a evitar'}</p>
          <div className="wd-evitar-c">
            {t.colores.map(c => <span key={c.hex} className="wd-evitar-i"><i style={{ background: c.hex }} />{c.nombre}</span>)}
          </div>
        </div>
      )}
    </>
  )
}

// Dos ramos que asoman por las esquinas de la pantalla, como en la IDEA del sobre
const FloresEsquina = () => (
  <div className="wd-flores" aria-hidden="true">
    <img className="wd-ef wd-ef1" src={ramo} alt="" draggable="false" />
    <img className="wd-ef wd-ef2" src={ramo} alt="" draggable="false" />
  </div>
)

// ─── Flores en las tarjetas ───
// Arreglos de flores fotografiadas de verdad (ver flores/CREDITOS en WCierre):
// hortensias, rosas blancas con sus hojas, nomeolvides, nigella, puschkinia. Van
// en una esquina de cada tarjeta, distintos en cada slide. Cada arreglo tiene la
// esquina por la que se apoya (`de`): esa queda contra el borde de la tarjeta, que
// la oculta; si va en otra esquina, se espeja en horizontal, en vertical o en ambas.
const RECORTES = { esquina: { src: esquina, de: 'tl' }, pie: { src: pie, de: 'bl' }, rama: { src: rama, de: 'tr' } }
// Las flores van en una capa del tamaño de la tarjeta con overflow:hidden: sueltas
// en la tarjeta, lo que asomaba por abajo le sumaba scroll y el dedo, en vez de
// pasar de slide, desplazaba esos píxeles.
// Si lo de la tarjeta no cabe (teléfonos bajos, el RSVP), al pie aparece «Desliza
// para ver más» hasta llegar al final: el scroll interno no se adivina solo.
const conFlores = (C, deco) => function ConFlores(p) {
  const capa = useRef(null)
  const [mas, setMas] = useState(false)
  useEffect(() => {
    const c = capa.current?.parentElement
    if (!c) return
    const mira = () => setMas(c.scrollHeight - c.clientHeight - c.scrollTop > 8)
    const ro = new ResizeObserver(mira)
    ro.observe(c); [...c.children].forEach(n => ro.observe(n))
    c.addEventListener('scroll', mira, { passive: true })
    mira()
    return () => { ro.disconnect(); c.removeEventListener('scroll', mira) }
  }, [])
  return (
    <>
      <div ref={capa} className="wd-dd" aria-hidden="true">
        {deco.map(([n, en]) => {
          const { src, de } = RECORTES[n]
          return <img key={n + en} className={`wd-d wd-d-${n} wd-d-${en} wd-dm-${de}${de[1] !== en[1] ? ' wd-d-esp' : ''}${de[0] !== en[0] ? ' wd-d-espv' : ''}`} src={src} alt="" draggable="false" />
        })}
      </div>
      <C {...p} />
      {mas && <div className="wd-mas" aria-hidden="true"><span>Desliza para ver más</span></div>}
    </>
  )
}

// El cierre del 15 más el crédito (en el 15 va en la última foto, que aquí no hay)
const WCierre = () => (
  <>
    <XCierre />
    <HechoPor />
    {/* CC BY-SA pide el crédito a la vista. Fotos de Wikimedia Commons, recortadas y combinadas */}
    <p className="wd-creditos">Flores: fotos de Wikimedia Commons por Yercaud-elango, Bff, Neiltond, Filo gèn' (CC BY-SA 4.0) y Wilfredor (CC0); recortadas y combinadas.</p>
  </>
)

// Si el evento no trae música, suena esta: Can't Help Falling in Love en violín y
// piano (versión de boda de Paul Hankinson). Arranca al tocar el sello del sobre.
const MUSICA_BODA = { youtube: 'jh-zyj3HiYQ' }

const SECCIONES = [
  { id: 'x1',  Component: conFlores(WHero,      [['esquina', 'tl'], ['rama', 'tr']]), label: 'Inicio' },
  { id: 'x2',  Component: conFlores(XMensaje,   [['pie', 'br']]),                   label: 'Palabra' },
  { id: 'x3',  Component: conFlores(XExclusiva, [['pie', 'bl'], ['esquina', 'br']]),  label: 'Tu invitación' },
  { id: 'x4',  Component: conFlores(XDetalles,  [['esquina', 'tr'], ['pie', 'bl']]), label: 'Detalles' },
  { id: 'x5',  Component: conFlores(WVestuario, [['pie', 'br'], ['rama', 'tl']]),                   label: 'Vestuario',        si: c => c.vestuario || c.tonos_reservados?.colores?.length },
  { id: 'x8',  Component: conFlores(XRegalos, [['rama', 'tr']]),   label: 'Regalos',          si: c => c.regalos },
  { id: 'x9',  Component: conFlores(XRsvp, []),      label: 'Confirma tu asistencia' },
  { id: 'x10', Component: conFlores(WCierre, [['pie', 'bl']]),    label: 'Gracias' },
]

export default function Wedding() {
  const { event, nombre } = useGuest()
  const [abierto, setAbierto] = useState(false)
  const cfg = event?.config || {}
  const man = manifiestoDe(event?.slug)

  const sections = useMemo(() => {
    const fotos = man?.fotos || []
    return SECCIONES.filter(s => !s.si || s.si(cfg)).map((s, i) => {
      const f = man?.fondos?.[s.id]
      const sub = cfg.fotos?.[s.id]   // la que subió el admin del evento manda
      const m = !sub?.key && f?.movil  // encuadre en móvil del manifiesto (ver wedding.css)
      return {
        id: s.id, Component: s.Component, label: s.label, icon: ICONOS[s.id],
        bg: (sub?.key && urlFoto(sub.key)) || f?.src || fotos[i % Math.max(fotos.length, 1)] || '',
        pos: sub?.key ? sub.pos : f?.pos,
        panel: s.id !== 'x9',
        ov: s.id === 'x1' ? OV_HERO : s.id === 'x9' ? OV_FORM : OV_CLARO,
        vars: m ? { '--al': m.arriba ? 'flex-start' : undefined, '--pt': m.arriba ? 'calc(4.4rem + env(safe-area-inset-top))' : undefined, '--alto': m.alto ? m.alto + '%' : undefined, '--sube': m.sube ? -m.sube + '%' : undefined } : undefined,
      }
    })
  }, [cfg, man])

  return (
    <>
      <Deck sections={sections} musica={cfg.musica || MUSICA_BODA} className="tpl-xv tpl-wedding" bloqueado={!abierto} arrastre><XDecoracion /><FloresEsquina /></Deck>
      {!abierto && (
        <Sobre
          listo para={nombre} monograma={cfg.monograma || `${cfg.novio?.[0] || ''}${cfg.novia?.[0] || ''}`} tema={TEMA_SOBRE} grabado={<Grabado />} sello={man?.sello} ramo={ramo} adorno={<Hortensia className="wd-sobre-flor" seed={5} />}
          linea={cfg.eyebrow || 'Nos casamos'} titulo={cfg.novio && cfg.novia ? `${cfg.novio} & ${cfg.novia.replace(/ /g, '\u00a0')}` : event?.titulo}
          fecha={event?.fecha ? `${fechaCorta(event.fecha)} · ${new Date(event.fecha).getFullYear()}` : ''}
          onAbierto={() => setAbierto(true)}
        />
      )}
    </>
  )
}
