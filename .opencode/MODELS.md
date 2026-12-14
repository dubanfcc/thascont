# Modelos por agente

Regla base: un subagente **sin** `model:` hereda el modelo de la sesión padre. Por eso cada agente fija el suyo.

## Asignación actual (todo $0)

| Agente | Referencia | Cuota | Notas |
|---|---|---|---|
| `planner` | `omniroute/free-forever` | OmniRoute | combo = qwen3.8-max → qwen3.7-flash |
| `reviewer` | `omniroute/minimax31` | OmniRoute | MiniMax M3.1 Flash free, 128k |
| `implementer` | `opencode/deepseek-v4.1-flash-free` | OpenCode | rápido, código |
| `explore` / `general` | (hereda) | OpenCode | deepseek flash |
| `coordinator` | (hereda) | OmniRoute | orquesta |

Archivos: `.opencode/agents/{planner,implementer,reviewer}.md`.
Alias de OmniRoute: `providers.omniroute.models` en `C:\Users\hxc\.config\opencode\opencode.json` (formato V2; el bloque legacy `provider.omniroute` se eliminó al migrar).

## Rotación en 2 capas

OpenCode **no** hace failover entre providers. Solo reintenta timeouts (3 veces).
La rotación real vive en OmniRoute; el reparto entre providers es estático por agente.

**Capa 1 — OmniRoute (automática, gratis)**
Combo `free-forever`: `qwen3.8-max:free` primario → `qwen3.7-flash:free` fallback.
OpenCode solo ve `omniroute/free-forever`. Si el primario se agota, el proxy cambia de upstream.

**Capa 2 — Reparto por agente**
Cada agente pega a una cuota distinta. OpenRouter y NVIDIA quedan libres como respaldo.

## Runbook: si se agota una cuota

| Se agota | Cambiar a | Dónde |
|---|---|---|
| OpenCode free | `openrouter/minimax/minimax-m3.1-flash:free#high` | `implementer.md` |
| OmniRoute `minimax31` | `openrouter/minimax/minimax-m3.1-flash:free#high` | `reviewer.md` |
| OmniRoute combo | `openrouter/qwen/qwen3.8-max` (de pago) | combo en UI o `planner.md` |
| OpenRouter free | `nvidia/nvidia/nemotron-3.5-super-vl-120b-a12b#thinking` | el agente afectado |
| Todo | `opencode/glm-5.3-flash-free` o `opencode/minimax-m3.1-flash-free` | el agente afectado |

## Candidatos gratis verificados

| Modelo | Referencia | Cuota | Fuerte en |
|---|---|---|---|
| Qwen 3.8 Max | `omniroute/free-forever` | OmniRoute | razonamiento, plan |
| MiniMax M3.1 Flash | `omniroute/minimax31` | OmniRoute | revisión (128k) |
| MiniMax M3.1 Flash | `openrouter/minimax/minimax-m3.1-flash:free` | OpenRouter | respaldo |
| Nemotron 3.5 Super VL 120B | `nvidia/nvidia/nemotron-3.5-super-vl-120b-a12b#thinking` | NVIDIA | respaldo fuerte |
| Nemotron 3 Ultra 550B | `omniroute/openrouter/nvidia/nemotron-3-ultra-550b-a55b:free` | OmniRoute | respaldo |
| Qwen 3.7 Flash | `omniroute/free-forever` (fallback) | OmniRoute | rápido |
| DeepSeek V4.1 Flash | `opencode/deepseek-v4.1-flash-free` | OpenCode | edición de código |
| GLM 5.3 | `nvidia/z-ai/glm-5.3` | NVIDIA | respaldo |
| MiMo V2.6 Flash | `opencode/mimo-v2.6-flash-free` | OpenCode | tareas pequeñas |
| GLM 5.3 Flash | `opencode/glm-5.3-flash-free` | OpenCode | respaldo |

## Verificar

```bash
opencode auth list        # providers conectados
```

- Cambiar modelo de un agente = editar su `model:` en `.opencode/agents/<agente>.md`.
- Modelo nuevo de un proxy con ID raro = alias en `provider.<id>.models` con `modelID` (ver config global).
- OpenRouter free sin saldo: ~50 requests/día **por cuenta**, no por modelo. Rotar modelo ahí no reparte cuota.
- `free-forever` se sigue viendo en `/models` junto al alias; añadir modelos no borra los existentes.
