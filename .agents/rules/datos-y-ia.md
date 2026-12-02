---
trigger: glob
globs: "lib/engine/**,lib/ai/**,lib/data/**,data/**,scripts/**,app/api/**"
description: Integridad de datos del sponsor y reglas para la IA (anti-alucinación, sin texto libre).
---
# Datos e IA
- Fuente única: `data/carreras.csv`, `data/perfiles.csv`, `data/clases.json`. No edites los CSV del sponsor.
- Si un cálculo necesita un dato que no está en el CSV, no lo inventes: muestra "Este dato no lo tenemos" y deja una TODO en `docs/ESTADO.md`.
- El motor decide; la IA redacta. La IA recibe IDs y rasgos calculados, nunca texto escrito por el usuario.
- Toda salida de la IA pasa por `verificador.ts` antes de mostrarse; si falla, plantilla.
- Cada cambio en pesos del motor: correr `npm test` (casos dorados) y anotarlo en `docs/DECISIONES.md`.
