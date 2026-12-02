# RumboPe

**No la adivines. Pruébala.**  
RumboPe es un orientador vocacional interactivo de **JHANIC** (equipo de estudiantes de la UNI) para **HACK[CIS] UNI 2026** (Track IA y Educación · Sponsor Manantial), dirigido a escolares de 4.º y 5.º de secundaria (15–17 años) y a sus familias.

En lugar de un cuestionario largo con porcentajes sin explicación, el estudiante **juega** retos breves inspirados en situaciones reales y recibe un resumen tipo *Wrapped* con **3 caminos del catálogo (carreras universitarias y técnicas)**, sus requisitos, duración, pensión referencial, salidas laborales y **el porqué exacto** de cada recomendación.

## ¿Qué nos diferencia?

- **Juegas en vez de responder un test:** cinco retos 2D y una misión 3D en primera persona (*Centro de operaciones*) que registran lo que disfrutas y eliges — sin notas de aptitud, sin cronómetro ni *game over*.
- **IA que redacta y se vigila, pero nunca decide:** un motor determinista en el navegador calcula las afinidades sobre el catálogo cerrado de 40 carreras (`data/carreras.csv`, con 24/27 aciertos en los perfiles dorados P01–P09). Gemini solo redacta la lectura final y un **Verificador anti-alucinación** comprueba cada frase antes de mostrarla; si falla o tarda más de 6 s, entra la plantilla sin romper la experiencia.
- **Explicación transparente y paridad técnica:** cada camino muestra qué jugadas e intereses lo activaron junto a su carrera **gemela** de la otra modalidad (universitaria ↔ técnica) al mismo nivel visual. El presupuesto informa sin excluir.
- **Listo para conversar en familia:** exporta una tarjeta PNG para estados y genera un enlace de **Vista familia** (`/familia`) con el resumen y tres preguntas guía para conversar en casa.
- **Cero datos de menores y cuidado activo:** sin cuentas, sin base de datos y sin analítica de terceros. Todo vive solo en la pestaña (`sessionStorage`) y se borra con un toque. Si el estudiante expresa angustia (chips o texto revisado solo en su dispositivo), se muestra una tarjeta de apoyo con la **Línea 113, opción 5** del MINSA.

## Probar RumboPe

[Vista previa privada](https://rumbope-jhanic-2026.cutemetal3.chatgpt.site). La vista previa usa lectura con plantilla.

Usa **Modo jurado** para ver el recorrido acelerado con **P10**, un perfil ficticio que llega con pocas pistas y un interés fuera del catálogo (confianza baja en el #1, para demostrar que RumboPe orienta sin forzar certezas). En **Tus caminos**, abre cualquiera de las tres fichas para ver el porqué, requisitos, duración, pensión referencial, salidas laborales y la gemela de otra modalidad.

Para correr el proyecto necesitas Node.js 22 o posterior.

```sh
npm ci
npm run dev
```

Abre <http://localhost:3000>. La lectura con plantilla está disponible sin credenciales. Si editas el catálogo del sponsor aguas arriba, ejecuta `npm run data:build` con Python 3 para regenerar los JSON. Los JSON de esta entrega ya se incluyen.

```sh
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Entra por **Ver los retos** para escoger una actividad. **Centro de operaciones** se juega en primera persona. Los [controles de movimiento](docs/12-misiones-pov.md) explican cómo recorrer la sala. El [mapa de las 40 carreras](docs/11-salas-3d.md) documenta cómo se vinculan al juego.

## Cómo funciona

1. **Casting y juegos.** Cinco retos 2D y una misión 3D. Las reacciones sobre lo que disfrutaste ayudan a describir tus preferencias de esta sesión.
2. **Observador y motor.** TypeScript en el navegador calcula afinidad, intereses, notas, presupuesto y modalidad sobre los 40 caminos del CSV. Conserva el catálogo completo y ofrece alternativas técnicas y universitarias. Las evidencias vienen de esa traza.
3. **Lectura y verificador.** `POST /api/lectura` recibe únicamente códigos y señales calculadas. Gemini, si está configurado, edita la lectura mediante una selección entre frases breves respaldadas por la sesión. El verificador comprueba cada frase y usa la plantilla ante cualquier discrepancia, error o demora. El motor siempre calcula las recomendaciones.
4. **Guardián.** Se revisa el texto de preocupación solo en el navegador. Las jugadas viven en `sessionStorage` y se pueden borrar con **Tus datos → Borrar todo**. No hay cuentas, base de datos ni analítica de visitantes. La vista familia usa un fragmento de URL con un resumen validado y el alias solo se incluye si la persona lo elige.

## Publicar en Vercel

Importa el proyecto desde el repositorio de tu equipo. Vercel detectará Next.js. Si van a habilitar Gemini, agrega `GEMINI_API_KEY` y `GEMINI_MODEL` a las variables del servidor en Vercel. Para probar localmente, usa `.env.local`. Deja ambos valores vacíos para usar la plantilla. La protección de frecuencia es por instancia del servidor y no depende de una base de datos externa.

El video, las láminas y el checklist de entrega se describen en [docs/08-pitch-y-video.md](docs/08-pitch-y-video.md), [docs/07-aceptacion.md](docs/07-aceptacion.md) y [docs/ESTADO.md](docs/ESTADO.md).

## Licencias

Código MIT, equipo JHANIC. Los datos y la documentación del reto identificados como material del sponsor conservan su atribución. Ilustraciones Fluent Emoji 3D de Microsoft ([licencia MIT](public/emoji/LICENSE)). Fuentes Inter y Space Grotesk ([OFL Inter](public/fonts/Inter-OFL.txt), [OFL Space Grotesk](public/fonts/SpaceGrotesk-OFL.txt)).

Las escenas se renderizan con Three.js (MIT). Los modelos y las texturas del entorno son propios del proyecto.
