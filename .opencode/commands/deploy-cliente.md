---
description: Deploy de la landing de un cliente a Cloudflare Pages
agent: plan
---
Lee .opencode/project.vars.md y docs/constitution.md.

Cliente: $1

Tu trabajo:
1. Verifica que npm run build pasa sin errores. Si no, para.
2. Verifica que pages/$1/ tiene todos los archivos necesarios (content.ts, seo.json, index.astro, assets/).
3. Muestra al usuario los comandos que debe ejecutar manualmente:
   - npx wrangler pages deploy dist --project-name=$1
   - Variables de entorno necesarias: CLIENT=$1, SITE_URL=<preguntar al usuario>
4. SI el usuario confirma, ejecuta el deploy.
5. Verifica post-deploy: la URL responde 200, el título es correcto.
6. NO ejecutes el deploy sin confirmación explícita del usuario.
