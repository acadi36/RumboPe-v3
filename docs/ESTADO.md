# Estado de RumboPe

| Hito | Estado | Evidencia |
|---|---|---|
| H0 · Motor | Implementado | 40 caminos, 10 perfiles, 24/27 aciertos en P01–P09. |
| H1 · Recorrido | Implementado y probado en navegador | Portada, 8 escenas del casting, 5 retos, 8 historias y fichas. |
| H2 · Demo y exploración | Implementado y probado en navegador | P10, tres toques, laboratorio, exportación PNG, enlaces de empleo y tarjeta de cuidado. |
| H3 · Lectura y familia | Plantilla y verificador probados | Endpoint con y sin dependencia del proveedor según configuración. La prueba en vivo con Gemini requiere credenciales. |
| H4 · Entrega al jurado | Pendiente de publicación oficial | Falta Vercel público y repo GitHub público, probar en equipos Android/iOS y medir Lighthouse. Guion de video y estructura de PDF en docs/08. |

## Motor: casos dorados

| Perfil | Top 3 | Acierto |
|---|---|---:|
| P01 | C27 · C01 · C28 | 3/3 |
| P02 | C12 · C34 · C15 | 3/3 |
| P03 | C26 · C39 · C19 | 3/3 |
| P04 | C40 · C20 · C36 | 3/3 |
| P05 | C36 · C16 · C38 | 3/3 |
| P06 | C32 · C33 · C29 | 3/3 |
| P07 | C09 · C10 · C08 | 2/3 |
| P08 | C21 · C23 · C13 | 2/3 |
| P09 | C37 · C17 · C36 | 2/3 |
| P10 | C26 · C39 · C22 | Confianza baja |

En P09 cambia el orden de C17 y C37 frente a Python por el desempate de duración. P10 usa entradas del guion de demo. Ninguno cambia el conjunto de caminos de la simulación.

## QA local

- Compilación de Next.js completada.
- Vitest: 13 pruebas aprobadas. Incluyen paridad, casos dorados y verificador.
- Playwright: 2 recorridos aprobados. Modo jurado en 390×844, con primera carta aún en definición en menos de 30 s, y recorrido manual en 360×844. Incluyen presupuesto, modalidad, razón de las recomendaciones, Gemini sin credenciales, PNG, alias omitido de la vista familia y borrado de la sesión.
- Portada inspeccionada en 1440 px y 390 px.

## Revisión del Acto 2: salas 3D

Seis simulaciones cubren los 40 IDs del catálogo con mapa primario y puentes. La sala de inicio se puede elegir o sugerir con señales del casting. Las fichas también enlazan la sala relacionada. La actividad marcada en el cierre alimenta la explicación.

16 pruebas de unidad e integración en verde. Los casos dorados conservan 24/27 y P10 conserva confianza baja. Playwright completó el recorrido de seis salas a 360×844 y el modo jurado a 390×844. Chromium renderizó las seis escenas con WebGL, incluidas la sala de control a 390 px y su curva interactiva. Falta validar las actividades con escolares y en teléfonos físicos.
La prueba adicional de Playwright confirma que seleccionar Odontología en el Casting abre Salud primero y que el hotspot sigue funcionando con WebGL deshabilitado.

## Revisión de juego en primera persona

Cuatro suites y 19 pruebas de unidad pasan. Pruebas de juego en navegador: cuatro recorridos de Playwright aprobados (P10, las seis misiones y el cierre desde 360 px, respaldo sin WebGL, y caminata con teclado y controles táctiles). Otras capturas verifican las seis escenas WebGL y la vista de 390 px sin desbordamiento. Se probaron las conexiones físicas a las 18 estaciones y los grafos de misiones. Pendiente: probar en dispositivos físicos y medir duración e interés con el público objetivo.

## Circuitos y dos escenas de salud

El tablero J2 reemplaza el puente. Cada encargo comprueba ruta y cargas y describe su relación con electrónica, automatización o mecatrónica. En J6, cada acción del restaurante o del pasillo tiene una devolución propia. Se citan MINSA, AHA y UNICEF. Las elecciones son educativas y no puntúan aptitud ni cambian el catálogo.
La vista estática ofrece una guía interactiva sin conexión a un servidor de IA. Si el navegador tiene un modelo de español listo, selecciona en vivo una explicación revisada. El modelo no recibe datos del jugador. Vitest comprueba los 32 estados del tablero y las combinaciones de respuesta.
