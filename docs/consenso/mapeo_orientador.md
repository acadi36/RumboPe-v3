# Mapeo corregido clase → carrera (juez orientador vocacional)

Equivalencia RIASEC de referencia: Glitch ≈ I/R tecnológico · Crafter ≈ R · Creador ≈ A · Carry ≈ E · Support ≈ S · Analista de Lore ≈ C (+I).

Cambios de nombre sugeridos: "Main Character" → **Creador/a** (todos son protagonistas; no reservar ese rótulo a lo artístico). "Support" puede quedar si el microcopy lo presenta como rol clave del equipo, sin connotación de secundario ni de género.

Cobertura: 40/40 carreras con clase principal; 21 con secundaria.

| Cxx | nombre | clase principal | clase secundaria | por qué |
|---|---|---|---|---|
| C01 | Ingeniería de Sistemas | Glitch | Analista de Lore | tecnología, resolver problemas, analizar sistemas |
| C02 | Ciencia de Datos | Analista de Lore | Glitch | datos e investigar primero, tecnología después |
| C03 | Ingeniería de Software | Glitch | — | programar, crear aplicaciones |
| C04 | Ciberseguridad | Glitch | Analista de Lore | seguridad digital, investigar, auditoría |
| C05 | Ingeniería Electrónica | Crafter | Glitch | circuitos, robótica, armar cosas |
| C06 | Ingeniería Industrial | Carry | Analista de Lore | organizar, mejorar procesos, negocios; no es manual |
| C07 | Ingeniería Civil | Crafter | — | construcción, trabajo de campo, obras |
| C08 | Ingeniería Mecánica | Crafter | — | máquinas, armar cosas |
| C09 | Ingeniería Ambiental | Crafter | Analista de Lore | campo y naturaleza; investigar, fiscalizar |
| C10 | Ingeniería de Minas | Crafter | — | campo, naturaleza, máquinas |
| C11 | Medicina Humana | Support | Analista de Lore | ayudar a personas; investigar |
| C12 | Enfermería | Support | — | salud, ayudar a personas |
| C13 | Psicología | Support | Analista de Lore | escuchar, ayudar; investigar |
| C14 | Odontología | Support | Crafter | salud; trabajo manual de precisión |
| C15 | Nutrición y Dietética | Support | — | salud, deporte, alimentación |
| C16 | Administración | Carry | — | liderar, negocios, organizar |
| C17 | Contabilidad | Analista de Lore | — | orden, números |
| C18 | Economía | Analista de Lore | Carry | analizar datos; banca, sociedad |
| C19 | Marketing | Carry | Creador/a | negocios; creatividad y redes sociales |
| C20 | Negocios Internacionales | Carry | — | negocios, idiomas, comercio exterior |
| C21 | Derecho | Support | Carry | justicia; debatir y argumentar |
| C22 | Ciencias de la Comunicación | Creador/a | — | contar historias, medios, creatividad |
| C23 | Educación | Support | — | enseñar, ayudar a personas |
| C24 | Trabajo Social | Support | — | ayudar a personas, comunidad |
| C25 | Arquitectura | Creador/a | Crafter | dibujar, diseño; construcción |
| C26 | Diseño Gráfico | Creador/a | — | dibujar, creatividad, diseño |
| C27 | Desarrollo de Software (téc) | Glitch | — | programar, crear aplicaciones |
| C28 | Redes y Computación en la Nube (téc) | Glitch | Crafter | redes, tecnología; armar cosas |
| C29 | Soporte de TI (téc) | Crafter | Support | reparar equipos; ayudar a personas |
| C30 | Diseño y Desarrollo Web (téc) | Creador/a | Glitch | diseño y programar a la vez |
| C31 | Electrónica y Automatización Industrial (téc) | Crafter | Glitch | robótica, máquinas, armar cosas |
| C32 | Mecatrónica Automotriz (téc) | Crafter | — | autos, reparar equipos, máquinas |
| C33 | Electricidad Industrial (téc) | Crafter | — | instalaciones, trabajo manual de precisión |
| C34 | Enfermería Técnica (téc) | Support | — | salud, ayudar a personas |
| C35 | Gastronomía (téc) | Creador/a | Crafter | cocinar con creatividad; emprender; manual |
| C36 | Administración de Empresas (téc) | Carry | — | organizar, negocios, emprender |
| C37 | Contabilidad (téc) | Analista de Lore | — | orden, números |
| C38 | Logística y Operaciones (téc) | Carry | Analista de Lore | organizar, resolver problemas, compras |
| C39 | Marketing Digital y Publicidad (téc) | Creador/a | Carry | redes, creatividad; campañas |
| C40 | Turismo y Hotelería (téc) | Carry | Support | viajar, idiomas; atender personas |

Notas del G01 original corregidas:
- C35 Gastronomía estaba solo en Crafter; sus intereses son cocinar, creatividad, emprender → Creador/a + Crafter (G08 también la alimenta vía "emprender" en intereses_afines).
- C06 Industrial estaba en Crafter; el CSV dice organizar, procesos, negocios → Carry.
- C19 Marketing sin vínculo creativo → añadir Creador/a.
- C02 y C21 estaban en dos clases sin jerarquía; se fija principal.
- Analista de Lore quedaba con 2 exclusivas (contabilidades): ahora recibe secundarias de Sistemas, Ciberseguridad, Ambiental, Medicina, Psicología, Industrial, Logística.
- Balance por principal: Glitch 5, Crafter 9, Creador/a 6, Carry 7, Support 9, Lore 4 (=40) (Lore se compensa con secundarias). Cada clase tiene ≥1 técnica.
- G06 (telecom) no tiene carrera propia en el CSV; si se usa, alimenta C05/C28 y debe decirlo.

## Candidatas nuevas

**GO1 — Gemelas uni/técnica.** Cada camino recomendado se muestra con su gemela de la misma clase en la otra modalidad (p. ej. C03 Ing. Software ↔ C27 Desarrollo de Software), lado a lado: duración, pensión ref., requisitos y salidas del CSV. Mismo tamaño, color y orden alternado; nunca "plan B". Hace visible la paridad técnica sin inventar datos.

**GO2 — Laboratorio "¿y si…?".** En el cierre, 3 sliders (cuánto te gustó cada tipo de reto, presupuesto, preferencia uni/técnica) recalculan en vivo los caminos con G11 y muestran qué cambió y por qué. Enseña que el resultado es un punto de partida, no un destino, y deja explorar sin rehacer el juego.

## 5 reglas éticas imprescindibles

1. **Preferencias, no aptitudes.** Los microjuegos miden lo que el chico dice que disfrutó; nunca mostrar radar de "habilidades", puntajes de talento ni "kriptonita" como hechos. Usar "te llamó más/menos", no "eres bueno/malo".
2. **Nada determinista ni identitario.** "Tu build de hoy, puede cambiar"; sin porcentajes con decimales, sin "carrera ideal", sin futuro en indicativo ("serás"). Todo escenario de IA en condicional y rotulado como ilustrativo.
3. **Paridad técnica y sin sesgo de género/costo.** Siempre ≥1 técnica en los 3 caminos con igual jerarquía visual; el presupuesto informa y nunca excluye; textos y emojis neutros en género para cuidado, tecnología y oficios.
4. **Solo datos del CSV y verdad sobre sus límites.** No inventar sueldos, sedes, becas ni empleabilidad; decir explícitamente "este dato no lo tenemos, pregúntalo en…". Cada recomendación con su "por qué" trazable y un "lo que no encaja".
5. **Privacidad y cuidado del menor.** Alias, sin datos identificables, todo local y borrable con un toque; el chico decide qué comparte con su familia; ante angustia, derivar a Línea 113 op. 5 y a un adulto de confianza; la herramienta orienta, no reemplaza al tutor ni al psicólogo del colegio.
