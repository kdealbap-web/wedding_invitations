// Fotos de Antony & María José (preboda en la playa), ingeridas con
//   npm run fotos-evento -- --desde=<copia con nombres limpios> --evento=boda-antony-maria-jose
// Las cuatro son verticales 2:3. Ver el manifiesto de xv-mauren para cómo
// elegir la foto de un slide y qué significa `pos`. Desde el panel
// («Ajustes del evento» → Fotos) se puede subir otra por slide y manda sobre esta.
//
//  foto  qué hay                                                pos
//  am1   beso bajo el árbol, primer plano, mar al fondo          '45% 40%'
//  am2   de la mano en el agua al atardecer, sonriendo           '40% 55%'
//  am3   beso en el mar, mucho cielo, figuras pequeñas abajo     '45% 65%'
//  am4   beso bajo el árbol, cuerpo entero, de día               '40% 50%'
import am1 from './am1.jpg'
import am2 from './am2.jpg'
import am3 from './am3.jpg'
import am4 from './am4.jpg'

export default {
  fotos: [am2, am1, am4, am3],
  fondos: {
    x1:  { src: am2, pos: '40% 55%' },   // hero: el atardecer
    x2:  { src: am3, pos: '45% 65%' },   // la palabra: el cielo
    x3:  { src: am1, pos: '45% 40%' },
    x4:  { src: am4, pos: '40% 50%' },
    x5:  { src: am1, pos: '45% 40%' },
    x6:  { src: am4, pos: '40% 50%' },
    x8:  { src: am3, pos: '45% 65%' },
    x9:  { src: am3, pos: '45% 65%' },   // RSVP de fondo; la lateral es «retrato»
    x10: { src: am2, pos: '40% 55%' },
  },
  retrato: am2,
}
