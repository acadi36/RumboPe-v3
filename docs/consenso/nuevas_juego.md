# Candidatas nuevas — juez diseño de juegos móviles

**GJ1 — HUD de stats en vivo.** Barra superior persistente con las 6 stats del radar. Al terminar cada microjuego, partículas vuelan desde la acción hacia la stat ("+12 Lógica: arreglaste el robot al 2.º intento"). El jugador ve su build formarse mientras juega; el Wrapped solo revela lo que ya intuyó. Cada "+" es una evidencia trazable que luego aparece en el reverso de la carta (G14).

**GJ2 — "Reroll" del build.** En la pantalla de resultados, 3 toggles/slider: presupuesto, duración máxima, solo técnico/universitario. Las cartas se reordenan con animación de layout (framer-motion) y muestran qué cambió y por qué. Cero datos nuevos: usa el mismo motor. Sirve al chico para explorar y a la familia para conversar costo y tiempo; refuerza "orienta, no decide".

**GJ3 — Motor de microjuegos por plantilla.** Solo 3 mecánicas genéricas: ordenar bloques (drag), conectar pares (cables/líneas) y elegir con consecuencia (opciones + reacción). Cada microjuego es un JSON (skin, emojis, textos, señal de clase). Seis juegos salen de 3 componentes; el agente IA los genera rápido y la fase "Prueba tu camino" reutiliza los mismos con otro JSON.
