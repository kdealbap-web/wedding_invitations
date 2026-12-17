-- ─────────────────────────────────────────────
-- Boda de Antony & María José — 20·III·2027, en borrador
--
-- Plantilla «wedding» (la maqueta del 15 de Mauren con paleta de la pareja:
-- powder blue #C7D6E8 + soft leaf #D6E2B6). Datos de
-- ANTONY-WEDDING/INFORMACION/INFORMACION_BODA_ANTONY.xlsx. Fotos en
-- src/assets/eventos/boda-antony-maria-jose/. Se puede correr dos veces.
--
--   npx supabase db query --linked -f supabase/scripts/evento-boda-antony.sql
-- ─────────────────────────────────────────────
INSERT INTO events (slug, tipo, titulo, fecha, estado, invitation_types, config)
VALUES (
  'boda-antony-maria-jose', 'boda', 'Boda · Antony & María José',
  '2027-03-20 21:00:00+00',          -- 20·III·2027, 4:00 p. m. en Colombia (UTC−5): la recepción
  'borrador',
  '[{"key":"general","label":"General"}]',
  $json${
    "plantilla": "wedding",
    "subdominio": "antonyymariajose",
    "novio": "Antony",
    "novia": "María José",
    "monograma": "AM",
    "eyebrow": "Nos casamos",
    "anfitrion": "Antony de Jesús Comas Pomarico & María José Guarín Escaño",
    "nombre_corto": "Antony & María José",
    "mensaje": "«Y si alguno prevaleciere contra uno, dos le resistirán; y cordón de tres dobleces no se rompe pronto.» — Eclesiastés 4:12",
    "hora_texto": "Recepción 4:00 p. m. · Ceremonia 4:30 p. m.",
    "lugar": {
      "nombre": "Finca El Paraíso",
      "maps": "https://maps.app.goo.gl/zusCsVkf1frKr8rz6"
    },
    "vestuario": {
      "etiqueta": "Formal",
      "caballeros": "De lino",
      "damas": "De gala, formal y en colores vivos"
    },
    "tonos_reservados": {
      "colores": [
        { "nombre": "Blanco",       "hex": "#FFFFFF" },
        { "nombre": "Rojo",         "hex": "#C62828" },
        { "nombre": "Negro",        "hex": "#111111" },
        { "nombre": "Fluorescente", "hex": "#39FF14" }
      ],
      "nota": "Agradecemos con cariño evitar el blanco, el rojo, el negro y los tonos fluorescentes en su vestuario."
    },
    "cierre": "Gracias por ser parte de nuestra historia. Será un honor celebrar este día contigo."
  }$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;
