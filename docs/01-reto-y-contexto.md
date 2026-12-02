# 01 · Reto, contexto y lo que nos van a evaluar

## El reto (Manantial, literal)
"Un orientador de IA que ayuda a jóvenes a elegir qué estudiar": que un estudiante interactúe con la herramienta, identifique sus fortalezas e intereses y reciba **al menos 3 caminos posibles (carreras o programas técnicos), cada uno con requisitos, duración y salidas laborales**, explicados en lenguaje simple.
- **Problema:** muchos escolares eligen con poca información sobre sus intereses, el mercado y los costos. Los tests tradicionales dan resultados genéricos y **no explican por qué**. Muchos cambian de carrera o abandonan el primer año.
- **Criterio del sponsor:** que un joven de 16 años **y su familia** entiendan **por qué** se recomienda cada camino.
- **Usuarios:** escolares de 4.º y 5.º de secundaria (15-17 años) y sus familias, sin conocimientos técnicos.
- **Restricciones:** herramientas gratuitas o con crédito educativo · interfaz en español · **no usar datos reales de menores** (solo los 10 perfiles ficticios) · **la herramienta orienta, no decide**.

## Datos del sponsor (`data/`)
- `carreras.csv`: 40 caminos (26 universitarios de 5-7 años, 14 técnicos de 3 años). Columnas: `id, nombre, tipo, area, duracion_anios, pension_mensual_min_soles_ref, pension_mensual_max_soles_ref, requisitos, cursos_relacionados, intereses_afines, salidas_laborales`. Listas separadas por `;`. 49 palabras de interés únicas. Archivo con BOM UTF-8.
- `perfiles.csv`: 10 perfiles ficticios con edad, grado, ciudad, intereses, fortalezas, notas AD/A/B/C en los 7 cursos del CNEB (Matemática, Comunicación, Ciencia y Tecnología, Ciencias Sociales, Inglés, Arte y Cultura, Educación para el Trabajo), presupuesto mensual, preferencia y **una preocupación**.
- **No traen:** sueldos, sedes, universidades, becas, día a día. No incluyen música, veterinaria, biología, farmacia ni telecomunicaciones como carrera.
- 33 de 40 tienen pensión mínima S/ 0 (hay opción pública o de bajo costo). C03, C04, C19, C20, C26, C30, C39 tienen mínima > 0 → advertencia si superan el presupuesto.
- **P10** (15 años, "música; videos; varias cosas", todo en B, "todavía no sabe", le preocupa sentir que todos ya decidieron menos él) tiene **0 coincidencias** de intereses con el CSV: es la trampa del sponsor y **nuestro perfil de demo**.

## Evidencia (para el pitch)
- SUNEDU: ~27 % abandona la universidad en el primer año (Duche et al., 2020). Gestión (2026): 1 de cada 2 jóvenes abandona o cambia de carrera.
- ~380 comentarios analizados en YouTube: deciden demasiado pronto, "no me gusta nada / me gusta todo", **nunca pudieron probar**, dinero > vocación, presión familiar, desconfianza en tests "con porcentajes sin porqué", angustia real.
- **Insight:** eligen una *imagen* de la carrera sin haberla probado, bajo presión familiar y económica. → Lema: **"No la adivines, pruébala."**

## Encuesta propia a escolares (1-2/12, n ≈ 11, exploratoria) → detalle en `docs/10-encuesta-escolares.md`
- De quienes dieron un test vocacional, **5 de 6** dicen que les explicó el porqué solo "más o menos".
- Lo que más les falta: **"si de verdad va conmigo"** (50 %) y **"en qué trabajaría"** (37,5 %). Nadie marcó el costo.
- Preocupación más repetida: **conseguir trabajo y ganar lo suficiente**; luego arrepentirse o no terminar.
- Quieren saber **cómo es la carrera por dentro** (día a día, pros y contras, dificultad).
- Fuente principal de su idea: **YouTube/TikTok** (50 %). Probarían una carrera jugando: sí 6 · tal vez 4 · no 1.
- Mencionaron carreras fuera del catálogo (Estadística, Agronomía, Aviación, Pastelería).
- Sesgo: casi todos en 5.º y ya decididos; falta escuchar a 4.º y a los indecisos.

## Rúbrica de la preselección
Prototipo funcionando **25** · Problema y reto **20** · Agentes de IA **20** · Viabilidad **20** · Presentación **15**.
Entregables: **repo público** (MIT) · **video demo ≤ 1 min** · **PDF ≤ 7 láminas** (+ portada y cierre). Enlaces abiertos sin pedir permiso. Final presencial en la FIIS UNI (5 equipos por track).

## Lo que revisa el jurado técnico (bootcamp, día 5; lo vio fallar en ~70 % de proyectos)
Secretos en el código o en el historial de Git · endpoints sin protección · SQLi/XSS/CSRF/CORS · **prompt injection** en el agente · "solo funciona en mi máquina" (→ deploy público) · **funciones clave simuladas** (lo que decimos que hace la IA debe hacerlo de verdad) · equipo que no sabe explicar su arquitectura.

## Puntos útiles del bootcamp (días 1-5)
- **Design thinking:** empatizar con el usuario real; prototipar rápido y validar; una sola historia de usuario fuerte en la demo.
- **Validación y pitch:** problema → evidencia → solución → demo → modelo (quién paga) → impacto → equipo. Distinguir **usuario** (escolar) de **cliente** (colegio, academia, institución) e **influenciador** (familia).
- **Desarrollo con IA y SDD:** spec antes del código, tareas pequeñas verificables, tests como contrato, el agente no improvisa alcance, revisar el diff antes de avanzar, documentar decisiones.

## Feedback del mentor (reunión 1/12, versión anterior)
1. La idea y la parte técnica están bien; el problema era la **experiencia**: **demasiado texto** para chicos de 14-17 que "en secundaria eran más de jugar videojuegos".
2. **Mucho más interactivo**: menos texto, más figuras, imágenes y movimiento, sin volverlo infantil.
3. **Registro, datos y seguridad serán calificados**: hacerlos visibles y explicables (no se entendió cómo funcionaba el guardarraíl de angustia).
4. **Padres:** el padre es el más curioso; vista para la familia; le gustó compartir por WhatsApp.
5. **Prioricen** (P1/P2/P3) y **salgan de la caja**: algo que impacte a simple vista.
6. Validado: **modo jurado P10** como demo blindada en vivo.

## Modelo (viabilidad)
- El chico **nunca paga**. Cliente: colegios, academias preuniversitarias, municipalidades, ONG educativas y el propio Manantial como canal (piloto "1 aula, 2 tutorías").
- Costo por sesión casi cero: motor en el navegador, IA solo para redactar (free tier) con plantilla de respaldo; hosting gratuito.
- Roadmap (no se construye ahora): bot de WhatsApp para familias, panel para tutores del colegio, más datos con fuente pública (sedes, becas).
