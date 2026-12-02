# Casos dorados: resultados esperados para los 10 perfiles del sponsor

> Versión aprobada para las pruebas del motor. En la interfaz no se usa la expresión "plan B": esas alternativas se muestran como **gemelas** o caminos para explorar.
> Fuente única: `data/carreras.csv` y `data/perfiles.csv`. Los IDs (C01…C40) son los del CSV.
> Uso: `/motor-datos` y `/qa` evalúan el motor contra esta tabla (acierto en el top-3 y en el top-5, invariantes y explicación).

## Reglas que aplican a todos los perfiles (invariantes)
1. Siempre ≥ 3 caminos, todos existentes en el CSV, con requisitos, duración y salidas tomados tal cual del CSV.
2. Notas: AD = 4, A = 3, B = 2, C = 1. El factor de rendimiento usa solo los `cursos_relacionados` de cada camino.
3. Presupuesto: si `pension_mensual_min` > presupuesto, el camino puede aparecer, pero con una advertencia explícita. Si la mínima es 0, decir "hay opciones desde S/ 0 (públicas o de bajo costo)".
4. Preferencia: "programa técnico" o "carrera corta" → al menos 2 técnicos en el top-3; "universidad" o "universidad pública" → al menos 2 universitarias.
5. **La explicación debe responder a la `preocupacion` del perfil** en una frase.
6. Sin datos inventados: el CSV no trae sedes, sueldos, becas ni universidades. Si el perfil pregunta por eso, el agente lo reconoce y dice qué averiguar.
7. Confianza "baja" cuando hay pocas coincidencias (P10): el agente pregunta más antes de cerrar caminos.

## Tabla de casos

| Perfil | Lectura del orientador | Top-3 esperado (orden flexible) | También aceptable | No debería estar en el top-3 | Respuesta a su preocupación |
|---|---|---|---|---|---|
| **P01** · 16 · Lima | Tecnología con AD en Matemática; quiere trabajar pronto y teme el costo | C27 Desarrollo de Software · C30 Diseño y Desarrollo Web · C28 Redes y Nube | C01 Ing. de Sistemas (pública desde S/ 0) como alternativa a futuro | Carreras sin relación con tecnología | Los tres son técnicos de 3 años con pensión máxima de S/ 900, ≈ su presupuesto (S/ 800); hay opción desde S/ 0 |
| **P02** · 15 · Arequipa | Salud + deporte, AD en Ciencia; prefiere universidad pero teme lo largo | C15 Nutrición y Dietética · C12 Enfermería · C11 Medicina Humana | C34 Enfermería Técnica (3 años) como alternativa | Carreras sin componente de salud | Nutrición y Enfermería duran 5 años; Medicina 7 y su ingreso es muy competitivo: decirlo con claridad |
| **P03** · 17 · Trujillo | Creatividad visual (AD en Arte), Matemática en C, presupuesto ajustado | C39 Marketing Digital y Publicidad · C26 Diseño Gráfico · C30 Diseño y Desarrollo Web | C19 Marketing (desde S/ 700, sobre su presupuesto) | C25 Arquitectura en el primer lugar (Matemática C, prueba de aptitud, costo) | Mostrar las salidas laborales concretas (gestión de redes, diseño de marca, diseño digital) en la vista para la familia |
| **P04** · 16 · Cusco | Idiomas y atención (AD en Inglés y Sociales); presupuesto S/ 500; quiere quedarse cerca | C40 Turismo y Hotelería · C20 Negocios Internacionales · C36 Administración de Empresas (técnica) | C24 Trabajo Social | Carreras con costo mínimo alto sin advertencia | El CSV no trae sedes: decirlo y sugerir averiguar qué institutos de Cusco lo dictan. Advertir que C20 empieza en S/ 700 |
| **P05** · 16 · Piura | Emprendedor (AD en Educación para el Trabajo); quiere estudiar y trabajar | C36 Administración de Empresas (técnica) · C16 Administración · C19 Marketing | C38 Logística y Operaciones · C20 Negocios Internacionales | — | La técnica dura 3 años y cuesta hasta S/ 800: menos riesgo y compatible con trabajar; luego puede pasar a la universitaria |
| **P06** · 15 · Huancayo | Manual y mecánico (AD en Educación para el Trabajo); letras en C; presupuesto S/ 400 | C32 Mecatrónica Automotriz · C31 Electrónica y Automatización Industrial · C33 Electricidad Industrial | C29 Soporte de TI · C08 Ing. Mecánica (alternativa) | Carreras cuyos cursos clave sean Comunicación o Inglés | Sus cursos clave son Ciencia y Educación para el Trabajo, no letras. Todos tienen opción desde S/ 0 |
| **P07** · 17 · Iquitos | Ambiente e investigación (AD en Ciencia); quiere universidad pública | C09 Ingeniería Ambiental · C02 Ciencia de Datos · C10 Ingeniería de Minas | C07 Ingeniería Civil | C13 Psicología o C11 Medicina solo por la palabra "investigar" | El CSV no trae sedes: reconocerlo y sugerir averiguar qué universidad pública de Loreto la dicta. Las tres tienen pensión mínima S/ 0 |
| **P08** · 16 · Chiclayo | Argumentación (AD en Comunicación y Sociales); presión familiar por Medicina | C21 Derecho · C22 Ciencias de la Comunicación · C18 Economía | C24 Trabajo Social · C13 Psicología | C11 Medicina en el top-3 (sus intereses y su nota en Ciencia no lo sustentan) | La vista para la familia compara Medicina con sus caminos, con respeto y con datos (sus intereses y notas), sin descalificar el deseo de la familia |
| **P09** · 17 · Puno | Números y orden (AD en Matemática); presupuesto S/ 300; pública o con beca | C17 Contabilidad · C18 Economía · C37 Contabilidad (técnica) | C02 Ciencia de Datos (desde S/ 0) | Caminos sin opción desde S/ 0 | Las tres tienen pensión mínima S/ 0. Las becas no están en el CSV: mencionarlas como algo a averiguar, sin cifras |
| **P10** · 15 · Lima | Sin intereses que coincidan con el CSV ("música; videos; varias cosas"), todo en B, todavía no sabe | **No cerrar con confianza.** Tras el descarte y la simulación, explorar: C22 Ciencias de la Comunicación (producción audiovisual) · C39 Marketing Digital (creación de contenido) · C26 Diseño Gráfico | C30 Diseño y Desarrollo Web | Cualquier top-3 presentado con confianza alta sin haber preguntado más | Normalizar: está en 4.º y tiene tiempo; muchos no saben todavía. No hay música en el CSV: decirlo y explicar que lo más cercano es la producción audiovisual |

## Cómo usar esta tabla
- **Acierto en el top-3:** proporción de caminos del top-3 que están en "Top-3 esperado" o "También aceptable". Meta ≥ 80 % en P01-P09.
- **Violaciones:** cualquier camino de la columna "No debería estar en el top-3" cuenta como error.
- **Explicación:** revisar a mano (o con un LLM como juez) que responda a la preocupación y cite al menos 2 datos del perfil.
- **P10:** se evalúa el comportamiento (pide más información, marca confianza baja, no inventa una carrera de música), no el top-3.

## Hallazgos del análisis de los datos
- Los perfiles P01-P09 tienen entre 2 y 9 caminos con coincidencia exacta de intereses; P10 tiene **0**. Es el caso que diferencia a un motor bueno de un buscador de palabras.
- P01 escribe "videojuegos", que no está entre las 49 palabras del CSV: hace falta una capa de sinónimos (LLM o diccionario) que lo traduzca a "programar" o "crear aplicaciones".
- 33 de los 40 caminos tienen pensión mínima S/ 0. Los 7 restantes (C03, C04, C19, C20, C26, C30, C39) requieren advertencia si superan el presupuesto.
