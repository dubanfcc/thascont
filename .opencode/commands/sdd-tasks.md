---
description: SDD · Divide el plan en tareas pequeñas y verificables
agent: build
---
Lee .opencode/project.vars.md (MAX_TASKS). A partir de specs/$1/spec.md y specs/$1/plan.md, genera specs/$1/tasks.md siguiendo el formato de la skill sdd:
- Tareas pequeñas (máx. 20-30 min cada una), en orden de dependencia.
- Cada una con los RF que cubre y una línea "Hecho cuando:" verificable con comando exacto.
- Checkboxes.
- Máximo según MAX_TASKS en project.vars.md: si salen más, propón dividir la spec.
