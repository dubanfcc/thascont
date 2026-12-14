---
description: SDD · Revisión visual humana (uso: /sdd-visual NNN-nombre parcial|final)
agent: build
---

Lee .opencode/project.vars.md (RUN_CMD, UI_CHECK), specs/$1/spec.md y specs/$1/tasks.md.
Pausa visual "$2" (parcial|final) de la spec $1.

1. Comprueba que toca:
   - `parcial`: hay tareas `[visual]` y las hechas llegan a ceil(visuales_totales / 2).
   - `final`: no queda ninguna tarea sin marcar.
   Si no toca, dilo con el cálculo exacto y PARA.
2. Enséñame qué revisar: comando RUN_CMD, los RF visuales de spec.md y los criterios de UI_CHECK. Sin código.
3. Pregúntame si apruebo. No asumas aprobación: espera mi respuesta explícita.
4. Si apruebo: edita SOLO la línea "Revisión visual:" de spec.md a "parcial (AAAA-MM-DD)" o "aprobada (AAAA-MM-DD)".
   Si rechazo: no toques spec.md. Pídeme la lista de cambios y añade a tasks.md las tareas T<n> con [visual] que hagan falta.
5. Dime el siguiente paso exacto: la siguiente tarea de tasks.md o /sdd-validate $1.
