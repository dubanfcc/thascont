---
description: Crea la estructura de carpetas y archivos base para un nuevo cliente
agent: build
---
Lee .opencode/project.vars.md y docs/constitution.md.

Nombre del cliente: $1

Tu trabajo:
1. Crea la carpeta pages/$1/ con estos archivos:
   - brief.md (plantilla vacía con secciones: NAP, horarios, servicios, testimonios, CTA, redes)
   - seo.json (plantilla con campos: title, description, ogImage, canonical, jsonLd)
   - content.ts (export vacío con estructura: nap, navLinks, hero, trustStrip, services, testimonials, faq, footer)
   - index.astro (importa content.ts, renderiza componentes existentes)
   - assets/ (carpeta vacía con .gitkeep)
2. Verifica que pages/$1/index.astro compila: ejecuta npm run build.
3. NO inventes datos. brief.md queda con placeholders tipo [PENDIENTE: ...].
4. Reporta qué archivos creaste y qué datos faltan para completar el brief.
