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
  // Como la IDEA de Antony: el sobre beige sobre una mesa baby blue, el forro en
  // verde hoja (#D6E2B6), lacre dorado (imagen, prop sello) y cinta marfil
  wedding: {
    '--sb-v1': '#c9dcf0', '--sb-v2': '#a9c6e4', '--sb-v3': '#7f9fc6',
    '--sb-papel': '#efe5d3', '--sb-papel-2': '#e5d8c1',
    '--sb-carta': '#fffdf8',
    '--sb-forro': '#d6e2b6', '--sb-forro-2': '#eef3df',
    '--sb-cera': '#d9b870', '--sb-cera-luz': '#fff4d6',
    '--sb-cinta': '#f4eee2', '--sb-cinta-2': '#d6cbb4',
    '--sb-tinta': '#2b4566', '--sb-tinta-2': '#6b7f62',
    '--sb-luz': '#2c4a6e',
    '--sb-hondo': '92,74,48', '--sb-penumbra': '110,92,62',   // sombras del interior en sepia, no en ciruela
    '--sb-oro': 'linear-gradient(100deg,#3b5f8a,#5d83b0 28%,#93b4d8 48%,#5d83b0 66%,#3b5f8a)',
    '--sb-sello': 'calc(var(--sb-w) * .31)',
    '--sb-script': "'Parisienne',cursive", '--sb-disp': "'Playfair Display',Georgia,serif",
  },
}

// En un subdominio de evento ya se sabe, sin red, qué sobre enseñar mientras carga.
// shortcut: una línea por evento con subdominio; si crecen, que lo sirva el Worker.
const POR_SUBDOMINIO = {
  mauren:           { plantilla: 'xv',      monograma: '15' },
  antonyymariajose: {
    plantilla: 'wedding', monograma: 'AM',
    sello: new URL('../assets/eventos/boda-antony-maria-jose/sello.webp', import.meta.url).href,   // URL, no bytes en el bundle
    ramo: new URL('../eventos/wedding/flores/ramo.webp', import.meta.url).href,
  },
}
export const sobreDelHost = () => POR_SUBDOMINIO[location.hostname.split('.')[0]] || null
