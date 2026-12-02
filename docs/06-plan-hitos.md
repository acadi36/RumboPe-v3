# 06 · Plan de construcción por hitos (~29 h)

Regla: no se empieza un hito sin que el anterior cumpla su **DoD**. Deploy público desde H1. Al cerrar cada hito: `npm test` en verde, `/qa`, actualizar `docs/ESTADO.md`, commit.

## H0 · Cimientos y motor (≈ 4 h)
- Proyecto Next.js + TS estricto + Tailwind + framer-motion + zustand + zod + Vitest. `.gitignore` con `.env*`. Licencia MIT. README mínimo.
- `scripts/build-data.ts`: CSV → JSON tipado (maneja BOM, listas con `;`), valida 40 carreras y 10 perfiles.
- Motor completo según `docs/03-motor.md` (afinidad, puntaje, selección con paridad y gemelas, confianza, evidencias, respuesta a la preocupación) + diccionario de sinónimos + 5 JSON de juegos.
- Tests: invariantes, casos dorados (≥ 80 % P01-P09, 0 violaciones), P10 baja, comparación con `referencia/simulacion-motor-salida.txt`.
**DoD:** `npm test` verde; tabla de resultados por perfil impresa en `docs/ESTADO.md`.

## H1 · MVP jugable de punta a punta (≈ 10 h)
- Descargar los Fluent Emoji 3D usados con su LICENSE.
- Portada → Casting (escenas) → 5 microjuegos con las 3 mecánicas reutilizables + calificación 😍/😐/🙅 → **Wrapped "Tu Rumbo" en versión base** (8 historias con datos reales, Top 3 con revelación de 3 toques, texto de "La IA te lee" con plantilla) → **Tus caminos** (por qué, no encaja, requisitos, salidas, gemelas).
- Store en sessionStorage + botón **Borrar todo** + tarjeta 🔒 Tus datos.
- **Deploy en Vercel** y link en el README.
**DoD:** un chico puede completar el recorrido en el celular en < 7 min sin ayuda; sin errores de consola; 390×844 y 360 px correctos.

## H2 · Lo que gana puntos (≈ 6 h)
- **Pulido del Wrapped:** patrones op-art, línea dibujada, tipografía animada, color del rol, temblor/flip del Top 3; **imagen para compartir** 9:16 con Web Share API (estados de WhatsApp/historias) y respaldo de descarga; interruptor de alias.
- **Modo jurado P10** (< 60 s, plantilla, banner de datos ficticios).
- **Guardarraíl de cuidado** (chips + reglas locales) con tarjeta Línea 113 op. 5.
- **Laboratorio ¿Y si…?** (presupuesto, duración, modalidad) con reordenamiento animado y explicación del cambio.
- **"La que tenías en mente"** (carta extra si eligió una carrera del CSV) y respuesta honesta para carreras fuera del catálogo.
- Botón **"Ver empleo e ingresos (fuente oficial)"** en cada carta.
**DoD:** e2e Playwright del modo jurado en verde; compartir probado en Android Chrome y iOS Safari (o respaldo).

## H3 · Agentes visibles y familia (≈ 5 h)
- `/api/lectura` con Gemini + **Verificador** + plantilla + timeout + rate limit; historia "La IA te lee" escribiéndose letra por letra con rótulo "Escrito por IA con tus datos · verificado".
- **¿Cómo lo supimos?** en Tus caminos, con la traza real (Observador, Motor, Verificador, Guardián).
- **Vista familia** (secundaria): payload en el link, vista sobria, botón WhatsApp.
**DoD:** tests del verificador en verde (incluye sueldo inventado e inyección); la app funciona igual con `GEMINI_API_KEY` vacía; ningún texto del usuario sale del dispositivo (revisar la pestaña Network).

## H4 · Pulido, QA y material (≈ 4 h)
- Pase de microcopy (≤ 12 palabras) con `/orientador`; pase visual y de movimiento con `/disenador-visual`; accesibilidad y `prefers-reduced-motion`.
- `/seguridad`: historial de Git sin secretos, cabeceras, rate limit, README de seguridad.
- `/qa`: checklist de `docs/07-aceptacion.md` completo en móvil real.
- `/pitch`: guion del video de 60 s y estructura del PDF de 7 láminas (`docs/08-pitch-y-video.md`).
**DoD:** checklist de aceptación al 100 %; repo público con README; link de deploy abierto.

## Si el tiempo aprieta (orden de recorte)
1. Skin "Conecta la red" de J2 → 2. Música/vibración → 3. Exportar imagen (dejar "toma captura") → 4. Panel 🎬 reducido a Motor + Verificador → 5. Laboratorio solo con modalidad.
**Nunca se recorta:** motor con POR QUÉ, cartas, gemelas, modo jurado, guardarraíles, borrar datos, deploy.
