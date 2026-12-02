# 07 · Checklist de aceptación (marca todo antes de entregar)

## Reto del sponsor
- [ ] Siempre ≥ 3 caminos del CSV, cada uno con **requisitos, duración y salidas laborales** visibles (máx. 1 toque).
- [ ] Cada camino explica **por qué** con 3 evidencias del propio chico + 1 "lo que no encaja" + respuesta a su preocupación.
- [ ] Cada camino muestra su gemela uni/técnica al mismo tamaño; el top-3 tiene ≥1 técnico salvo que el chico elija solo universidad.
- [ ] Ningún sueldo, sede, universidad, beca o dato no presente en el CSV (buscar "S/", "sueldo", "universidad" en todo el texto generado).
- [ ] Carreras fuera del catálogo: mensaje honesto + lo más cercano (probar Estadística, Agronomía, Aviación).
- [ ] Enlace "Ver empleo e ingresos (fuente oficial)" funciona y abre Ponte en Carrera.
- [ ] Copy "orienta, no decide": sin "tu carrera ideal", sin "serás", con "tu build de hoy, puede cambiar".

## Juego y experiencia
- [ ] 5 microjuegos de ≤ 45 s, sin game over, con "Saltar" y alternativa táctil al arrastre.
- [ ] Wrapped de 8 historias con datos reales, base negro/crema + acento del rol desde "Tu rol".
- [ ] Top 3: cada carta se revela con 3 toques (tiembla, tiembla más, se voltea); P10 deja el #1 "definiéndose".
- [ ] "La IA te lee" se escribe letra por letra, concreta, sin frases motivacionales.
- [ ] "Compartir en mis estados" abre el menú del celular con la imagen 9:16 (o la descarga); sin nombre por defecto.
- [ ] Tus caminos muestra por qué, no encaja, requisitos, salidas y gemela; ¿Y si…? reordena en vivo.
- [ ] Máx. 12 palabras por bloque visible en toda la vista del chico.
- [ ] Recorrido completo < 7 min; modo jurado P10 < 60 s con confianza baja.

## IA y agentes
- [ ] `/api/lectura` nunca recibe texto libre (probar con un body manipulado → 400).
- [ ] El verificador tacha cifras/sueldos inventados y la UI cae a plantilla; panel ¿Cómo lo supimos? lo muestra.
- [ ] Con `GEMINI_API_KEY` vacía, todo funciona (plantilla).
- [ ] Rótulo "Escrito por IA con tus datos · verificado" en la lectura; frases sobre el futuro en condicional.

## Privacidad y cuidado
- [ ] Sin cuentas, sin nombre real, sin colegio. Alias opcional.
- [ ] "Borrar todo" limpia sessionStorage y vuelve a la portada; cerrar la pestaña también borra todo.
- [ ] Tarjeta 🔒 Tus datos explica qué se guarda, dónde y qué se envía a la IA.
- [ ] Guardarraíl: chips o texto de angustia muestran la tarjeta con Línea 113 op. 5; el texto no aparece en Network.
- [ ] La vista familia solo muestra lo que el chico eligió compartir.

## Técnica y entrega
- [ ] `npm test` (motor, dorados ≥ 80 %, verificador) y e2e en verde.
- [ ] Sin secretos en el repo ni en el historial; `.env.example` sin valores.
- [ ] Cabeceras de seguridad, rate limit, same-origin.
- [ ] Deploy público funcionando en celular real (Android e iOS si es posible).
- [ ] README: qué es, demo link, cómo correr, arquitectura, agentes, seguridad, licencias de assets, equipo.
- [ ] Lighthouse móvil: rendimiento ≥ 85, accesibilidad ≥ 95 (portada y cartas).
- [ ] Último commit **antes** del plazo.
