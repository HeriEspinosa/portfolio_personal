#!/usr/bin/env bash
# Convierte el export estático de Next a rutas relativas para la vista previa (hosting bajo subruta,
# que además reserva el prefijo "_": _next se renombra a assets).
set -euo pipefail
OUT="$1"
rm -rf "$OUT/_not-found" "$OUT/_not-found.html" "$OUT/404.html" "$OUT/en" "$OUT"/*.txt
mv "$OUT/_next" "$OUT/assets"
for f in "$OUT"/*.html; do
  sed -i -e 's#\(\\\?"\)/_next/#\1./assets/#g' \
         -e 's#\(\\\?"\)/photo.jpg#\1photo.jpg#g' \
         -e 's#srcSet="/photo.jpg#srcSet="photo.jpg#g' \
         -e 's#href="/en"#href="en.html"#g' -e 's#href="/"#href="index.html"#g' "$f"
  sed -i 's#</title>#</title><meta name="claude:search" content="Portafolio personal bilingüe de un ingeniero de software full stack, con una escena 3D de partículas que cambia de forma al hacer scroll. Muestra proyectos, experiencia, stack y contacto sobre un fondo oscuro con acentos naranja. Sitio web portfolio, página personal de desarrollador."/>#' "$f"
done
sed -i 's#:"/_next/"#:"./assets/"#' "$OUT"/assets/static/chunks/turbopack-*.js
find "$OUT/assets/static" -name "_*Manifest.js" -delete
find "$OUT/assets/static" -type d -empty -delete
