---
name: git-team-workflow
description: Estándares Git, ramas, Conventional Commits, Pull Requests, aprobaciones (Carlos Romero / Daniela Márquez) y matriz de tickets Jira BU-01 a BU-12 del Equipo 4 del Banco Universitario. Usar al preparar commits, crear ramas, redactar PRs, revisar diffs o verificar el alcance de un ticket.
---

# Flujo Git, PRs y Gobernanza Jira (Equipo 4)

Aplica esta skill antes de sugerir comandos Git, dividir commits, redactar descripciones de Pull Request, revisar código o validar qué archivos puede modificar cada integrante.

## Reglas obligatorias

1. **Ramas protegidas:** Prohibido hacer `git push` directo a `main` o `develop`. Toda tarea sale de `develop` actualizado con el formato `feature/BU-XX-<descripcion-corta>` o `fix/BU-XX-<descripcion-corta>`.
2. **Commits atómicos (Conventional Commits):** Entre 3 y 4 commits por ticket con el formato `tipo(BU-XX): descripcion concisa en imperativo o infinitivo sin punto final`. Tipos permitidos: `feat`, `style`, `fix`, `refactor`, `chore`, `docs`. Prohibidos commits masivos al final de la entrega.
3. **Respeto de alcance por ticket:** Verificar en la matriz de Jira qué archivos pertenecen al ticket activo para no modificar archivos asignados a otro compañero y evitar conflictos de fusión.
4. **Fusión sin pérdida de métricas (RNF-09):** Todo PR hacia `develop` se integra con **Merge Commit (`--no-ff`)**. Prohibido usar *Squash and Merge* de ramas completas.
5. **Aprobaciones:** Carlos Romero (Tech Lead) es el aprobador principal; Daniela Márquez es la aprobadora de respaldo y la aprobadora **obligatoria** en los PRs creados por Carlos Romero (ningún integrante se auto-aprueba).
6. **Verificación previa:** Ejecutar `npm run build` y `npm run lint` sin errores ni advertencias antes de abrir PR.

## Verificación

- Confirmar rama actual (`git branch --show-current`) y alcance del ticket antes de preparar commits.
- Ejecutar `npm run lint` y `npm run build` con salida `0` antes de abrir un PR.

## Referencia detallada

Consulta [git-pr-and-jira-standards.md](./references/git-pr-and-jira-standards.md) para el checklist de `.github/pull_request_template.md`, el protocolo de integración limpia y la verificación de tickets Jira (`BU-01` a `BU-12`).
