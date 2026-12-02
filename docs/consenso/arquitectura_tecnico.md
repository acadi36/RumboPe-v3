# Arquitectura técnica — RumboPe juego (juez técnico)

## Horas estimadas (total ~29 h)
G01 1 · G11 4 · G12 2 · G04 2 · G07 2 · G09 2 · G08+G10 2,5 · G05 2 · G14 2 · G13 4 · G15 2 · G16 1,5 · G17 1 · G18 1 · G19 1 (transversal). G03 se reemplaza por un "replay rápido" de los juegos de G02 (+1 h, opcional). G06 se corta.

## Hitos
1. **H0 (4 h):** CSV→JSON tipado, clases G01, motor G11, tests en verde.
2. **H1 MVP jugable (10 h):** G12 → 4 juegos (G04, G07, G09, G08 con pista de datos) → G14. Deploy en Vercel ya en este hito.
3. **H2 (6 h):** G13 Wrapped, G18 modo jurado, G17.
4. **H3 (5 h):** G15 con plantilla, G16, G05 como quinto juego.
5. **H4 (4 h):** pulido, móvil real, video.

## Estructura
```
data/carreras.csv → scripts/build-data.ts → lib/data/carreras.json
lib/engine/ (clases.ts, scoring.ts, trace.ts)   // puro, sin React
lib/games/ (un archivo por juego + config JSON)
app/(play)/…  app/resultado/  app/familia/[code]/
app/api/yo2032/route.ts                          // único endpoint de servidor
tests/engine.test.ts + fixtures/perfiles.json
```
- **Cliente:** juegos, motor, Wrapped, estado (zustand + localStorage, borrar con un toque).
- **Servidor:** solo `/api/yo2032`. Recibe IDs de carrera y rasgos ya calculados (nunca texto libre del usuario), arma el prompt en el servidor y devuelve texto plano.
- **API key:** `GEMINI_API_KEY` en env de Vercel, nunca con el prefijo `NEXT_PUBLIC_`.
- **Persistencia:** alias local, sin cuentas ni BD. El link familiar G16 codifica solo IDs de carrera y rasgos en base64url.

## Pruebas
Vitest sobre el motor con los 10 perfiles. En cada uno se verifica: 3 caminos válidos del CSV, ≥1 técnico, salida determinista (snapshot), suma de pesos = 1 y que cada punto tenga su traza. P10 tiene que dar un resultado no vacío y con baja confianza. Un test e2e con Playwright recorre el modo jurado en viewport 390×844.

## Riesgos y mitigación
1. **Gemini cae o se agota la cuota en vivo:** timeout de 6 s, luego plantilla; el modo jurado usa plantilla por defecto.
2. **Alucinación o prompt injection:** el prompt no recibe texto libre. La salida se valida contra una lista blanca (sin cifras ajenas al CSV, sin "S/" fuera de la pensión) y se renderiza como texto, nunca HTML (anti-XSS).
3. **Abuso del endpoint:** rate limit por IP en memoria, same-origin sin CORS abierto, tope de tokens.
4. **Exportar 9:16 falla en iOS Safari:** html-to-image con fuentes locales; si falla, se pide "toma captura" con el layout ya en 9:16.
5. **Rendimiento móvil o agente que se desvía:** imports dinámicos por juego, sin Lottie pesados, emojis como PNG. Specs cerradas por hito y revisión de diff antes de avanzar.
