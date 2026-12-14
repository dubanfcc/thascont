---
description: SDD · Valida la spec RF por RF (tests + verificación UI)
agent: build
---
Lee .opencode/project.vars.md (TEST_CMD, UI_CHECK). Recorre specs/$1/spec.md requisito por requisito.
Antes de empezar: si UI_CHECK no es `none` y spec.md no dice `Revisión visual: aprobada`, PARA y dime que ejecute /sdd-visual $1 final. Sin esa aprobación no valides. Para cada RF indica qué test lo cubre y el resultado de ejecutarlo con TEST_CMD.
Los RF de interfaz que no se puedan testear con TEST_CMD, verifícalos según UI_CHECK de project.vars.md.
Si algún RF no está cubierto o falla, dilo claramente. NO arregles nada todavía.
Después comprueba los criterios de finalización y dame un veredicto: ¿la spec está cumplida?
