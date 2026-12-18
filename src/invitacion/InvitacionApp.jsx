import { Suspense, useEffect } from 'react'
import { GuestProvider, useGuest } from './GuestContext'
import { PLANTILLAS } from './plantillas'
import { Cargador, NoEncontrada, NoActiva, EventoFinalizado } from './Estado'
import InvitacionCerrada from '../components/InvitacionCerrada'
import Sobre from './Sobre'
import { TEMAS_SOBRE, sobreDelHost } from './temasSobre'
import Grabado from '../eventos/wedding/Grabado'   // liviano: el sobre de carga ya sale estampado

// Mientras responde la red se ve el sobre cerrado, sin poder tocarlo todavía, y
// ya con los colores del evento: el subdominio lo dice y, si no, la última
// plantilla vista. Sin ninguna de las dos, el sobre por defecto y sin monograma.
const CLAVE_PLANTILLA = 'inv-plantilla'
const ultimaPlantilla = () => { try { return localStorage.getItem(CLAVE_PLANTILLA) } catch { return null } }
const Espera = () => {
  const s = sobreDelHost() || { plantilla: ultimaPlantilla(), monograma: ultimaPlantilla() === 'xv' ? '15' : '' }
  if (s.plantilla === 'boda') return <Cargador />
  return <Sobre listo={false} tema={TEMAS_SOBRE[s.plantilla]} monograma={s.monograma} grabado={s.plantilla === 'wedding' ? <Grabado /> : null} sello={s.sello} ramo={s.ramo} />
}

// ─── La invitación: /i/:token ───
// Decide qué se ve según lo que responda get-invitation: cargando, link que no
// existe, evento terminado, invitado que dijo que no, o la plantilla del evento.
function Inner() {
  const { loading, error, inactive, revoked, nombre, event, preview } = useGuest()

  useEffect(() => {
    if (event?.titulo && !revoked) document.title = event.titulo
    const pl = event?.config?.plantilla
    if (pl) try { localStorage.setItem(CLAVE_PLANTILLA, pl) } catch { /* nada */ }
  }, [event, revoked])

  if (loading)  return <Espera />
  if (error)    return <NoEncontrada />
  if (inactive) return <EventoFinalizado titulo={event?.titulo} />

  // Avisaron que no asisten: la invitación queda cerrada y el deck no se monta.
  if (revoked)  return <InvitacionCerrada nombre={nombre} event={event} />

  const Plantilla = PLANTILLAS[event?.config?.plantilla]
  if (!Plantilla) return <NoActiva />

  return (
    <>
      {preview && <div className="preview-banner">Vista previa · el evento aún no está publicado</div>}
      <Suspense fallback={<Espera />}>
        <Plantilla />
      </Suspense>
    </>
  )
}

export default function InvitacionApp() {
  return (
    <GuestProvider>
      <Inner />
    </GuestProvider>
  )
}
