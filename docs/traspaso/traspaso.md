
## Restricciones que hay que respetar

1. **Copywriting:** No "Lorem Ipsum", ni marcas placeholder, ni números redondos inventados (ej. 99.99%), ni clichés de IA ("Elevate", "Seamless"), ni guiones dentro de frases. Todo el copy debe ser datos reales del cliente.
2. **Tipografía:** Una sola fuente por sitio (Poppins). Sin itálicas. Sin pesos ultra bold (900/black).
3. **Espaciado y radios:** Solo los valores de las tablas del skill. Nada entre medio.
4. **Fondos:** Planos. No gradientes en fondos (solo en texto del hero).
5. **Accesibilidad:** Focus ring visible siempre, skip to content, skip-link, favicon, meta tags, alt text, semántica HTML (`<nav>`, `<main>`, `<section>`, etc.), no dead links (`#`).
6. **Formularios:** Validación client-side de email y campos obligatorios. Estados: hover, active, focus, loading, empty, error.
7. **SEO:** `<title>`, meta descripción, `og:image`, JSON-LD (`LocalBusiness`/`VeterinaryCare`, `FAQPage`, `BreadcrumbList`), sitemap, `robots.txt`.
8. **Despliegue Cloudflare Pages:** Cada cliente es un proyecto separado con variable de entorno `CLIENT` (ej. `CLIENT=vital-veterinaria`) y `SITE_URL`.

# Resumen de Sesión — Fábrica de Landings Astro (vital-veterinaria)

## Contexto

Se trabajó sobre el proyecto `mi-fabrica-de-landings` ubicado en `F:\escritorio\1-PROYECTOS-VSCODE\mi-fabrica-de-landings`. El objetivo era instalar dos skills de diseño (landing-page-design y scroll-world), alinear el proyecto al skill `landing-page-design`, extraer datos reales de Google Maps e Instagram de un cliente piloto (Clínica Veterinaria Vital Villeta), y construir su landing page single-page con Astro, Tailwind y despliegue en Cloudflare Pages.

## Decisiones tomadas y por qué

### 1. Instalación de skills
Se instalaron ambos skills en todas las rutas estándar del proyecto para que sean detectados por cualquier herramienta de IA:
- `.clinerules`, `AGENTS.md`, `.windsurfrules`, `.github/copilot-instructions.md`
- `.claude/skills/`, `.agents/skills/`, `.cursor/rules/`, `skills/`
- `landing-page-design` como DEFAULT para todo trabajo de landing/marketing/UI.
- `scroll-world` como skill opcional solo cuando se solicite explícitamente una landing 3D "fly-through-the-world".
- **Regla de conflicto:** `landing-page-design` gana en valores visuales (tipografía, espaciado, radios, fondos, movimiento) a menos que el usuario lo sobreescriba. `scroll-world` gana en decisiones de cámara/asset-pipeline para páginas 3D.

### 2. Stack elegido
- **Astro 5.18.2** + **Tailwind CSS 3.4.19** + **sharp** + `@astrojs/sitemap`.
- **Por qué:** Astro ofrece cero JS por defecto (ideal para landings SEO), islands para componentes interactivos, y sharp para optimización de imágenes (WebP) en build. Tailwind v3 se configuró manualmente con postcss + autoprefixer porque no estaba la integración oficial instalada.

### 3. Forma de extraer datos de Google Maps
Se usó el navegador automatizado Playwright (ya disponible en el entorno) para abrir la ficha de Maps de "Clinica Veterinaria Vital Villeta", hacer clic en horario y leer los datos (NAP, rating, reseñas, horarios, categoría). También se abrió Instagram para obtener el bio, los seguidores y los highlight de servicios.
- **Por qué no MCP de Google Maps:** Los MCPs encontrados (GMapsExtractor, khadinakbarlabs) requieren API key de pago. Se evitó costo usando Playwright gratuito y local.

### 4. Conversión a single-landing alineada al skill
El brief original (`prompt1.md`) era multipage con 9+ páginas. Se reescribió a **single-landing** (`prompt-v2.md`) porque el skill `landing-page-design` exige *one offer → one audience → one primary action*. Los servicios y ciudades pasaron a ser secciones/anclas dentro de la misma landing, no páginas hijas.

### 5. Arquitectura multi-cliente
Cada cliente vive en `pages/<cliente>/` con su propio `brief.md`, `seo.json`, `index.astro` y `assets/`. El sistema visual (`skills/`, `src/layouts/`, `src/styles/`, `src/components/`) es compartido y no se toca por cliente.
- `astro.config.mjs` usa el hook `astro:config:setup` + `injectRoute` para inyectar la ruta raíz del cliente seleccionado mediante la variable de entorno `CLIENT`.
- Esto permite tener un solo `node_modules` y desplegar cada cliente como un proyecto separado en Cloudflare Pages definiendo `CLIENT` y `SITE_URL`.

### 6. Sistema visual (Parte B del skill)
Se respetaron las reglas del skill:
- **Tipografía:** Una sola fuente — **Poppins** (pesos 400/600/700). Prohibidas: Inter, Roboto, Arial, Open Sans, Helvetica (solo Geist, Manrope, Geist Mono, Poppins están permitidas).

## Estado actual (validado)

- **Build exitoso:** `$env:CLIENT='vital-veterinaria'; npx astro build` generó `dist/` sin errores.
- **Archivos en `dist/`:** `index.html`, `404.html`, `privacidad/index.html`, `terminos/index.html`, `robots.txt`, `sitemap-0.xml`, `sitemap-index.xml`.
- **Componentes creados:** `Icon.astro`, `Nav.astro`, `GhlForm.astro`, `Hero.astro`, `TrustStrip.astro`, `TaglineReveal.astro`, `ProblemSolution.astro`, `Benefits.astro`, `Services.astro`, `HowItWorks.astro`, `SocialProof.astro`, `Areas.astro`, `Faq.astro`, `RiskReversal.astro`, `FinalCta.astro`, `Footer.astro`, `FloatingCta.astro`.
- **Layout base:** `src/layouts/BaseLayout.astro` con Poppins, OG, skip-link, scripts de IntersectionObserver para reveals y tagline.
- **CSS global:** `src/styles/global.css` con Tailwind + utilidades (reveal, tagline-word, btn-primary, btn-ghost, hero-gradient, ease-fluid, etc.).
- **Datos del cliente:** `pages/vital-veterinaria/content.ts` con NAP, hero, beneficios, servicios, cómo funciona, testimonios (reseñas reales de Google), form GHL, ubicación, FAQ (8 preguntas), riesgo-reversión, CTA final, footer.
- **Rutas extra:** `404.astro`, `privacidad.astro`, `terminos.astro` creadas y en `dist/`.
- **Validaciones:** No hay lorem ipsum en HTML. No hay porcentajes redondos inventados en texto. Jerarquía de headings correcta (un `<h1>` por página). Imágenes optimizadas a WebP (hero 55KB→37KB).
- **Preview:** Se levantó con `npx astro preview --port 4321` y se verificó visualmente con Playwright (screenshot desktop).
- **Documentación:** `README.md` con guía para agregar nuevos clientes.

## Siguiente paso concreto

Desplegar en Cloudflare Pages:
1. Crear un proyecto de Cloudflare Pages por cliente, apuntando al repositorio `mi-fabrica-de-landings`.
2. En el entorno del proyecto de Cloudflare Pages, definir:
   - `CLIENT=vital-veterinaria`
   - `SITE_URL=https://dominio-cliente.com`
   - `NODE_VERSION=22`
3. Build Command: `pnpm build:vital` (o `pnpm build` con `CLIENT` ya definido).
4. Output Directory: `dist`.
5. Para agregar un nuevo cliente, copiar la carpeta `pages/vital-veterinaria/` a `pages/<nuevo-cliente>/`, editar su `content.ts`/`brief.md`/`seo.json` y crear un nuevo proyecto de Cloudflare Pages con su propia variable `CLIENT`.

- **Espaciado:** Solo valores de la tabla del skill (0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96).
- **Radios:** Solo valores de Tailwind con fórmula anidada (`inner = outer - gap` si < 32px y resultado > 2).
- **Fondos:** Planos, sin gradientes. El gradiente solo sobre el texto del hero (`#000000 → #666666`).
- **Iconos:** Phosphor (instalado `@phosphor-icons/core`, 1512 iconos, `currentColor`).
- **Movimiento:** Cubic-bezier `cubic-bezier(0.32, 0.72, 0, 1)`, duraciones ≥800ms, IntersectionObserver para reveals (nunca `scroll` sin throttle), hamburguesa morph a X, nav modal con vidrio pesado (`backdrop-blur-3xl`).
- **Tagline reveal (B11):** Sección obligatoria con ≥2 líneas, palabra por palabra en orden de lectura, tamaño `text-4xl` a `text-6xl`, máximo 680px.

### 7. Assets
- Las 4 fotos originales `.jfif` en `public/photos/vital-veterinaria/` se convirtieron a `.jpg` en `pages/vital-veterinaria/assets/`.
- Se generó `og-cover.jpg` (1200×630) con sharp en `public/vital-veterinaria/assets/`.
- Build optimiza automáticamente las imágenes a WebP.

### 8. CTA primario
Es el formulario de GoHighLevel (`oqpia.dubanfcc.xyz/widget/form/C4LObFZBIiHpCitjCcHE`), embebido vía iframe con carga lazy bajo el fold. El CTA secundario es click-to-call (`tel:+573114756611`) y WhatsApp (`wa.link/tsg1gw`).
