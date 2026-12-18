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
//
// ENCUADRE EN MÓVIL (movil): la tarjeta se asienta abajo y en el teléfono más chico
// (360×640) las altas empiezan al 28 % del alto; aquí las caras caen al 40-62 %.
// `alto` agranda la foto (% del alto de pantalla) y `sube` la sube (% del alto):
// la cara queda en  fy·alto − sube , con fy su altura en la foto. sube ≤ alto − 100.
// `arriba` pone la tarjeta arriba (sirve si la cara está abajo y la tarjeta es corta).
// Medido con 6 tamaños, de 360×640 a 430×932: la tarjeta empieza, en el más chico, en
//   x1 28 %  ·  x2 57 %  ·  x3 47 %  ·  x4 28 %  ·  x5 28 %  ·  x10 42 %
import am1 from './am1.jpg'
import am2 from './am2.jpg'
import am3 from './am3.jpg'
import am4 from './am4.jpg'
import sello from './sello.webp'   // el lacre dorado A&M que mandó Antony

export default {
  fotos: [am1, am3, am2, am4],
  fondos: {
    x1:  { src: am1, pos: '40% 40%', movil: { alto: 135, sube: 34 } },   // hero: la cara (fy .40) al 20 %
    x2:  { src: am3, pos: '42% 65%', movil: { arriba: true } },          // la palabra: tarjeta corta arriba, en el cielo
    x3:  { src: am2, pos: '40% 47%', movil: { alto: 135, sube: 35 } },   // tu invitación: el atardecer, caras (fy .47) al 28 %
    x4:  { src: am4, pos: '41% 50%', movil: { alto: 160, sube: 60 } },   // detalles: la tarjeta más alta; cara (fy .50) al 20 %
    x5:  { src: am1, pos: '40% 40%', movil: { alto: 130, sube: 30 } },   // vestuario: cara al 22 %
    x8:  { src: am3, pos: '42% 65%', movil: { arriba: true } },
    x9:  { src: am3, pos: '45% 65%' },                                   // RSVP de fondo; la lateral es «retrato»
    x10: { src: am2, pos: '40% 47%', movil: { alto: 135, sube: 35 } },   // cierre: el atardecer otra vez
  },
  retrato: am2,
  sello,
}
