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
  // Lino azul empolvado, forro verde hoja y lacre plata azulada
  wedding: {
    '--sb-v1': '#41597a', '--sb-v2': '#2b3f5a', '--sb-v3': '#14202f',
    '--sb-papel': '#dbe5f1', '--sb-papel-2': '#c7d6e8',
    '--sb-carta': '#fbfcf9',
    '--sb-forro': '#b9c995', '--sb-forro-2': '#eef3e0',
    '--sb-cera': '#9fb4cf', '--sb-cera-luz': '#f1f5fa',
    '--sb-cinta': '#a9bd86', '--sb-cinta-2': '#7d935a',
    '--sb-tinta': '#22344a', '--sb-tinta-2': '#4f6680',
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
