---
description: SDD · Genera el plan técnico de una spec aprobada
agent: build
---
Lee .opencode/project.vars.md, docs/constitution.md, AGENTS.md y specs/$1/spec.md. Usa la skill sdd.
NO escribas código.
Genera specs/$1/plan.md con: tabla archivos×RF y responsabilidad de cada uno, funciones puras testeables, algoritmo en pseudocódigo, cómo se muestra en la interfaz (sin código), contrato externo si aplica, decisiones técnicas justificadas (con su alternativa descartada) y estrategia de tests con el TEST_CMD de project.vars.md mapeando cada RF a su prueba.
Todo debe respetar la constitución y cubrir todos los RF. Si la spec no está aprobada o tiene dudas abiertas, para y avísame.
Espera mi aprobación explícita antes de generar tareas.
