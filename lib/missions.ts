import type {GameId} from './engine'

export const fieldPoint:[number,number,number]=[-3.55,1.27,.60]
export type Station = {id:string; label:string; point:[number,number,number]}
export const missions: Record<GameId,{code:string;field:string;accent:string;space:string;brief:string;stations:Station[]}> = {
  J1:{code:'LAB',field:'Investigación y tecnología',accent:'#9ed9ff',space:'Banco de ensayos',brief:'Averigua qué lectura merece una segunda prueba.',stations:[{id:'data',label:'Registro de sensores',point:[-2.4,1.65,-2.9]},{id:'bench',label:'Banco de ensayo',point:[1.9,1.25,-1.8]}]},
  J2:{code:'ELEC',field:'Electricidad y automatización',accent:'#95eed7',space:'Cabina de operaciones',brief:'Simula un arranque que mantenga la carga en rango.',stations:[{id:'data',label:'Curva de demanda',point:[-2.25,2.07,-3.63]},{id:'action',label:'Mesa de simulación',point:[1.6,1.2,-1.9]}]},
  J3:{code:'VIS',field:'Diseño y comunicación',accent:'#f2b6ff',space:'Taller de diseño',brief:'Haz visible la fecha sin perder el impacto visual.',stations:[{id:'brief',label:'Encargo del cliente',point:[-2.38,1.95,-3.17]},{id:'proof',label:'Pantalla de prueba',point:[1.45,1.72,-2.56]}]},
  J4:{code:'OPS',field:'Logística y operaciones',accent:'#ffd29b',space:'Puesto de despacho',brief:'Prueba qué pedido entregar primero.',stations:[{id:'data',label:'Mesa de pedidos',point:[-2,1.13,-2.12]},{id:'plan',label:'Planificador de rutas',point:[1.48,2.07,-3.46]}]},
  J5:{code:'MED',field:'Educación, sociedad y derecho',accent:'#f7c4a7',space:'Sala de acuerdos',brief:'Escucha a las dos personas y plantea un acuerdo.',stations:[{id:'listen',label:'Versiones y acuerdo',point:[-1.78,1.2,-2.42]},{id:'talk',label:'Mesa de mediación',point:[1.38,1.17,-2.1]}]},
  J6:{code:'SAL',field:'Salud y cuidado',accent:'#a8f1e9',space:'Puesto de relevo',brief:'Revisa el registro y deja claro qué falta confirmar.',stations:[{id:'chart',label:'Ficha de atención',point:[-2.45,1.65,-3.16]},{id:'handover',label:'Relevo del equipo',point:[1.52,1.28,-2.25]}]}
}

export const controlPlans=[
  {name:'Arranque simultáneo',data:[22,36,67,91,97,80,72,55],summary:'Pico de 97 %. La demanda supera el límite simulado.',outcome:'El pico rebasa el límite. Prueba separar los arranques.'},
  {name:'Arranque escalonado',data:[22,37,51,60,68,74,73,64],summary:'Pico de 74 %. Se mantiene dentro del rango simulado.',outcome:'Separar los picos deja margen y ambas líneas operan.'},
  {name:'Aplazar una línea',data:[22,32,43,50,48,49,46,41],summary:'Pico de 50 %. Una línea queda pendiente.',outcome:'Ganas margen, pero una línea no arranca durante la prueba.'}
]
export const sensorRuns=[
  {label:'Sensor A',data:[28,34,39,46,48,54,59,63],color:'#99ddff'},
  {label:'Sensor B',data:[27,33,40,46,50,88,59,64],color:'#ffc298'}
]
export const controlOrder=[
  {name:'Primero, pedido Norte',arrival:[24,43],onTime:1,detail:'Norte a tiempo. Centro llega 3 minutos después de su límite.'},
  {name:'Primero, pedido Centro',arrival:[31,16],onTime:2,detail:'Centro a tiempo. Norte llega un minuto antes del límite.'}
]

export function suggestedMission(career:string,roles:readonly string[],chips:readonly string[],games:readonly {id:GameId;careers:string[];related:string[];weights:Partial<Record<string,number>>;tags:string[]}[]){
  const direct=games.find(g=>g.careers.includes(career))
  if(direct)return direct.id
  const score=(g:typeof games[number])=>roles.reduce((n,r)=>n+(g.weights[r]||0),0)+chips.filter(t=>g.tags.includes(t)).length*.5
  const ordered=[...games].sort((a,b)=>score(b)-score(a))
  return ordered[0]&&score(ordered[0])>0?ordered[0].id:undefined
}
