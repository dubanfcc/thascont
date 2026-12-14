---
description: Extrae datos reales del negocio vía Playwright (Google Maps, Instagram, web del cliente)
agent: build
---
Lee .opencode/project.vars.md y docs/constitution.md.

Cliente: $1
URLs a extraer: $ARGUMENTS

Tu trabajo:
1. Usa Playwright para visitar las URLs proporcionadas.
2. Extrae: nombre exacto del negocio (NAP), dirección, teléfonos, horarios, rating, reseñas, seguidores, fotos, servicios listados.
3. Vuelca los datos extraídos en pages/$1/brief.md reemplazando los [PENDIENTE: ...].
4. SI una URL no carga o no tiene datos, márcalo como [NO DISPONIBLE] y avisa.
5. NUNCA inventes datos. Si algo no se encuentra, queda como [NO DISPONIBLE].
6. Al final, muestra un resumen de qué se extrajo y qué quedó pendiente.
