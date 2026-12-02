# 05 · Sistema visual y de movimiento

> Referencia del equipo: el estilo de un **Spotify Wrapped** (inspiración de ritmo y lenguaje, **no copia**: sin logo, sin colores de marca exactos, sin sus tipografías propietarias). Libertad para mejorarlo si se mantiene la lógica de abajo.

## Principio
**Minimalista en contenido, máximo en movimiento.** Cada pantalla tiene **un dato grande + un remate corto**, pocos elementos y **siempre algo vivo**: una línea que se dibuja sola, un patrón que gira, formas que rebotan, tipografía que entra con fuerza.

## Paleta (una sola lógica para toda la web)
- **Base fija:** negro profundo y crema cálido (fondo y texto se alternan entre historias: negro sobre crema / crema sobre negro).
- **Acento de marca:** un naranja intenso para portada, botones principales y estados neutros.
- **Un acento por rol** (el agente de diseño fija los 6 valores, con contraste AA sobre negro y sobre crema, y que convivan entre sí): Innovador/a, Constructor/a, Artista, Estratega, Guía, Analista. Deben ser **del mismo "familia"** (misma saturación y luminosidad aproximada), no mezclar neón con pasteles.
- **Regla:** cada pantalla usa **base + 1 acento** (máx. 2 si muestra dos roles). Desde la historia 4 del Wrapped ("Tu rol"), el acento pasa a ser **el color del rol del chico** hasta el final, incluida la imagen para compartir. Dos chicos con roles distintos ven cierres de distinto color.
- Vista familia: la misma base crema/negro, sin patrones animados.
- Documenta la paleta final como tokens de Tailwind y en `docs/DECISIONES.md`.

## Tipografía
- Títulos y números: una grotesca **muy gruesa** y redondeada, libre en Google Fonts (p. ej. *Unbounded*, *Archivo Black* o *Space Grotesk Bold*). Números gigantes (60-120 px en móvil).
- Texto: *Inter* o similar. Remates en tamaño medio, nunca párrafos.
- La tipografía también se anima: entra deslizando, crece, se apila.

## Recursos gráficos
- **Patrones op-art** en SVG (círculos concéntricos, ajedrez distorsionado, rayas) que giran o se desplazan lento.
- **Línea dibujada a mano** (path SVG animado con `pathLength`) que rodea el dato principal.
- **Formas simples** (círculos, píldoras) que rebotan y cambian de color al ritmo.
- **Fluent Emoji 3D** (Microsoft, licencia MIT) para personajes y objetos dentro de los microjuegos y en las tarjetas de rol; descarga solo los usados a `public/emoji/` con su LICENSE. Anímalos (flotar, rebote) para que no se vean como stickers.
- Nada de logos, personajes ni arte de marcas o juegos existentes.

## Movimiento
- Transiciones entre historias 300-450 ms (deslizamiento + escala). Microinteracciones ≤ 200 ms.
- Elementos vivos en bucle suave dentro de cada historia (patrones, línea, formas).
- Momentos clímax (tu rol, cada carta del Top 3): temblor creciente en 3 toques, destello del acento, flip 3D de 600-800 ms.
- Escritura en vivo de la IA: letra por letra a ritmo de lectura (~35-45 caracteres/s) con cursor; botón para completar.
- `prefers-reduced-motion`: sin patrones girando ni temblor; solo fundidos y el texto completo.
- Vibración opcional en el flip y sonido apagado por defecto.

## Reglas de UI
- **Máx. 12 palabras por bloque visible.** Un mensaje por pantalla. Botones con verbo.
- Áreas táctiles ≥ 48 px, foco visible, etiquetas `aria`, alternativa táctil a todo arrastre.
- Números claros: "5 años", "S/ 0–2 200 al mes (ref.)". El encaje nunca con decimales.
- Diseñado para 390×844; funciona en 360 px; en desktop se centra como un teléfono.

## Piezas a diseñar primero
1. **La imagen para compartir** (9:16): es la que circula en estados; debe verse increíble.
2. **Historia "Tu Top 3"** con las 3 cartas y sus 3 toques.
3. **Historia "Tu rol"**.
4. **Escena de casting** y un microjuego (para fijar el lenguaje del Acto 1 y 2).
