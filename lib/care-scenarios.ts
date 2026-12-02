const sources={
  samu:'https://www.gob.pe/1013-solicitar-atencion-medida-en-caso-de-emergencia.samu',
  aha:'https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support/',
  unicef:'https://www.unicef.org/adolescentmentalhealthhub/es/media/996/file/Fortalce%20tus%20capacidades%20cuida%20de%20tu%20salud%20mentaly%20apoya%20a%20tus%20amigos.pdf.pdf#page=115'
}

export const careCases=[
  {
    place:'RESTAURANTE · LIMA', title:'La cena se interrumpe',
    scene:'Estás cenando con Mario y sus amigos.',
    context:'Su hermano de 19 años se atraganta con un trozo de salchicha.',
    cue:'Sigue consciente, pero no puede hablar ni toser.',
    options:[
      {label:'Pedir que alguien llame al 106 mientras tú das primeros auxilios, incluida la maniobra de Heimlich si corresponde.',good:true,feedback:'Si estás capacitado, empieza con golpes en la espalda y aplica Heimlich si el bloqueo continúa.'},
      {label:'Darle un vaso de agua para que pase la comida.',good:false,feedback:'El agua no despeja la vía aérea. La emergencia necesita atención inmediata.'},
      {label:'Llamar al 106 y buscar a alguien capacitado que esté en el lugar.',good:true,feedback:'Das aviso de inmediato y buscas ayuda allí mismo mientras sigues las indicaciones.'}
    ],
    principle:'Pedir ayuda y actuar pueden ocurrir al mismo tiempo.',
    fact:'En adultos conscientes con obstrucción grave, se alternan 5 golpes en la espalda y 5 compresiones abdominales (Heimlich).',
    career:'Enfermería · Medicina Humana · Enfermería Técnica',
    work:'En primeros auxilios se practica reconocer señales y coordinar una respuesta.',
    links:[['MINSA · SAMU 106',sources.samu],['American Heart Association · Atragantamiento en adultos',sources.aha]]
  },
  {
    place:'PASILLO · ANTES DE EXPONER',title:'Lucía te pide un minuto',
    scene:'Lucía se queda afuera antes de la exposición.',
    context:'Te dice que lleva varios días sin dormir bien por la preocupación.',
    cue:'«Me da vergüenza contarlo. ¿Te puedes quedar conmigo?»',
    options:[
      {label:'Sentarme con ella y escuchar lo que quiera contarme.',good:true,feedback:'Le das espacio para hablar y le muestras que te importa.'},
      {label:'Decirle que exagera y que todos pasan por lo mismo.',good:false,feedback:'Minimizar lo que siente puede hacerle más difícil pedir apoyo.'},
      {label:'Ofrecer acompañarla a hablar con una persona adulta de confianza.',good:true,feedback:'La ayudas a encontrar apoyo y le das voz en el siguiente paso.'}
    ],
    principle:'Escuchar con calma y buscar apoyo son dos formas de acompañar.',
    fact:'La escucha activa incluye preguntas abiertas y atención sin juzgar.',
    career:'Psicología',
    work:'En una entrevista se practican preguntas abiertas para entender la situación.',
    links:[['UNICEF · Cómo apoyar a un amigo',sources.unicef]]
  }
] as const

export function reviewCare(round:number,selected:readonly number[]){
  const options=careCases[round].options
  return {helpful:selected.some(i=>options[i]?.good),retry:selected.some(i=>options[i]?.good===false)}
}
