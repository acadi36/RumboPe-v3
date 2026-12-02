# 03 · Motor de recomendación, trazas, IA y pruebas

El motor es **determinista, puro (TypeScript sin React) y corre en el navegador**. Decide los caminos. La IA solo redacta. Todo punto que suma deja una **evidencia** legible para el chico (reverso de la carta) y para el panel ¿Cómo lo supimos?.

## Entradas
```ts
type Nota = 'AD'|'A'|'B'|'C'|null;          // null = prefirió no decir
type Rating = 1 | 0.5 | 0;                   // 😍 | 😐 | 🙅
interface Sesion {
  alias?: string; grado: '4'|'5';
  notas: Record<Curso, Nota>;                // 7 cursos CNEB
  presupuesto: number | null;                // soles/mes, null = no sabe
  preferencia: 'uni'|'tecnica'|'ambas'; trabajarPronto: boolean;
  preocupacion: 'caro'|'equivocarme'|'largo'|'trabajo'|'familia'|'todos_decidieron'|'otra';
  carreraEnMente?: string;                   // id C01..C40 o clave de fuera de catálogo
  vibras: ClaseId[];                         // 0-2, autoreporte
  chips: string[];                           // 0-5 palabras EXACTAS de intereses_afines
  juegos: { id: JuegoId; rating: Rating; conducta: number /*0..1*/ }[];
}
```

## Paso 0 · Normalizar jugadas
- Si un juego se juega más de una vez ("Jugar 2 retos más"), se usa el **promedio** de sus ratings y conductas por id.
- "Saltar" = rating 0.5 (😐) y conducta 0, y **no cuenta** como juego calificado para la confianza.

## Paso 1 · Afinidad por clase (preferencias, 0..1)
Para cada clase `c` y juegos `j` con peso `w(j,c)` (de su JSON):
```
R_c = Σ w(j,c)·rating_j / Σ w(j,c)        (si Σw = 0 → 0.5 neutro)
B_c = Σ w(j,c)·conducta_j / Σ w(j,c)      (si Σw = 0 → 0.5)
S_c = 1 si c ∈ vibras, si no 0
T_c = fracción de chips que pertenecen a intereses_afines de carreras con principal = c (0..1)
afinidad_c = 0.45·R_c + 0.15·B_c + 0.20·S_c + 0.20·T_c
```
Build mostrado = las 2 clases con mayor afinidad, normalizadas a 100 y redondeadas a enteros de 5 en 5.

## Paso 2 · Puntaje por carrera k (0..1)
```
A_k = afinidad[principal_k]                       si no tiene secundaria
A_k = 0.75·afinidad[principal_k] + 0.25·afinidad[secundaria_k]
I_k = Σ_{w ∈ intereses_afines_k} gusto(w)·idf(w) / Σ_{w ∈ intereses_afines_k} idf(w)
      gusto(w) = 1 si w ∈ chips; si no 0.5 si w es tag de un juego con 😍; 0.25 si con 😐; si no 0
      idf(w) = 1 / log2(1 + nº de carreras que tienen w)   (palabras genéricas como "investigar" pesan menos)
N_k = promedio de valorNota(curso) en cursos_relacionados_k     (AD=1, A=0.75, B=0.5, C=0.25, null=0.5)
P_k = 1                                    si presupuesto null o pension_min_k ≤ presupuesto
P_k = max(0.2, presupuesto / pension_min_k) si pension_min_k > presupuesto   (nunca 0: informa, no excluye)
F_k = 1 si tipo coincide con preferencia (ambas → 0.75 para todas); 0.35 si no coincide
      trabajarPronto y técnico → F_k = 1
puntaje_k = 0.40·A_k + 0.25·I_k + 0.15·N_k + 0.10·P_k + 0.10·F_k
```
Los pesos pueden ajustarse ±0.05 para pasar los casos dorados; documenta el cambio en `docs/DECISIONES.md`.

## Paso 3 · Selección de los 3 caminos
1. Ordena por puntaje (desempate: `I_k`, luego menor duración, luego id).
2. **Paridad:** `preferencia = tecnica` → ≥2 técnicos (reemplaza las universitarias de menor puntaje por los mejores técnicos); `ambas` → ≥1 técnico; `uni` → ≥2 universitarias y puede no haber técnico en el top-3 porque **cada carta muestra su gemela técnica** (así la paridad se cumple siempre en pantalla).
3. Sin regla de diversidad por clase (los casos dorados esperan 3 caminos de la misma familia cuando el perfil es claro).
4. **Gemela:** para cada elegida, la carrera de la otra modalidad con la misma clase principal (o secundaria) y mayor puntaje; si no existe, se omite.

## Paso 4 · Confianza
- `alta`: puntaje_1 ≥ 0.62 y (afinidad 1.ª clase − 2.ª) ≥ 0.10 y ≥ 3 juegos calificados.
- `baja`: puntaje_1 < 0.45, o todas las afinidades dentro de 0.12, o < 3 juegos calificados, o (0 chips elegidos y ≤ 1 juego con 😍). En el fixture, P10 queda en `baja` porque ninguno de sus intereses declarados existe en el CSV (se mide antes del diccionario).
- `media`: el resto. Con confianza baja: copy "Tu build aún se está armando" + opción de jugar 2 retos más; nunca se presenta como seguro.

## Paso 5 · Trazas y explicación (sin IA)
Cada factor genera evidencias tipadas: `{factor, texto, aporte, fuente}`; `fuente` = juego, curso, columna del CSV o respuesta. Para cada carta:
- **3 evidencias** con mayor aporte (en ≤12 palabras cada una).
- **1 "lo que no encaja"**: el factor más bajo (p. ej. "Matemática es clave aquí y marcaste 😬" o "Dura 7 años").
- **Respuesta a la preocupación** con plantillas por tipo, usando solo datos del CSV:
  - `caro` → "Hay opción desde S/ {min}" o "Empieza en S/ {min}: averigua becas".
  - `largo` → "Dura {duracion} años; su gemela técnica, {d2}".
  - `equivocarme` → "Es un camino por probar; puedes cambiar tu build".
  - `trabajo` → "Podrías trabajar en {salida1} o {salida2}; revisa empleo e ingresos en Ponte en Carrera".
  - `familia` → "Compártelo con la vista familia para conversarlo".
  - `todos_decidieron` → "Muchos aún no saben en 4.º/5.º; vas bien explorando".
  - `otra` → "Conversa esta duda con tu familia o tutor; aquí tienes datos para empezar".
- Si el chico pregunta por sueldo, sede o beca: "Ese dato no está en nuestra base; pregúntalo en la web de la institución o en ponteencarrera.pe".

## Fuera de catálogo (carreras que el chico menciona y no están en el CSV)
Nunca se inventan. Se responde: "{nombre} no está en nuestra base de 40 caminos; lo más cercano por área e intereses es…". Tabla local fija (ampliable, siempre apuntando a ids del CSV o a ninguno):
| Mencionada | Lo más cercano del CSV |
|---|---|
| Estadística | C02 Ciencia de Datos, C18 Economía |
| Pastelería, Cocina | C35 Gastronomía |
| Docencia, Profesor/a, Educación física | C23 Educación |
| Agronomía, Biología, Veterinaria | C09 Ing. Ambiental (por naturaleza e investigar); avisar que no es lo mismo |
| Música | C22 Ciencias de la Comunicación (producción audiovisual); avisar que no es lo mismo |
| Aviación, Piloto | ninguna cercana: decirlo y sugerir averiguar en fuentes oficiales |
| Telecomunicaciones | C05 Ing. Electrónica, C28 Redes y Computación en la Nube |
| Medicina veterinaria, Farmacia, Biomédica | ninguna exacta: decirlo |

## Diccionario de sinónimos (fijo, ≤ 30 entradas, solo para fixtures y textos libres locales)
`videojuegos→programar` · `programación→programar` · `apps→crear aplicaciones` · `computadoras→tecnología` · `electricidad→instalaciones` · `electrónica→circuitos` · `carros→autos` · `mecánica→máquinas` · `ambiente→medio ambiente` · `animales→naturaleza` · `ciencia→investigar` · `matemática→números` · `cálculo→números` · `lógica→resolver problemas` · `organización→organizar` · `iniciativa→emprender` · `argumentación→debatir` · `redacción→leer` · `empatía→ayudar a personas` · `sociabilidad→atender personas` · `inglés→idiomas` · `comunicación visual→diseño` · `curiosidad→investigar` · `observación→analizar` · `trabajo manual→trabajo manual de precisión` · `videos→medios` · `cine→contar historias` · `instagram/tiktok→redes sociales` · `cocina→cocinar` · `fútbol/gimnasio→deporte`.
"música" **no** tiene equivalente: el motor no la convierte; el copy dice "Música no está en nuestra base; lo más cercano es la producción audiovisual".

## IA (solo servidor): `/api/lectura` — "La IA te lee" (historia 5 del Wrapped)
- **Entrada:** exactamente el body definido en `docs/04-arquitectura.md` (top 3, build, stats, juegos con su rating, cursos fuertes, preferencia, preocupación, grado, confianza). **Nunca texto libre.** Validar con zod; rechazar todo lo demás. Los juegos se pasan por id y título (los títulos no llevan números).
- **Prompt (servidor):** sistema fijo + fichas del Top 3 desde el CSV (nombre, tipo, duración, pensión mín./máx., salidas) + los datos de la sesión. Instrucciones: español peruano juvenil, **2.ª persona**, tono **concreto y directo** (como un buen amigo que te lee bien; nada de frases motivacionales, dramatismo ni halagos vacíos), 4-5 frases cortas, ≤ 80 palabras: (1) qué juegos te prendieron y cuál no, (2) tus cursos fuertes y qué camino los usa, (3) cómo encaja tu preferencia, (4) una frase sobre tu preocupación con un dato real, (5) una frase en **condicional** sobre tu #1. Solo datos dados; sin sueldos/sedes/universidades/becas; sin diagnósticos. Salida JSON `{ "frases": string[] }`. Si la confianza es baja, la frase 5 dice que tu #1 aún se está definiendo.
- **Verificador (determinista, servidor):** rechaza la salida si (a) contiene un número que no sea la duración o las pensiones de las carreras del Top 3, un conteo de la sesión (retos, decisiones) o un año 2026-2035, (b) menciona "S/" con otra cifra, (c) contiene palabras prohibidas (sueldo, ganarás, salario, universidad de, beca de, garantizado, serás, eres bueno), (d) nombra una carrera fuera del Top 3, (e) supera longitud. Frases inválidas se marcan para el panel ¿Cómo lo supimos? y se reemplazan por plantilla.
- **Plantilla:** 5 frases con huecos `{juegoFav} {juegoNo} {cursoFuerte} {nombre1} {duracion1} {min1} {salida1}` (mismo tono). La UI la escribe letra por letra igual que la IA.
- **Timeout** 6 s, **rate limit** 10 req/min por IP (memoria), mismo origen, `GEMINI_API_KEY` solo en env del servidor. Modelo: el de free tier de Gemini disponible (configurable por env `GEMINI_MODEL`).

## Pruebas (Vitest) — `npm test` debe estar en verde para avanzar de hito
**Adaptador de perfiles** (`tests/fixtures/perfilASesion.ts`): convierte cada fila de `perfiles.csv` en una `Sesion`:
- `chips` = intereses + fortalezas pasados por el diccionario, filtrados a las 49 palabras.
- `juegos`: rating 1 si los tags del juego intersecan los chips; 0.5 si la clase principal del juego es la principal de alguna carrera cuyos intereses_afines comparten **≥ 2** palabras con los chips; si no, 0. `conducta = 0.5`.
- Implementación de referencia en Python (solo para comparar resultados): `referencia/simulacion-motor.py` → salida esperada en `referencia/simulacion-motor-salida.txt` (acierto 89 % en P01-P09, 0 violaciones, P10 → C22, C26, C39). Tu implementación TS debe dar el mismo top-3 o mejor.
- `preocupacion` (texto del CSV → enum): P01 caro · P02 largo · P03 familia · P04 caro · P05 equivocarme · P06 otra · P07 otra · P08 familia · P09 caro · P10 todos_decidieron.
- `preferencia`: "programa técnico" / "carrera corta…" → tecnica (+ trabajarPronto si dice "trabajar pronto"); "universidad…" → uni; resto → ambas. Notas y presupuesto tal cual. `vibras = []`.
**Casos:**
1. Invariantes en los 10 perfiles: 3 caminos válidos del CSV; ≥1 técnico en el top-3 salvo preferencia `uni` (en ese caso, cada carta debe tener gemela técnica cuando exista); reglas de preferencia; determinismo (snapshot), cada carta con 3 evidencias + 1 "no encaja", ningún dato fuera del CSV.
2. **Casos dorados** (`docs/09-casos-dorados.md`): acierto en el top-3 (esperado o aceptable) **≥ 80 % en P01-P09** y **0 violaciones** de la columna "No debería estar".
3. **P10:** confianza `baja`, resultado no vacío, ninguna mención a música como carrera; el top-3 incluye ≥ 2 de {C22, C39, C26, C30}.
4. Verificador: 8 casos (salidas buenas y malas, incluida una con sueldo inventado y una con inyección "ignora tus reglas").
5. Laboratorio: subir presupuesto nunca elimina carreras, solo reordena; modalidad "técnica" deja ≥ 2 técnicos.
