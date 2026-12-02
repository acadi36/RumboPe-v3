# Misiones en primera persona

La revisión cambia el objetivo del acto 2: explorar una actividad profesional de principio a fin. Puedes caminar, mirar, recoger objetos y consultar lo encontrado en una bitácora. Al acercarte a la estación activa puedes interactuar con su instrumento o personaje simulado. Algunas tareas necesitan encontrar dos objetos antes de ejecutar una acción. Las decisiones se pueden reconsiderar antes de avanzar.

| Misión | Qué haces |
|---|---|
| Laboratorio de datos | Comparas dos registros, inspeccionas las sondas junto al canal, repites o contrastas el ensayo y entregas un mapa con su incertidumbre. |
| Sala de control | Recibes la orden de un turno, inspeccionas las balizas, programas y pruebas el arranque, y entregas un plan escalonado o parcial. |
| Estudio visual | Recibes un encargo, pruebas el acceso desde la calle, preparas señalética, vuelves a comprobarla y montas la propuesta elegida. |
| Centro de operaciones | Revisas el manifiesto, buscas las cargas en el muelle, organizas los recursos y compruebas cómo resultó el despacho. |
| Mesa de mediación | Escuchas las versiones, compruebas la regla y el acceso, pruebas una propuesta y dejas preparado el acuerdo. |
| Sala de coordinación clínica | Revisas una ficha ficticia y consultas qué dato se puede confirmar para comunicarle al equipo qué queda pendiente. Sin diagnóstico ni tratamiento. |

Cada ruta requiere seis tareas en tres estaciones. Dos decisiones de rama dan cuatro recorridos posibles, con dos desenlaces en cada misión. No hay cronómetro ni puntaje por velocidad o aciertos. Se puede saltar una misión, activar acceso sin caminar y, desde la segunda, cerrar el recorrido para ver caminos de estudio. El objetivo de duración es 4–5 minutos por misión. Falta medirlo con jóvenes de 15–17 años.

## Controles

- Computadora: W/A/S/D para caminar, arrastrar para mirar, flechas izquierda y derecha para girar, F para interactuar.
- Celular: mantener las flechas en pantalla para caminar y arrastrar la vista para mirar.
- Accesibilidad: acceso sin caminar y fondo estático si WebGL no está disponible. Los objetos tienen controles con etiquetas, y el cambio de altura al caminar respeta la preferencia de movimiento reducido.

## Diseño y técnica

Se contó con un agente de diseño de juego, encargado de las rutas narrativas, y uno de dirección de arte, encargado de los seis espacios, materiales, señalética, utilería e iluminación. La cámara y las colisiones se comparten entre escenarios. La decisión sobre qué camino de estudio sugerir sigue usando la reacción y el interés declarado, con el catálogo cerrado.

Escenarios y código de interacción son originales del proyecto. La referencia de escape room se usó para entender el ritmo de exploración y pistas, sin reproducir sus niveles ni su arte.
