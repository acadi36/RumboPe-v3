export const switches = [
  {id:'S1',name:'General',x:86,y:112},
  {id:'S2',name:'Ruta directa',x:165,y:62},
  {id:'S3',name:'Ruta de reserva',x:165,y:156},
  {id:'S4',name:'Lámpara A',x:281,y:70},
  {id:'S5',name:'Ventilador B',x:281,y:164}
] as const

export const circuitJobs = [
  {title:'Ilumina el panel',goal:'Enciende solo A. Usa la ruta directa y deja la reserva abierta.',route:'direct',a:true,b:false,flow:'La corriente sale de la fuente, cruza S1 y S2 y llega a la lámpara por S4. Vuelve a la fuente por el cable de retorno.',why:'S5 abierto deja el ventilador fuera del circuito.',career:'Ingeniería Electrónica',application:'Diseñar circuitos que encienden una salida sin activar otras.'},
  {title:'La ruta directa está en revisión',goal:'Enciende solo B por la reserva. Mantén abierta la ruta directa.',route:'backup',a:false,b:true,flow:'Al cerrar S1 y S3, habilitas el camino de reserva. La corriente llega al ventilador por S5 y vuelve a la fuente.',why:'S4 abierto deja la lámpara apagada.',career:'Electrónica y Automatización Industrial',application:'Seguir un esquema para localizar un corte y probar otra ruta.'},
  {title:'Enciende el puesto completo',goal:'Enciende A y B usando una sola ruta de alimentación.',route:'either',a:true,b:true,flow:'Al cerrar S4 y S5, la corriente se reparte entre la lámpara y el ventilador. Ambas ramas regresan a la fuente.',why:'Están en paralelo. Abrir una rama deja la otra funcionando.',career:'Mecatrónica Automotriz',application:'Entender por qué un accesorio puede funcionar aunque otro esté desconectado.'}
] as const

export function readCircuit(state:readonly boolean[]){
  const [general,direct,backup,lamp,fan]=state
  const supply=general&&(direct||backup)
  const a=!!(supply&&lamp)
  const b=!!(supply&&fan)
  return {a,b,flow:a||b,direct:!!direct,backup:!!backup}
}

export function checkCircuit(round:number,state:readonly boolean[]){
  const job=circuitJobs[round]
  const {a,b,direct,backup}=readCircuit(state)
  if(!state[0])return 'Revisa S1. El interruptor general está abierto.'
  if(direct&&backup)return 'Cerraste las dos rutas. El encargo pide usar solo una.'
  if(!direct&&!backup)return 'Falta un camino entre el general y las cargas.'
  if((job.route==='direct'&&!direct)||(job.route==='backup'&&!backup))return 'Las cargas pueden encender, pero el encargo pide la otra ruta.'
  if(a!==job.a||b!==job.b)return a||b?'Revisa qué carga debe quedar apagada y cuál debe encender.':'La ruta está lista. Revisa los interruptores de las cargas.'
  return null
}
