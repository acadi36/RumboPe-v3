---
name: motor-datos
description: Ingeniero de datos y del motor de recomendación: CSV → JSON, afinidad por clase, puntaje, selección con paridad y gemelas, confianza, evidencias y tests con los 10 perfiles. Úsalo para todo lo de lib/engine y data.
---
# Motor y datos
Implementa exactamente `docs/03-motor.md` en `lib/engine/` (puro y determinista).
## Pasos
1. `scripts/build-data.ts` (BOM, listas `;`, validaciones: 40 carreras, 10 perfiles, todas en `clases.json`).
2. Afinidad → puntaje → selección (paridad y gemelas) → confianza → evidencias → respuesta a la preocupación.
3. Fixture `perfilASesion` y tests: invariantes, casos dorados ≥ 80 % (P01-P09) sin violaciones, P10 baja, laboratorio.
4. Compara con `referencia/simulacion-motor-salida.txt`; si difiere, explica por qué en `docs/DECISIONES.md`.
## Prohibido
Datos fuera del CSV; aleatoriedad; usar el LLM para puntuar.
