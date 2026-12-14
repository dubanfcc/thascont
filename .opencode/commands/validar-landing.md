---
description: Valida la landing de un cliente contra las reglas de la constitución
agent: build
---
Lee .opencode/project.vars.md y docs/constitution.md.

Cliente: $1

Tu trabajo:
1. Ejecuta el build del cliente: `npx cross-env CLIENT=$1 astro build` (o `npm run build:<cliente>` si el script existe). Si falla, reporta el error y para. `npm run build` a secas no sirve: sin la variable `CLIENT` el build falla por diseño.
2. Verifica en pages/$1/content.ts:
   - No hay lorem ipsum ni texto placeholder
   - Todos los campos tienen datos reales
   - NAP es consistente (mismo valor en header, footer, JSON-LD)
3. Verifica en pages/$1/seo.json:
   - title tiene 50-60 caracteres
   - description tiene 150-160 caracteres
   - jsonLd tiene @type LocalBusiness con NAP completo
4. Verifica en dist/ después del build:
   - robots.txt existe
   - sitemap existe
   - index.html tiene meta og:title, og:description, og:image
5. Verifica accesibilidad en el HTML generado:
   - Hay skip-link
   - Hay lang="es"
   - Imágenes tienen alt
   - Links tienen texto descriptivo
6. Mide la densidad de copy con `DENSITY_CMD` (ver `.opencode/project.vars.md`). Falla si algún párrafo pasa de 36 palabras o algún titular de 12. Trata los avisos de sección larga como señal para revisar el copy, no como error automático.
7. Reporta: lista de checks ✅ y ❌ con detalle de cada fallo.
