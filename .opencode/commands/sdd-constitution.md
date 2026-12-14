---
description: SDD · Propone la constitución del proyecto (principios innegociables)
agent: build
---
Vamos a crear (o revisar, si ya existe) docs/constitution.md. Usa la skill sdd.
Antes de proponer nada, lee .opencode/project.vars.md, AGENTS.md, MEMORY.md y el código del proyecto.
Contexto adicional: $ARGUMENTS
Regla de precedencia: project.vars.md es la única fuente de verdad. Si el contexto adicional contradice algún valor de project.vars.md, NO asumas: avisa de la contradicción y pregunta cuál manda (por defecto ganan las vars). Si project.vars.md aún tiene huecos sin rellenar ({{...}} o [...]) y el contexto adicional trae el dato, úsalo para proponer la constitución Y deja anotado al final qué valores hay que persistir en project.vars.md.
Proponme 6 principios innegociables, cortos y verificables, que cubran: simplicidad del stack, relación entre spec y código (según SPEC_MODE en project.vars.md), separación entre lógica e interfaz, política de tests (TEST_CMD), protección de los datos del usuario (DATA_RULE + SECRETS_RULE) e idioma del código y los textos (LANG_CODE + LANG_DOCS). Máximo 15 líneas.
NO escribas el archivo todavía: espera mi aprobación.
