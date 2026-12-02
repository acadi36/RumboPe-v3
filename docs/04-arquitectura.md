# 04 · Arquitectura

## Stack (todo gratuito)
- **Next.js (App Router) + TypeScript estricto + Tailwind CSS + framer-motion.** Estado: zustand con persistencia en **sessionStorage** (se pierde al cerrar la pestaña; sin PWA ni service worker). Validación: zod. Tests: Vitest (motor) + Playwright (1 recorrido e2e del modo jurado en 390×844).
- **IA:** Google Gemini (free tier) **solo desde el servidor** (route handler). Respaldo: plantillas.
- **Deploy:** Vercel (plan gratuito) con `GEMINI_API_KEY` y `GEMINI_MODEL` como variables de entorno. Repo público en GitHub con licencia MIT.
- Sin base de datos, sin login, sin analítica de terceros, sin librerías de motor de juego.

## Estructura de carpetas sugerida
```
data/                     carreras.csv, perfiles.csv, clases.json (fuente)
scripts/build-data.ts     CSV → lib/data/*.json tipados (se corre en prebuild; valida 40 filas y columnas)
lib/
  data/                   carreras.json, perfiles.json, clases.json, sinonimos.json, juegos/J1..J5.json (config de microjuegos)
  engine/                 afinidad.ts, puntaje.ts, seleccion.ts, confianza.ts, explicacion.ts, traza.ts  (puro)
  ai/                     prompt.ts, verificador.ts, plantillas.ts                                     (servidor)
  safety/                 cuidado.ts (reglas locales de angustia), privacidad.ts
  share/                  payload.ts (base64url de IDs), wrapped-export.ts
  store/                  sesion.ts (zustand + persist en sessionStorage + borrarTodo)
components/
  games/                  MecanicaOrdenar.tsx, MecanicaConectar.tsx, MecanicaElegir.tsx, JuegoRunner.tsx
  hud/  cards/  wrapped/  lab/  backstage/  safety/  ui/
app/
  page.tsx                portada
  casting/  juego/  revelacion/  caminos/  rumbo/  familia/  jurado/
  api/lectura/route.ts    único endpoint de servidor ("La IA te lee")
tests/                    engine.test.ts, golden.test.ts, verificador.test.ts, fixtures/perfilASesion.ts
e2e/jurado.spec.ts
public/emoji/             PNG de Fluent Emoji 3D usados (con LICENSE)
```

## Qué corre dónde
| Pieza | Dónde | Por qué |
|---|---|---|
| Juegos, motor, explicaciones, laboratorio, Wrapped, imagen para compartir | Cliente | Rápido, sin enviar datos |
| Guardarraíl de cuidado (texto local) | Cliente | El texto libre nunca sale del dispositivo |
| "La IA te lee" (redacción) + Verificador | Servidor `/api/lectura` | La key no se expone; validación antes de responder |
| Vista familia | Cliente, desde el payload del link | Sin servidor ni base de datos |

## `/api/lectura`
- `POST` JSON validado con zod (solo datos calculados, nunca texto escrito): `{ top: CarreraId[3], build: [[ClaseId, pct],[ClaseId, pct]], stats: ClaseId[] (≤5, ordenadas), juegos: {id: JuegoId, rating: 1|0.5|0}[] (≤5), cursosFuertes: Curso[] (≤3), preferencia: enum, trabajarPronto: boolean, preocupacion: enum, grado: '4'|'5', confianza: enum }`. `CarreraId` = `/^C(0[1-9]|[1-3]\d|40)$/`. Cualquier otro campo → 400.
- Construye el prompt en el servidor con la ficha del CSV. Llama a Gemini con timeout 6 s y `maxOutputTokens` bajo. Pasa la salida por `verificador.ts`. Responde `{ frases: string[], fuente: 'ia'|'plantilla', tachadas: {texto, motivo}[] }`.
- Rate limit en memoria: 10 req/min por IP. Solo `same-origin` (sin CORS abierto). Cabeceras: `Content-Security-Policy` básica, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`.
- La salida se renderiza **como texto** (nunca `dangerouslySetInnerHTML`).

## Payload de la vista familia
`/familia#<base64url(JSON)>` con `{ v:1, a?: alias, b: [clase,%][], c: [{id, gemela?}], p: preocupacionTipo?, pres?: number }`. Se valida con zod al abrir; si es inválido, pantalla amable. El fragmento `#` no viaja al servidor.

## Seguridad y privacidad (checklist del jurado técnico)
- `.env*` en `.gitignore` desde el commit 1; `.env.example` sin valores. Antes de hacer público: `git log -p --all | grep -iE "AIza|api_key|secret"` vacío.
- Sin endpoints de escritura, sin SQL, sin cookies de sesión (no aplica CSRF). XSS: todo texto escapado por React; sin HTML de la IA.
- Prompt injection: la IA no recibe texto del usuario; el verificador bloquea salidas fuera de la ficha.
- Funciones reales: lo que el panel ¿Cómo lo supimos? muestra sale de la traza real del motor y del verificador.
- `README.md` con arquitectura en 1 diagrama, cómo correr local (`npm i && npm run dev`), variables de entorno, decisiones de seguridad y licencias de assets.

## Rendimiento
- Cada juego con `dynamic import`. Emojis como PNG locales optimizados (`next/image`). Sin Lottie pesados (≤ 60 KB c/u si se usan). Fuentes con `next/font`.
- Meta: Lighthouse móvil ≥ 85 en rendimiento y ≥ 95 en accesibilidad en la portada y en las cartas.
