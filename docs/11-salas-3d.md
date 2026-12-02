# Seis salas para 40 carreras

RumboPe aproxima tareas que comparten varias carreras. El diseño pasa de ordenar comandos y conectar colores a observar una pista, probar una decisión y ver una consecuencia. La geometría es 3D. Los puntos de interacción se pueden abrir en la sala o desde botones equivalentes. Si WebGL no está disponible, la actividad sigue con una vista fija.

| Sala | Carreras primarias | Decisión que se simula |
|---|---|---|
| Laboratorio de datos | C01–04, C09, C27–30 | Comparar fuentes, detectar una lectura que no coincide y elegir qué dato verificar. Variante con mediciones ambientales. |
| Sala de control | C05, C07, C08, C10, C25, C31–33 | Simular arranques y comparar pico y continuidad. Variante de distribución: comparar rutas y evitar que dos equipos interfieran en un almacén. |
| Estudio visual | C19, C22, C26, C39 | Reordenar título y fecha, cambiar paleta y comprobar la jerarquía a distancia. Puentes a Arquitectura y Desarrollo Web. |
| Centro de operaciones | C06, C16–18, C20, C35–38, C40 | Comparar dos rutas por costo y puntualidad. Variante de servicio para comparar espera y capacidad. |
| Mesa de mediación | C21, C23, C24 | Leer el acuerdo y las dos versiones. Probar qué propuesta daría acceso al taller. |
| Sala de coordinación clínica | C11–15, C34 | Leer una ficha ficticia, preguntar por un dato que falta y comunicarlo en el relevo. La actividad explora el manejo de información y la comunicación, sin diagnóstico ni tratamiento. |

Los IDs y puentes viven en `lib/games.json`. Una prueba exige 40 IDs únicos. Si el casting incluye una carrera del catálogo, su sala primaria va primero. De otro modo, los roles e intereses marcados orientan el orden. También se puede elegir una sala desde portada. Las seis permanecen accesibles.

## Debate y ciclo de validación

1. Tres agentes propusieron agrupaciones y tareas de manera independiente desde el mismo CSV. Sus enfoques fueron orientación, diseño de juego y evaluación para el jurado.
2. Se compararon los formatos con una escala de 1 a 5 y los mismos pesos: autenticidad (30 %), cobertura (20 %), claridad móvil (20 %), señal vocacional (20 %) y viabilidad (10 %).
3. Los agentes evaluaron los puntos débiles de las propuestas de los demás. El agente de juego comparó acertijos genéricos (50/100), exploración libre (64/100) y salas de cámara guiada (98/100). El agente de jurado, con anclas propias, puntuó exploración libre (72/100), una mecánica repetida (58/100) y estaciones con casos y variantes (92/100). Son estimaciones de diseño, no medidas de impacto ni votos de usuarios.
4. Se revisaron las objeciones del mapa. Ingeniería Industrial pasó a Operaciones. Ambiental entró al Laboratorio mediante una medición contextual. Arquitectura sigue vinculada a Ingeniería con la variante de planta y tiene un puente a Diseño. Gastronomía y Turismo disponen de una variante de servicio. Salud se separó de Logística mediante un relevo con una pregunta que cambia lo que se registra.
5. Se exige cobertura de cada ID, controles que funcionen por toque, consecuencia inmediata, actividad accesible sin WebGL y ausencia de calificación por resolver la tarea. El siguiente ensayo con adolescentes debería observar si actúan sin ayuda, qué actividad recuerdan y cuánto tardan. Esa validación aún falta.

## Señal vocacional

Tras cada reto, el escolar puede marcar qué parte repetiría y cuánto le interesó. Los errores, el orden elegido, el resultado de una decisión ni el tiempo se usan como medición de aptitud. La UI guarda una reacción y una actividad marcada. En la explicación, solo cita un interés específico cuando existe un vínculo entre la sala y esa carrera. El foco no se envía a la API. Saltar equivale a no tener una señal de esa sala.

Los casos, registros, curvas y costos de simulación son ficticios. Requisitos, duración, pensiones y salidas reales de las fichas vienen exclusivamente del CSV del sponsor.

## Revisión posterior: misiones en primera persona

La revisión siguiente conserva el mapa de carreras de este documento y sustituye la cámara guiada por un recorrido en primera persona. Cada misión tiene tres estaciones físicas, alterna seis tareas en una ruta, incluye decisiones que cambian el siguiente paso y termina en uno de dos desenlaces. El detalle de navegación y QA está en [12-misiones-pov.md](12-misiones-pov.md).
