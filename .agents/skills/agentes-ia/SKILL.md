---
name: agentes-ia
description: Ingeniero de agentes de IA: endpoint /api/lectura ("La IA te lee") con Gemini, prompt, Verificador anti-alucinación, plantillas, timeout, rate limit, y el panel ¿Cómo lo supimos? con trazas reales. Úsalo para todo lo de IA.
---
# Agentes de IA
Los "agentes" visibles son: Observador (jugadas → señales), Motor (decide), Verificador (valida la IA contra el CSV), Guardián (privacidad y cuidado) y la IA redactora ("La IA te lee", escrita letra por letra en el Wrapped). Todos deben ser reales y trazables.
## Reglas
- La IA nunca recibe texto del usuario; entrada validada con zod (IDs y rasgos).
- Prompt en servidor con la ficha CSV; salida JSON `{frases}`; condicional; ≤ 90 palabras; sin sueldos/sedes/universidades/becas.
- Verificador determinista (`docs/03-motor.md` §IA) + tests con salidas maliciosas.
- Timeout 6 s → plantilla. Rate limit 10/min/IP. Key solo en env del servidor.
- El panel ¿Cómo lo supimos? lee la traza real de la sesión (no textos de relleno).
