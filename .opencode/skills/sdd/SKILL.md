---
name: sdd
description: Úsala siempre que trabajes con Spec-Driven Development en este proyecto (docs/constitution.md o cualquier archivo dentro de specs/) — explorar código existente, redactar, revisar o cambiar specs, planes y tareas, o implementar y validar tareas de una spec.
---

# Spec-Driven Development (SDD)

## Antes de todo
1. Lee `.opencode/project.vars.md` (única fuente de `PROJECT_NAME`, `STACK`, `TEST_CMD`, `LINT_CMD`, `RUN_CMD`, `BUILD_CMD`, `DATA_RULE`, `UI_CHECK`, `SPEC_MODE`).
2. Lee `AGENTS.md`, `MEMORY.md`, `docs/constitution.md` (si existen) y la spec activa (`specs/NNN-*/`).
3. Nunca uses nombres, stacks o reglas de otros proyectos. Todo sale de `project.vars.md`.

## Flujo
```text
0-explore (solo brownfield) → constitution → spec → clarify → plan → tasks → implement → visual → validate → change
```

- Aprobaciones obligatorias: `spec`, `plan` y las pausas visuales (50 % y final) cuando `UI_CHECK` no es `none`. Clarify/tasks son implícitas si no hay `[NECESITA ACLARACIÓN]`.
- La spec manda: si algo no está en la spec, no se implementa. Si falta una decisión, se para y se pregunta.
- Un cambio de requisitos se hace primero en la spec, luego en el plan y las tareas, y por último en el código.
- Cada spec vive en su carpeta: `specs/NNN-nombre/` con `spec.md`, `plan.md` y `tasks.md` (`NNN` = siguiente número libre, nombre en kebab-case).
- Actualiza `MEMORY.md` SOLO al cerrar una spec, no en cada fase.

## Brownfield (proyectos que ya existen)
- Antes de la spec, mapea el código implicado (fase `0-explore`): qué archivos tocan la funcionalidad, qué convenciones existen, qué no se puede romper.
- El plan debe respetar lo existente y decir qué se reutiliza.

## Persistencia de specs (qué se edita cuando hay un cambio)
| Modo (`SPEC_MODE`) | Significado | Ante un `/sdd-change` |
|---|---|---|
| `spec-first` | La spec fue el punto de partida y muere | Se edita solo el código; la spec no se mantiene |
| `spec-anchored` (recomendado) | La spec vive y guía la evolución | Spec → plan → tasks → código, en ese orden |
| `spec-as-source` | Solo se edita la spec, el código se regenera | Se edita solo la spec |

## Pausa visual (specs con UI)

Si `UI_CHECK` en `project.vars.md` no es `none`, la implementación se interrumpe dos veces para revisión humana:

| Pausa | Cuándo | Qué se revisa |
|---|---|---|
| 50 % | al completar `ceil(visuales_totales / 2)` tareas marcadas `[visual]` | dirección visual: tipografía, jerarquía, encuadres |
| final | al terminar la última tarea | resultado completo antes de validar |

- Si `tasks.md` no trae ningún `[visual]`, contar la mitad del total de tareas.
- Cada pausa se registra en `spec.md`: `Revisión visual: parcial (AAAA-MM-DD)` o `Revisión visual: aprobada (AAAA-MM-DD)`.
- Sin `Revisión visual: aprobada`, `/sdd-validate` no arranca.
- Rechazo: se añaden tareas nuevas con `[visual]` a `tasks.md`; la spec no se toca mientras el requisito no cambie. Si cambia el requisito, primero `/sdd-change`.

## Plantilla de spec (spec.md)
```text
# Spec NNN — <Nombre>
Estado: borrador | aprobada | implementada
Revisión visual: pendiente | parcial (AAAA-MM-DD) | aprobada (AAAA-MM-DD)   (solo specs con UI)
## Contexto y objetivo
## Usuarios
## Historias de usuario
- HU-1. Como <rol>, quiero <acción> para <beneficio>.
## Definiciones (solo si hay términos ambiguos; si no, borrar)
## Requisitos funcionales (EARS, en español)
## Requisitos no funcionales (solo con umbral medible)
## Casos límite
## Fuera de alcance (siempre incluir)
## Criterios de finalización
## Dudas abiertas
- [NECESITA ACLARACIÓN] <duda concreta>
```
La spec describe el QUÉ y el POR QUÉ. Prohibido: stack, arquitectura, nombres de archivos, esquemas de datos, algoritmos o firmas: eso va en el plan.

## Requisitos en EARS (en español, orden fijo)
Un RF = una frase = un comportamiento verificable. Sin adjetivos no medibles (`rápido`, `intuitivo`, `robusto` sin umbral).

| Patrón | Forma | Cuándo |
|---|---|---|
| Ubicuo | `EL SISTEMA <hará>` | siempre cierto |
| Evento | `CUANDO <disparador>, EL SISTEMA <hará>` | responde a algo |
| Estado | `MIENTRAS <estado>, EL SISTEMA <hará>` | durante una condición |
| Opcional | `DONDE <característica>, EL SISTEMA <hará>` | solo si está presente |
| No deseado | `SI <condición>, ENTONCES EL SISTEMA <hará>` | errores y casos límite |

Reglas: cero o muchas precondiciones, cero o un disparador, un sistema, una o muchas respuestas. En requisitos complejos el orden es `MIENTRAS..., CUANDO..., EL SISTEMA...`.

Bien: `RF-4: SI el nombre ya existe (ignorando mayúsculas y espacios exteriores), ENTONCES EL SISTEMA no creará un duplicado e informará del conflicto.`
Mal: `RF-4: El sistema debe manejar bien los duplicados y ser rápido.` (sin patrón, sin criterio, dos ideas, adjetivo no medible)

## Entrevista de spec
Preguntas de UNA en UNA, máximo 5, esperando respuesta. Solo las que cambien lo que hay que construir (casos límite, errores, qué queda fuera). Si el usuario pregunta el CÓMO, redirige al QUÉ.

## Plan (plan.md)
Archivos y responsabilidades (tabla con RF por archivo) · Lógica en funciones puras testeables · Algoritmo en pseudocódigo · Interfaz sin código · Contrato externo si aplica (acordar antes de implementar) · Decisiones con alternativa descartada · Estrategia de tests con el `TEST_CMD` de `project.vars.md`, mapeando cada RF a su prueba.

## Tareas (tasks.md)
```text
- [ ] **Tn. <Descripción>.** RF-x, RF-y · [visual]
  - Hecho cuando: <comprobación verificable con comando exacto>.
```
Máximo 10 tareas de 20-30 min, en orden de dependencia. Si salen más, proponer dividir la spec.
Marca `[visual]` en toda tarea con cambio visible en pantalla: dispara las pausas del 50 % y final.

## Implementación
Una sola tarea cada vez: tests primero (en rojo), después el código, `TEST_CMD` en verde, marcar la tarea y parar. Nunca dar por hecha una tarea con tests en rojo. Si la tarea o el plan son imposibles, parar y explicar, no improvisar.

## Al revisar una spec existente
No reescribir: detectar y listar numerado en 4 bloques — (1) ambigüedades, (2) contradicciones, (3) casos límite no cubiertos, (4) conflictos con la constitución. Sin proponer soluciones hasta que lo pidan.
