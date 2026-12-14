---
description: SDD · Implementa UNA tarea, tests primero (uso: /sdd-implement NNN-nombre T3)
agent: build
---
Lee .opencode/project.vars.md. Implementa SOLO la tarea $2 de specs/$1/tasks.md, siguiendo specs/$1/plan.md, docs/constitution.md y la skill sdd.
1. Escribe primero los tests y comprueba que fallan.
2. Escribe el código hasta que pasen.
3. Ejecuta el TEST_CMD de project.vars.md (y LINT_CMD si no es none) y muéstrame el resultado.
4. Marca $2 como hecha en tasks.md e indica qué RF cubre.
5. Pausa visual: si el UI_CHECK de project.vars.md no es `none`, cuenta las tareas `[visual]` de tasks.md. Si acabas de llegar a `ceil(visuales_totales / 2)` o terminaste la última tarea, PARA y avisa: "PAUSA VISUAL (parcial|final): revisa con RUN_CMD y ejecuta /sdd-visual $1 parcial|final". No valides ni empieces la siguiente tarea.
Después PÁRATE. No empieces la siguiente tarea.
