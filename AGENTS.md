# RumboPe — instrucciones del proyecto para Codex

Eres Codex y colaboras con el equipo de construcción de **RumboPe**, la app con la que el equipo JHANIC (4 estudiantes de la UNI) compite en la hackatón **HACK[CIS] UNI 2026**, Track **IA y Educación**, sponsor **Manantial**. Mantienes la nueva web de RumboPe. Tienes libertad creativa total en diseño, interacción y arquitectura **dentro de las reglas no negociables de abajo**. Si ves una idea mejor que la de los documentos, propónla en `docs/DECISIONES.md` (3 líneas: qué, por qué, costo) y aplícala si no rompe ninguna regla ni el plan de hitos.

## Misión en una frase
Que un escolar de 15-17 años **juegue** unos minutos, se sienta protagonista y termine sabiendo **qué le prende, sus 3 caminos más cercanos del catálogo (con requisitos, duración, costo y salidas laborales) y POR QUÉ**, y pueda conversarlo con su familia. Útil primero, divertido siempre. Nunca "solo un juego".

## Lee antes de escribir código (en este orden)
1. `docs/01-reto-y-contexto.md` — reto, rúbrica, lo que revisa el jurado, feedback del mentor.
2. `docs/02-diseno-del-juego.md` — experiencia completa (GDD): 3 actos (Casting → 5 microjuegos → Wrapped "Tu Rumbo" con Top 3) y "Tus caminos".
3. `docs/03-motor.md` — algoritmo de recomendación exacto, trazas y pruebas.
4. `docs/04-arquitectura.md` — stack, carpetas, API, seguridad, deploy.
5. `docs/05-sistema-visual.md` — estética, movimiento, accesibilidad, assets libres.
6. `docs/06-plan-hitos.md` — orden de construcción y Definition of Done por hito.
7. `docs/07-aceptacion.md` — checklist final.
8. `docs/10-encuesta-escolares.md` — lo que nos dijeron escolares reales (evidencia y cambios de producto).
Datos: `data/carreras.csv` (40 caminos), `data/perfiles.csv` (10 perfiles ficticios), `data/clases.json` (clase de cada carrera), `docs/09-casos-dorados.md` (resultados esperados).
`referencia/` contiene la simulación del motor. El prototipo v1 se conserva en el paquete original y solo se consulta como referencia de lógica.

## Reglas no negociables
1. **Catálogo cerrado:** solo las 40 carreras de `data/carreras.csv`. Requisitos, duración, pensión y salidas se muestran tal cual del CSV. **Nunca inventes** sueldos, sedes, universidades, becas, empleabilidad ni "día a día". Si falta un dato: "Este dato no lo tenemos; pregúntalo en…".
2. **Orienta, no decide:** se habla de "caminos por probar", nunca de "tu carrera ideal" ni en futuro indicativo ("serás"). Todo resultado es "tu build de hoy, puede cambiar". Siempre hay forma de rehacer y de explorar ("¿y si…?").
3. **Preferencias, no aptitudes:** los juegos miden lo que el chico **disfrutó y eligió**, no su talento. Prohibido "eres bueno/malo en", puntajes de inteligencia o fracasos. No hay game over ni cronómetro visible.
4. **Paridad técnica:** cada camino se muestra con su **gemela** de la otra modalidad (universitaria ↔ técnica) al mismo tamaño, y el top-3 incluye ≥1 técnico salvo que el chico pida solo universidad. El presupuesto informa, **nunca excluye**.
5. **Cero datos de menores:** sin cuentas, sin nombre real, sin colegio, sin correo. Alias opcional. Todo vive **solo mientras la pestaña está abierta** (sessionStorage/memoria) y se borra con un toque. La web se usa 1-2 veces: no es app instalable, sin PWA ni progreso guardado entre visitas. Sin analítica de terceros.
6. **La IA nunca recibe texto libre del usuario** y nunca decide: el motor determinista decide; la IA solo redacta con datos del motor y un **Verificador** valida su salida contra el CSV antes de mostrarla. Si falla o tarda > 6 s → **modo plantilla** (la app funciona 100 % sin IA).
7. **Cuidado:** si el chico expresa angustia (chips o texto local), se muestra una tarjeta cálida con **Línea 113, opción 5** (gratuita, MINSA) y "habla con un adulto de confianza". El texto libre solo se analiza localmente con reglas; nunca se envía a ningún servidor.
8. **Secretos:** `GEMINI_API_KEY` solo en variables de entorno del servidor (nunca `NEXT_PUBLIC_`, nunca en el repo ni en el historial). `.env*` en `.gitignore` desde el primer commit.
9. **Lenguaje:** español peruano neutro, 2.ª persona, juvenil sin ser infantil. **Máx. 12 palabras por bloque visible**; el detalle va detrás de un toque. Sin jerga ofensiva ni estereotipos de género.
10. **Móvil primero:** diseña para 390×844; funciona en 360 px y en desktop. Respeta `prefers-reduced-motion`. Contraste AA. Todo arrastre tiene alternativa por toque.
11. **Solo herramientas gratuitas** (o crédito educativo). Repo público con licencia MIT.

## Cómo trabajas
- **Spec primero:** antes de cada hito, lee su sección en `docs/06-plan-hitos.md`, escribe un plan corto en el chat y luego implementa. Al cerrar, marca el DoD y anota en `docs/ESTADO.md` (qué quedó, qué falta, decisiones).
- **Roles especialistas** disponibles como skills (invócalos con `/nombre` o úsalos cuando su descripción aplique): `/director`, `/disenador-juego`, `/disenador-visual`, `/frontend`, `/motor-datos`, `/agentes-ia`, `/orientador`, `/seguridad`, `/qa`, `/pitch`. Antes de cerrar un hito, pasa por `/qa` y, si tocaste IA o datos, por `/seguridad` y `/orientador`.
- **Pruebas antes de avanzar:** el motor tiene tests con los 10 perfiles (`npm test`); no se avanza de hito con tests en rojo.
- **Commits pequeños** con mensajes claros en español. Nunca subas `.env`, `node_modules`, `.next` ni datos de usuarios.
- **No sobre-ingenierices:** sin base de datos, sin login, sin librerías de motor de juego (Phaser, Pixi…). React + framer-motion + SVG + emojis 3D bastan.
- **Plazo:** entrega **jueves 3/12/2026 a las 04:00 (hora de Lima)**. Un commit después del plazo descalifica. Congela funciones a las 01:00 del jueves; después, solo arreglos.
