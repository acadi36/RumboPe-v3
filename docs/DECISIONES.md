# Decisiones

Formato: fecha · decisión · por qué · costo.

- 2026-12-01 · Diseño base aprobado por consenso de 4 especialistas (ver `docs/consenso/`) · equilibrio diversión/utilidad/factibilidad · —
- 2026-12-01 · "Main Character" pasa a "Creator" y "Analista de Lore" a "Lore Hunter" · todos son protagonistas; nombres cortos · —
- 2026-12-01 · Se descartan: segunda ronda de juegos por carrera, juego de antena/satélite aparte (telecom no está en el CSV; queda como skin de J2), detective de datos aparte, consejo de 3 agentes · consenso · —
- 2026-12-02 · El líder confirma: se mantienen el Casting (tema película) al inicio y los Fluent Emoji 3D como estilo visual principal, animados · decisión del equipo · —
- 2026-12-02 · Encuesta a escolares (n≈11): se añaden carta "La que tenías en mente", regla de fuera de catálogo, preocupación "Conseguir trabajo" y enlace a Ponte en Carrera (Minedu) · empleo/sueldo es la preocupación nº 1 y el CSV no trae sueldos · +1,5 h
- 2026-12-02 · Cierre unificado como Wrapped "Tu Rumbo" (8 historias); la revelación del build pasa a la historia "Tu rol"; Tu yo 2032 pasa a "La IA te lee" (lectura concreta de todos los inputs, letra por letra); se descarta el cofre estilo Clash Royale por no encajar con la estética; Top 3 con revelación de 3 toques (temblor creciente) · coherencia y menos piezas sueltas · —
- 2026-12-02 · Roles: Innovador/a, Constructor/a, Artista, Estratega, Guía, Analista (ids internos sin cambio) · pedido del equipo · —
- 2026-12-02 · Paleta: base negro/crema + acento de marca + 1 acento por rol; el cierre se tiñe del rol · lógica de color única · —
- 2026-12-02 · Compartir en estados (Web Share API, imagen 9:16, alias opcional) como acción principal; vista familia secundaria · orgullo y difusión como un Wrapped · —
- 2026-12-02 · Sin persistencia entre visitas (sessionStorage), sin PWA · la web se usa 1-2 veces y protege a menores · —
- 2026-12-02 · Portada de brújula Fluent sobre un disco op-art; crema #f7eddb, tinta #191714 y naranja #fa703e. Los seis acentos figuran en `app/globals.css` · dirección visual del casting y el cierre · incluido.
- 2026-12-02 · Exportación PNG 9:16 mediante Canvas; comparte el archivo cuando el navegador lo permite, con descarga de respaldo · mantener exportación local · incluido.
- 2026-12-02 · P10 usa el guion fijo de `docs/02` (incluidas todas las notas en B). Su orden real es C26, C39, C22; la simulación Python usa otro adaptador. No se recalibraron pesos · respetar el guion de demo y el orden del motor · incluido.
- 2026-12-02 · Gemini selecciona frases de alternativas verificables por sesión; se muestra «Lectura con plantilla» cuando corresponde · evitar atribuir a la IA afirmaciones sin respaldo · incluido.
- 2026-12-02 · Sustituir cinco juegos por seis simulaciones 3D con estaciones guiadas y variantes; ver docs/11-salas-3d.md · el reto debe probar una actividad profesional apropiada para 15–17 años y cubrir el catálogo completo · cambio del Acto 02.
- 2026-12-02 · Three.js renderiza objetos y cámaras propias; los controles siguen en HTML y la escena tiene vista fija de respaldo · interacción táctil y teclado sin depender de WebGL · una escena común y seis montajes.
- 2026-12-02 · Convertir las seis salas de cámara guiada en misiones recorribles; cada una añade una estación de campo, seis tareas por ruta, decisiones con ramificaciones y bitácora · el usuario pidió una experiencia en primera persona de 4–5 minutos · rediseño del acto 2, duración por validar.
- 2026-12-02 · Añadir una capa opcional «¿Sabías que…?» con fuentes enlazadas tras revelar cada carta y en las fichas; Ingeniería Eléctrica y Matemática pura tienen notas fuera del catálogo · dar contexto profesional sin alargar el casting ni alterar el ranking · contenido estático, sin llamadas a IA.
- 2026-12-02 · Mantener solo Operaciones en 3D y acortar cinco áreas a retos 2D con señales observables, reflexión local y fichas de realidad · hacer que jugar produzca ejemplos entendibles para la recomendación · ver docs/13-retos-evidencia-y-videos.md.
- 2026-12-02 · Mostrar las seis áreas con el número de carreras en el Casting; la búsqueda cruza las 40 del CSV · evitar que las primeras seis fichas parezcan todo el catálogo · ajuste de navegación.
- 2026-12-02 · Revisar juegos 2D con el agente de videojuegos: piezas rotuladas y carga móvil, contraste medible, pico interactivo, tablero de pruebas y relevo. Tras probar, «Así se estudia» conecta el resultado con un concepto y su fuente. · convertir la interacción en una experiencia que se pueda explicar · simuladores educativos; cursos de Civil, Arquitectura y Electrónica enlazados como ejemplos.

### Tablero de circuitos y decisiones cotidianas de salud

- Qué. J2 usa cinco interruptores y tres encargos. J6 usa dos escenas con respuestas múltiples.
- Por qué. El tablero enseña el recorrido eléctrico y las escenas contrastan acciones concretas.
- Costo. La guía usa explicaciones verificadas; el modelo local puede elegir una si está disponible.

### Casting con rangos y ayuda en los retos

- Qué. Preferencia pública o privada, rangos de pensión y hasta tres carreras en mente. Flechas e indicaciones en Logística y pistas tocables en el taller.
- Por qué. Las pruebas del equipo mostraron dudas sobre el presupuesto y el primer paso de ambos retos.
- Costo. El máximo del rango sirve para avisos. El catálogo del track no distingue el tipo de institución.

### Menú de seis retos

- Qué. El Casting abre el menú de retos. Cada reto devuelve al menú al terminar o saltar.
- Por qué. El estudiante elige qué probar y controla cuándo ver sus resultados.
- Costo. El Wrapped se habilita con un reto completado. Saltar y repetir no inflan el contador.
