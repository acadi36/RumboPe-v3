# Candidatas — rediseño "RumboPe como juego" (ronda 1/12)

## Contexto fijo (no se discute)
- Usuario: escolares de 4.º-5.º de secundaria en Perú (15-17). Familias como segundo usuario. Reto Manantial: ≥3 caminos con requisitos, duración, salidas laborales y POR QUÉ entendible para un chico de 16 y su familia. La herramienta orienta, no decide. Cero datos reales de menores.
- Catálogo: SOLO las 40 carreras del CSV (26 universitarias, 14 técnicas). Columnas: tipo, área, duración, pensión mín/máx, requisitos, cursos_relacionados, intereses_afines (49 palabras), salidas_laborales. El CSV NO trae sueldos, sedes, becas ni día a día → nunca inventar.
- Perfiles de prueba: 10 ficticios; P10 (todo B, "música; videos; varias cosas", "todavía no sabe") es la demo.
- Mentor: demasiado texto, debe ser interactivo, con figuras/movimiento, sin ser infantil; seguridad de datos y padres serán calificados; "salgan de la caja".
- Líder: quiere que el chico sea el protagonista (main character), que sea divertido y disruptivo, PERO sobre todo útil: que termine sabiendo sus fortalezas y las carreras más cercanas. Le encanta el cierre tipo Spotify Wrapped. Descartó: Reigns-swipe, mascota guía que reacciona, "jefe final con papás", swipe "esto o aquello", rachas/ligas Duolingo.
- Construcción: código nuevo en Google Antigravity (agente IA) en ~30 h. Web móvil-first (Next.js + TS + Tailwind + framer-motion). Sin ilustraciones originales: emojis 3D Fluent (MIT), Lottie libres, SVG simple, color, tipografía, movimiento.
- **Libertad creativa total (pedido del líder 1/12 23:15):** la nueva web NO hereda el diseño, la estructura de fases ni la estética del prototipo anterior. Del proyecto anterior solo se conservan los datos (CSV), las reglas del reto y los aprendizajes (motor trazable, "por qué", guardarraíles, modo plantilla). Se premia la propuesta más disruptiva que siga siendo útil y construible. Los jueces pueden proponer candidatas nuevas (Gxx-N).
- Rúbrica: Prototipo funcionando 25 · Problema y reto 20 · Agentes de IA 20 · Viabilidad 20 · Presentación 15. Video ≤1 min.

## Candidatas

**G01 — 6 clases gamer** (nombre gamer, vibra real, no literal; "tu clase de hoy, puede cambiar"):
- 🧩 **Glitch** (lógica, sistemas, cómo funciona por dentro) → C01 Ing. Sistemas, C02 Ciencia de Datos, C03 Ing. Software, C04 Ciberseguridad, C27 Desarrollo de Software (téc), C28 Redes y Nube (téc), C29 Soporte TI (téc), C30 Diseño y Desarrollo Web (téc).
- 🔧 **Crafter** (manos a la obra, construir, lo tangible) → C05 Electrónica, C06 Industrial, C07 Civil, C08 Mecánica, C09 Ambiental, C10 Minas, C31 Electrónica y Automatización (téc), C32 Mecatrónica Automotriz (téc), C33 Electricidad Industrial (téc), C35 Gastronomía (téc).
- 🎬 **Main Character** (crear, contar historias, estética, impacto) → C22 Comunicación, C25 Arquitectura, C26 Diseño Gráfico, C30 Diseño Web (téc), C39 Marketing Digital y Publicidad (téc).
- 🏆 **Carry** (liderar, mover recursos, negociar, ver oportunidades) → C16 Administración, C19 Marketing, C20 Negocios Internacionales, C36 Administración de Empresas (téc), C38 Logística y Operaciones (téc), C40 Turismo y Hotelería (téc).
- 💚 **Support** (personas, bienestar, justicia) → C11 Medicina, C12 Enfermería, C13 Psicología, C14 Odontología, C15 Nutrición, C21 Derecho, C23 Educación, C24 Trabajo Social, C34 Enfermería Técnica (téc).
- 🔎 **Analista de Lore** (detalle, datos, investigar, orden) → C02 Ciencia de Datos, C17 Contabilidad, C18 Economía, C37 Contabilidad (téc), C09 Ambiental, C21 Derecho.
(Una carrera puede pertenecer a 2 clases; el resultado es un "build" mezclado, p. ej. 60 % Main Character + 40 % Glitch.)

**G02 — Fase "Descubre tu clase" (antes):** 4 microjuegos de 30-45 s cada uno, elegidos para cubrir las 6 clases (cada microjuego alimenta 1-2 clases). Tras cada uno: "¿Qué tal?" 😍 / 😐 / 🙅. Sin perder, sin cronómetro visible, sin "game over".

**G03 — Fase "Prueba tu camino" (después):** en cada uno de los 3 caminos recomendados, un minijuego de 60-90 s del área + 1 dato real del CSV por escena (una salida laboral). Al final 😍/😐/🙅 reordena los 3 caminos en vivo.

**G04 — Minijuego "Debug del robot" (Glitch):** ordenar 3-4 bloques de instrucción para que un robot llegue a la meta; si falla, el robot muestra en qué paso se equivocó (aprende haciendo).

**G05 — Minijuego "Enciende la ciudad" (Crafter / Electricidad / Electrónica):** conectar cables de colores a sus terminales (inspirado en la tarea de cables de Among Us pero con arte original) para que se encienda una casa; segundo nivel: un interruptor en serie. Muy simple.

**G06 — Minijuego "Alinea la señal" (Glitch/Crafter, telecom y redes):** girar una antena/plato satelital hasta que la barra de señal llegue al máximo y llegue el mensaje; segundo nivel: elegir el satélite correcto según la distancia.

**G07 — Minijuego "Portada en 30 s" (Main Character):** elegir paleta, tipografía y encuadre para la portada de un evento del colegio; un "público" de emojis reacciona.

**G08 — Minijuego "Tu juguería por 3 días" (Carry):** fijar precio y cuánta fruta comprar; ver ventas y ganancia con animación; ajustar al día siguiente.

**G09 — Minijuego "Turno de ayuda" (Support):** 3 personas llegan con un problema (dolor de muela, estrés por examen, pelea por un contrato); elegir quién atender primero y qué decir; feedback empático, no "correcto/incorrecto" punitivo.

**G10 — Minijuego "Detective de datos" (Analista de Lore):** encontrar el dato raro en una tabla/gráfico corto (p. ej. ventas de la cafetería) y explicar la pista.

**G11 — Algoritmo de afinidad:** afinidad_clase = 0.5·gusto declarado (😍=1, 😐=0.5, 🙅=0) + 0.3·señales de conducta (terminó, exploró, pidió repetir; nunca habilidad pura) + 0.2·autoreporte rápido ("esto me suena a mí"). Puntaje de carrera = 0.40·afinidad de sus clases + 0.20·coincidencia con intereses_afines + 0.20·notas en cursos_relacionados (AD=4…C=1) + 0.10·presupuesto vs pensión (informa, no excluye) + 0.10·preferencia (tipo/duración). Siempre ≥1 técnico en los 3. Cada punto queda trazado para el "por qué".

**G12 — Datos mínimos "Casting":** nombre/alias, grado, notas por curso (7 cursos CNEB, con caritas AD/A/B/C), presupuesto (rango con slider), preferencia y una preocupación — presentados como escenas cortas de "casting" de su película, no como formulario.

**G13 — Wrapped "Tu Rumbo" (cierre, 5-6 historias verticales):** 1) tu clase + rareza ("65 % Main Character + 35 % Glitch") con frase gancho; 2) tus 3 superpoderes (habilidades blandas que mostraste jugando); 3) radar de stats (Lógica, Creatividad, Empatía, Liderazgo, Manos a la obra, Curiosidad); 4) tus misiones: 3 caminos del CSV en dos rutas "universitaria" y "técnica" con duración y costo; 5) tu kriptonita (entornos que te aburrirían, de los juegos que menos te gustaron); 6) tu siguiente misión real (visitar un instituto, hablar con alguien de la carrera). Exportable como imagen 9:16.

**G14 — Cartas de los 3 caminos:** cartas que se voltean; frente = ícono, nombre, match visual, 3 chips (⏱ duración, 💰 pensión ref., 🎯 salida principal); reverso = POR QUÉ con 3 evidencias de sus propias jugadas/respuestas + 1 "lo que no encaja" + requisitos.

**G15 — "Tu yo 2032" (IA visible):** al abrir una carta llega un mensaje tipo chat de "ti en 2032" que la IA escribe en vivo en 1.ª persona usando SOLO datos del motor (duración, pensión, salidas, sus juegos y notas); sin sueldos ni universidades inventadas; rotulado "escenario ilustrativo".

**G16 — "Función privada" para la familia:** link/imagen por WhatsApp con vista adulta y sobria: 3 caminos, costo y duración, 3 preguntas para conversar; el chico elige qué compartir; sin nombre real ni respuestas sensibles.

**G17 — Guardarraíles visibles:** chat/IA detecta angustia → tarjeta cálida con Línea 113 op. 5; tarjeta "Tus datos" (qué guardamos: nada identificable, todo en el dispositivo, borrar con un toque).

**G18 — Modo jurado P10:** botón que juega el recorrido de P10 en <60 s con decisiones precargadas, para demo en vivo y video.

**G19 — Lenguaje y estética:** microcopy ≤12 palabras por bloque, 2.ª persona, peruano neutro juvenil; estética "videojuego indie/neón" oscura con acentos por clase; animaciones cortas (<400 ms) y respeto a "reducir movimiento".
