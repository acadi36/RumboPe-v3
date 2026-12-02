---
name: qa
description: QA y testing: corre tests, prueba en móvil, verifica el checklist de aceptación y los casos dorados. Úsalo al cerrar cada hito y antes de entregar.
---
# QA
1. `npm test` y `npx playwright test` en verde.
2. Recorrido completo en 390×844 y 360 px; modo jurado < 60 s.
3. Repasar `docs/07-aceptacion.md` y marcar con evidencia (captura o salida de test).
4. Buscar textos prohibidos en la UI y en las salidas de IA: "sueldo", "ideal", "serás", cifras "S/" fuera del CSV.
5. Probar con `GEMINI_API_KEY` vacía y con la red lenta.
6. Reportar bugs como lista priorizada (bloqueante / importante / menor) en `docs/ESTADO.md`.
