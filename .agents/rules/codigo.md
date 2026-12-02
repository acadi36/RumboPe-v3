---
trigger: glob
globs: "**/*.ts,**/*.tsx"
description: Estándares de código, seguridad y rendimiento para TypeScript/React en RumboPe.
---
# Código
- TypeScript estricto; nada de `any` salvo en el borde de una librería, con comentario.
- `lib/engine/**` es puro: sin React, sin fetch, sin Date.now ni aleatorios (determinista y testeable).
- Componentes pequeños; lógica fuera de los componentes. Un juego = un JSON + una mecánica reutilizable.
- Nunca `dangerouslySetInnerHTML`. Todo texto de IA se renderiza como texto.
- Variables de servidor sin prefijo `NEXT_PUBLIC_`. Nada de secretos en código, tests ni ejemplos.
- `fetch` al LLM solo desde `app/api/**`, con timeout (AbortController 6 s) y zod en la entrada y la salida.
- Animaciones con framer-motion; respeta `useReducedMotion()`.
- Imports dinámicos para cada juego. Imágenes con `next/image`.
- Cada PR/commit pequeño, en español, describe el qué y el porqué.
