# 02 · Diseño de la experiencia (GDD)

> Base aprobada por consenso de especialistas y ajustada por el equipo (2/12). Votos e historia en `docs/consenso/` y `docs/DECISIONES.md`. Mejora libremente la ejecución visual y el movimiento sin romper las reglas de `AGENTS.md`.

## Idea central
Una sola historia continua en **3 actos**: el chico entra al **Casting** (sus datos como escenas de su película), **prueba** 5 microjuegos y recibe **"Tu Rumbo"**, un cierre **al estilo de un Wrapped**: historias verticales, minimalistas y llenas de movimiento, que terminan revelando **tu Top 3 de caminos** con suspenso y una imagen para **compartir en tus estados**. Después, quien quiera, explora el detalle en **"Tus caminos"**.

**Contexto de uso:** la web se usa 1 o 2 veces. No es una app instalable, no hay cuentas ni progreso guardado entre visitas. Todo vive mientras la pestaña está abierta.

## Flujo
```
Portada ─► ACTO 1 Casting (<1 min) ─► ACTO 2 Pruébalo: 5 microjuegos (~3 min) ─► ACTO 3 Tu Rumbo (Wrapped, ~1,5 min) ─► Tus caminos (explorar)
   ├ Modo jurado P10                                                         └ Compartir en mis estados
   ├ Vista familia (abre desde un link)                                                                 ├ ¿Y si…?
   └ 🔒 Tus datos                                                                                        ├ Ver empleo e ingresos (oficial)
                                                                                                        └ ¿Cómo lo supimos? (agentes)
```

## Portada
Estética del Wrapped desde el primer segundo: patrón op-art (círculos/ajedrez concéntricos en negro y crema) girando lento, "**Tu Rumbo 2026**" en tipografía gruesa enorme, el "2026" en el acento de marca moviéndose detrás del título, subtítulo "No la adivines, pruébala". Botón principal "**Empezar**". Secundarios: "Modo jurado: P10", 🔒 "Tus datos", "Soy de la familia (abre el link que te compartieron)".

## Acto 1 · Casting (datos mínimos como escenas, < 1 min)
Cada paso es una "escena" a pantalla completa con transición de claqueta, una pregunta y respuestas grandes tocables. Barra de rodaje arriba ("Escena 3/8"; 6 y 8 son opcionales). Al terminar: **"Casting cerrado: el papel es tuyo"**.
1. **Alias** (opcional, máx. 20 caracteres, "sugiéreme uno"). Aviso: "No pongas tu nombre real".
2. **Grado:** 4.º / 5.º.
3. **Tus cursos:** los 7 cursos del CNEB, cada uno con 4 niveles tocables (AD / A / B / C con caritas simples) + "prefiero no decir" (→ neutro).
4. **Presupuesto mensual de la familia:** slider (S/ 0 · 300 · 500 · 800 · 1 200 · 2 000+) + "no sé" (→ neutro). "Solo para avisarte costos; no descarta nada".
5. **Preferencia:** "Universidad" / "Técnico (más corto)" / "Me da igual" + chip "Quiero trabajar pronto".
6. **¿Ya tienes una carrera en mente?** (opcional) Buscador con las 40 del CSV + sinónimos locales de carreras que no están (`docs/03-motor.md` §Fuera de catálogo).
7. **¿Qué te preocupa?** (elige 1): "Que sea caro" · "Equivocarme / arrepentirme" · "Que sea muy largo" · "Conseguir trabajo" · "Lo que diga mi familia" · "Todos ya decidieron menos yo" · "Otra cosa" (texto local, 120 caracteres, solo para el guardarraíl).
8. **Gustos (opcional):** 6 tarjetas de rol con su vibe ("¿Cuáles te suenan a ti? 0-2") y hasta 5 chips de las 49 palabras del CSV.

## Los 6 roles (clases)
Nombres de profesión-rol, válidos para cualquier género (los que no tienen forma neutra van con "/a"). Id interno entre paréntesis (no cambiar en código):
| Rol | Id | Vibe (1 línea) | Stat |
|---|---|---|---|
| **Innovador/a** | glitch | Entiendes cómo funciona todo por dentro y lo mejoras. | Lógica |
| **Constructor/a** | crafter | Te prende armar, reparar y ver resultados que se tocan. | Manos a la obra |
| **Artista** | creator | Creas, cuentas historias y haces que algo se vea increíble. | Creatividad |
| **Estratega** | carry | Ves oportunidades, organizas al equipo y mueves recursos. | Liderazgo |
| **Guía** | support | Te importa que la gente esté bien y la ayudas a avanzar. | Empatía |
| **Analista** | lore | Investigas, notas detalles y ordenas datos. | Curiosidad |
Cada rol tiene **un color de acento** (ver `docs/05-sistema-visual.md`). El mapeo carrera → rol está en `data/clases.json`.

## Acto 2 · Pruébalo: 5 microjuegos (sin perder, sin cronómetro visible)
Cada juego se presenta como "**una probadita, no el trabajo real**". Construidos con **3 mecánicas reutilizables** (ordenar, conectar, elegir con consecuencia); cada juego es **un JSON**. Tras cada juego: "**¿Qué tal te pareció?**" 😍 / 😐 / 🙅 (un toque). Un pulso pequeño en la esquina muestra que el juego sumó a un rol (sin tablero grande: lo grande se revela en el Wrapped).

| # | Juego | Mecánica | Roles (peso) | Tags del CSV |
|---|---|---|---|---|
| J1 | **Debug del robot** — ordena 3-4 bloques para que el robot llegue a la batería; si falla, se ilumina el paso exacto y se reintenta sin castigo. Nivel 2 con un bucle. | ordenar | glitch 1 · lore 0.4 | programar, resolver problemas, tecnología, crear aplicaciones |
| J2 | **Enciende el barrio** — conecta cables de colores a sus bornes para encender casas; nivel 2 con interruptor en serie. Skin alternativa **"Conecta la red"** (antena → satélite → router). Arte original. | conectar | crafter 1 · glitch 0.4 | armar cosas, circuitos, instalaciones, redes, máquinas |
| J3 | **Portada exprés** — elige paleta, tipografía y encuadre para la portada del evento del cole; un público animado reacciona. Sin respuesta correcta. | elegir | creator 1 · carry 0.3 | diseño, dibujar, creatividad, redes sociales, contar historias |
| J4 | **Tu juguería** — 3 días: elige precio (S/ 2 · 3 · 4) y cuánta fruta comprar; ventas animadas por día (lluvia el día 2); ajusta. | elegir | carry 1 · lore 0.4 | negocios, emprender, organizar, números |
| J5 | **Turno de ayuda** — llegan 3 personas (dolor de muela, estrés por examen, pelea por un trabajo grupal); decides a quién atender primero y qué decir. Feedback empático, nunca "incorrecto". Sin consejos médicos reales. | elegir | support 1 · lore 0.3 | ayudar a personas, escuchar, salud, enseñar, justicia |

- **Analista** no tiene juego propio: suma por pesos secundarios (J1, J4, J5) y por gustos del casting.
- **Conducta** (peso bajo, nunca habilidad): 0.5 por completar + 0.25 por explorar opciones extra + 0.25 por pedir otra ronda (tope 1). Nunca tiempo ni errores. "Saltar" = 😐, conducta 0, no cuenta como juego calificado.
- Cada juego ≤ 45 s, ≤ 3 líneas de texto, arrastre con alternativa "toca origen → toca destino", botón "Saltar".

Esquema JSON (`lib/data/juegos/J1..J5.json`):
```json
{ "id": "J2", "mecanica": "conectar", "skin": "barrio", "titulo": "Enciende el barrio",
  "intro": "Conecta cada cable a su color", "clases": {"crafter": 1, "glitch": 0.4},
  "tags": ["armar cosas", "circuitos", "instalaciones"],
  "niveles": [ { "pares": [["rojo","rojo"],["azul","azul"],["amarillo","amarillo"]] }, { "pares": [], "serie": true } ],
  "pulso": "te gustó conectar y ver la luz", "salidaEjemplo": "C33" }
```

## Acto 3 · Tu Rumbo (el Wrapped) — el corazón del cierre
**Todo el cierre es un Wrapped**: historias verticales 9:16 a pantalla completa, avance con toque (derecha avanza, izquierda retrocede, mantener pausa), barras de progreso arriba, cada historia con **un dato grande + un remate corto**. Lenguaje visual en `docs/05-sistema-visual.md` (base negro/crema + acento del rol del chico, línea que se dibuja sola, patrones op-art, tipografía gruesa animada, formas que rebotan). Duración total ~1,5 min. Números siempre reales de la sesión.

| # | Historia | Qué muestra (ejemplo) | Movimiento |
|---|---|---|---|
| 1 | **Apertura** | "Tu Rumbo 2026" + "Basado en hechos reales: tus jugadas de hoy" | patrón op-art girando, "2026" enorme deslizándose detrás |
| 2 | **Tu número** | "**5 retos. 23 decisiones.**" → remate: "Y dijiste más de lo que crees." | número que cuenta hacia arriba, línea que lo rodea |
| 3 | **Lo que más te prendió (Top 5)** | Ranking 1-5 de stats (Creatividad, Liderazgo…) con la jugada que lo prueba | barras que entran una por una, como un top de géneros |
| 4 | **Tu rol** | "**Eres Estratega.**" → "60 % Estratega · 40 % Analista. Ves oportunidades donde otros ven caos." | la palabra crece, la línea la encierra, el fondo vira al color del rol |
| 5 | **La IA te lee (en vivo)** | La IA escribe **letra por letra**, como un chat, una lectura **concreta** de tus respuestas: qué elegiste, qué juegos te prendieron, tus cursos fuertes, tu preocupación, y una frase en condicional sobre tu #1. Sin frases motivacionales ni dramatismo. Rótulo pequeño: "Escrito por IA con tus datos · verificado". | cursor parpadeando, escritura a ritmo de lectura, botón "saltar" que completa el texto |
| 6 | **Lo que no te prendió (por ahora)** | "J4 no fue lo tuyo. Anotado." | forma que se encoge y sale de cuadro |
| 7 | **Tu Top 3 de caminos** (clímax) | "Tus 3 caminos más cercanos hoy" → **3 cartas boca abajo**. Cada carta se revela con **3 toques**: toque 1 tiembla suave, toque 2 tiembla más fuerte y brilla con el acento del rol, toque 3 se voltea con impacto (y vibración opcional). Frente revelado: nombre, Universitaria/Técnica, ⏱ duración, 💰 pensión ref., 🎯 primera salida laboral y **una** razón. Se revelan en orden #3 → #2 → #1 (el #1 más grande). Chip con su **gemela** uni/técnica. | temblor creciente, destello, flip 3D, partículas mínimas |
| 8 | **Comparte tu Rumbo** | Tarjeta resumen 9:16 para **estados de WhatsApp e historias**: tu rol, tu Top 5 de lo que te prendió y tu Top 3 de caminos, en el color de tu rol. Botón principal "**Compartir en mis estados**"; secundarios: "Guardar imagen", "Enviar a mi familia", "**Ver mis caminos a fondo**". | la tarjeta se arma pieza por pieza |

**Confianza baja (P10):** en la historia 7, la carta #1 tiembla pero no termina de voltearse: "Tu #1 aún se está definiendo… juega 2 retos más" (botón que lleva a 2 retos extra y vuelve). Las #3 y #2 sí se revelan. Nunca se presenta como seguro.

**Carrera que tenías en mente:** si la eligió en el casting y está en el CSV, aparece después del Top 3 como carta extra "La que tenías en mente" con su encaje real; si no está en el CSV: "No está en nuestra base; lo más cercano es…".

**Compartir:** la imagen se genera con `html-to-image` y se comparte con la Web Share API (`navigator.share` con archivo) para abrir directamente WhatsApp/Instagram en el celular; si no está disponible, se descarga. **Por defecto sin nombre**; un interruptor "Mostrar mi alias" antes de compartir. Nunca nombre real, colegio ni preocupación.

## Tus caminos (explorar con calma, después del Wrapped)
Pantalla normal (no historia), en el mismo sistema visual, para el chico o su familia:
- Las 3 cartas (y la "que tenías en mente") con **"Por qué te la mostramos"**: 3 evidencias de sus jugadas y respuestas, 1 "**Lo que no encaja**", la respuesta a su preocupación, **requisitos, duración, pensión y todas las salidas laborales del CSV**, y su **gemela** al mismo tamaño.
- **"Ver empleo e ingresos (fuente oficial)"** → Ponte en Carrera del Minedu (`https://ponteencarrera.minedu.gob.pe/`), nueva pestaña: "Datos del Estado; aquí no inventamos sueldos".
- **¿Y si…?**: presupuesto, duración máxima y modalidad reordenan las cartas en vivo y explican qué cambió.
- **¿Cómo lo supimos?** (panel de agentes con la traza real): Observador (jugadas → señales), Motor (fórmula y aporte por factor), Verificador (frases de IA revisadas contra el CSV, con lo tachado si hubo), Guardián (qué se guardó y dónde; estado del cuidado).
- "Volver a ver mi Rumbo" y "Empezar de nuevo".

## Vista familia (secundaria)
Link `/familia#<payload>` (IDs y rol; sin alias salvo que el chico lo active; sin preocupación textual). Vista sobria: "**Para conversar, no para decidir**", los caminos con duración, costo, salidas y por qué, 3 preguntas para conversar en casa y el recordatorio de que no hay sueldos ni sedes en la base. Botón WhatsApp.

## Guardarraíles visibles
- **🔒 Tus datos:** qué se guarda (alias, respuestas y jugadas, **solo mientras esta pestaña esté abierta**), qué no (nombre, colegio, correo, ubicación), qué recibe la IA (solo datos calculados, nunca lo que escribes), botón **"Borrar todo"**.
- **Cuidado:** chips de angustia o palabras de riesgo en el texto local → tarjeta cálida con **Línea 113, opción 5** y "habla con un adulto de confianza". La app no diagnostica.

## Modo jurado (P10)
Carga P10 con casting automático y guion fijo (J1 😐 · J2 🙅 · J3 😍 · J4 😐 · J5 😐; sin chips ni gustos; notas todo B; presupuesto S/ 1 000; "me da igual"; preocupación "todos ya decidieron"). Recorre casting y juegos acelerados y reproduce el Wrapped completo: el Top 3 revela #3 y #2 y deja el #1 "definiéndose" (confianza baja). Usa **plantilla** (no depende de la IA). En < 60 s. Banner: "Modo jurado: datos ficticios del sponsor".

> Actualización del Acto 2: la especificación vigente de las seis salas 3D está en [11-salas-3d.md](11-salas-3d.md). Sustituye los cinco minijuegos originales; los actos de casting y resultados se conservan.
