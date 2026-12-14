# Brief THASCONT

Intake congelado en diciembre de 2026. Todo el copy de la landing sale de este documento.

## Negocio

- **Razón comercial:** THASCONT
- **Titular:** José Ancízar Tovar Herrera
- **Perfil:** contador público y asesor contable, tributario y financiero
- **Especialidades:** revisoría fiscal y gerencia tributaria; auditoría forense; diplomado en normas internacionales NIIF
- **Trayectoria:** desde el año 2000 como fundador de THASCONT, 26 años de ejercicio, más de 50 empresas atendidas
- **Sede:** Villeta, Cundinamarca. Atención virtual al resto del país
- **Equipo:** José Ancízar Tovar Herrera (contador público), Yuri Fernanda Morera (contadora pública), Ángela Hernández (contadora pública) y Alejandra Hernández (tecnóloga en contabilidad, cursa octavo semestre)

## NAP

```
THASCONT
Calle 4 #8 29, Villeta, Cundinamarca
Teléfono y WhatsApp  310 8009407
Correo  thascont33@yahoo.es
Lunes a viernes 8:00 a. m. a 5:30 p. m.
Sábados 8:00 a. m. a 12:30 p. m.
Mapa  https://maps.app.goo.gl/CemaWjsfUTL5K29t6
```

## Decisiones de conversión

- **Público:** empresas y sociedades (SAS, sociedades comerciales, empresas familiares).
- **Acción principal:** conversación por WhatsApp con mensaje prellenado. Teléfono y correo como secundarios.
- **Sin formulario:** no hay GHL ni backend. Un formulario que no envía a ningún lado resta más de lo que suma.
- **Sin testimonios:** el negocio todavía no tiene redes ni reseñas verificables. Se reemplaza por trayectoria con cifras reales (26 años, más de 50 empresas, 3 especialidades). No se inventan reseñas ni `aggregateRating` en el schema.

## Sistema visual

- Marca: verde `#0F8A2F`, negro `#0E0E0E`, tinte `#E6F3EA`.
- Tokens en variables CSS dentro de `src/styles/global.css`, bloque `[data-theme='thascont']`. Los valores de Vital quedan como `:root`.
- Tipografía Poppins (una sola, sin itálicas, sin pesos ultra bold). Escala de Tailwind.
- Hero oscuro: titular con gradiente blanco a gris (`hero-gradient-dark`), cuerpo en blanco al 70%.
- Iconografía Phosphor.

## Hero: "El cierre del mes"

No hay video generado. El hero es un SVG inline que se ordena con el scroll.

- Ocho comprobantes desordenados que se alinean en una tabla.
- Barras de datos que aparecen por fila, checks de vencimiento que se dibujan.
- Barra de cierre que se llena y estado final en HTML: `Presentado. Sin sanciones.`
- Un listener de scroll con `requestAnimationFrame` escribe `--p` (0 a 1); cada pieza resuelve su progreso local con `clamp()` en CSS.
- Sin JavaScript, con movimiento reducido o con `--p` en 1, queda el cuadro final.
- Peso del SVG: menos de 25 KB. Sin librerías.

## Estructura

Hero, credenciales, tagline, problema y solución, beneficios, servicios, cómo funciona, fundador, equipo, trayectoria, ubicación, FAQ, compromisos, cierre y footer.

## Archivos

```
pages/thascont/
  brief.md  content.ts  seo.json
  index.astro  404.astro  privacidad.astro  terminos.astro
  assets/  alejandra.png  ancizar-oficina.jpg  ancizar-oficina-2.jpg
           ancizar.jpg_65becfc2_2K.jpg  angela.png  hero-contador.jpg
           hero-oficina.jpg  team-nuevo.webp  team.jpg  yuri.png
src/components/
  ClosingHero.astro   (nuevo, exclusivo de THASCONT)
  Founder.astro       (nuevo)
  Team.astro          (nuevo)
  TrackRecord.astro   (nuevo)
```

## Pendientes conocidos

- Dominio definitivo. El sitio construye con `SITE_URL`; por defecto usa `https://thascont.pages.dev`.
- Video propio de la oficina, si algún día se quiere reemplazar el SVG por material grabado.
