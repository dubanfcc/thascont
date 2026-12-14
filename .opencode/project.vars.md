# Variables del proyecto — única fuente de verdad

<!-- Los agentes y comandos leen este archivo ANTES de hacer nada. -->
<!-- No dupliques estos valores en AGENTS.md: referéncialos. -->
<!-- TEST_CMD / LINT_CMD / BUILD_CMD / RUN_CMD: comando real, o «none» para saltar. Nunca vacío. -->
<!-- SPEC_MODE: valor propio del proyecto; su significado está en docs/constitution.md. -->
<!-- Vars propias: se pueden añadir (ej. DENSITY_CMD); los comandos las leen por nombre. -->

PROJECT_NAME: "mi-fabrica-de-landings"
PROJECT_GOAL: "Fábrica de landings multi-cliente. Un cliente por carpeta en pages/. Deploy Cloudflare Pages con CLIENT env var."
STACK: "Astro 5 + Tailwind CSS 3 + sharp + @astrojs/sitemap"
TEST_CMD: "none"
LINT_CMD: "none"
RUN_CMD: "npm run dev"
BUILD_CMD: "npm run build"
DATA_RULE: "Nunca inventar datos. Todo sale de brief.md o extracción Playwright. Sin lorem ipsum."
SECRETS_RULE: "nunca en repo, solo .env.local"
UI_CHECK: "npm run build debe pasar sin errores. Revisar dist/ manualmente y medir la densidad de copy con DENSITY_CMD."
DENSITY_CMD: "node scripts/auditar-densidad.mjs dist/index.html"
LANG_CODE: "es"
LANG_DOCS: "es"
SPEC_MODE: "landing"
MAX_TASKS: "10"
APPROVALS: "spec,plan"
