// ─── Colores del sobre de apertura, por plantilla ───
// Viven aquí y no en cada plantilla porque el sobre de CARGA (InvitacionApp) se
// pinta antes de que responda get-invitation y sin bajar el chunk de la
// plantilla: tiene que saber ya de qué color es.

export const TEMAS_SOBRE = {
  xv: {
    '--sb-v1': '#5c2748', '--sb-v2': '#3a1530', '--sb-v3': '#1a0817',     // terciopelo ciruela
    '--sb-papel': '#f2dfd6', '--sb-papel-2': '#e8cfc4',                    // algodón rubor
    '--sb-carta': '#fcf7f1',                                               // tarjeta marfil
    '--sb-forro': '#d9a3a4', '--sb-forro-2': '#fbefe9',                    // forro palo rosa
    '--sb-cera': '#eba39a', '--sb-cera-luz': '#fff0e7',                    // lacre oro rosa
    '--sb-cinta': '#c98f90', '--sb-cinta-2': '#a1676c',                    // cinta de seda
    '--sb-tinta': '#43202f', '--sb-tinta-2': '#7b4c58',
    '--sb-script': "'Parisienne',cursive", '--sb-disp': "'Playfair Display',Georgia,serif",
  },
  // Baby blue tono sobre tono, como los sobres estampados en seco: el fondo, el
  // papel y el forro son el mismo azul en tres luces; el lacre y la cinta, marfil
  wedding: {
    '--sb-v1': '#c6dbef', '--sb-v2': '#a9c6e4', '--sb-v3': '#86a9cf',
    '--sb-papel': '#c3d9ef', '--sb-papel-2': '#b2cce8',
    '--sb-carta': '#fbfdff',
    '--sb-forro': '#e2edf8', '--sb-forro-2': '#f6f9fd',
    '--sb-cera': '#ebe4d4', '--sb-cera-luz': '#fffdf7',
    '--sb-cinta': '#f1ece1', '--sb-cinta-2': '#d4cab5',
    '--sb-tinta': '#24405f', '--sb-tinta-2': '#4d6a8b',
    '--sb-luz': '#2c4a6e',
    '--sb-hondo': '34,62,98', '--sb-penumbra': '46,78,118',   // sombras del interior en azul, no en ciruela
    '--sb-oro': 'linear-gradient(100deg,#3b5f8a,#5d83b0 28%,#93b4d8 48%,#5d83b0 66%,#3b5f8a)',
    '--sb-script': "'Parisienne',cursive", '--sb-disp': "'Playfair Display',Georgia,serif",
  },
}

// En un subdominio de evento ya se sabe, sin red, qué sobre enseñar mientras carga.
// shortcut: una línea por evento con subdominio; si crecen, que lo sirva el Worker.
const POR_SUBDOMINIO = {
  mauren:           { plantilla: 'xv',      monograma: '15' },
  antonyymariajose: { plantilla: 'wedding', monograma: 'AM' },
}
export const sobreDelHost = () => POR_SUBDOMINIO[location.hostname.split('.')[0]] || null
