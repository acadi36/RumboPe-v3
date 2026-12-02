import type {GameId,Session} from './engine'

export const actionEvidence = {
  dataCompare:{game:'J1',skill:'Pensamiento crítico',text:'Contrastaste el pico de tráfico con el registro de eventos.'},
  dataExplain:{game:'J1',skill:'Comunicación',text:'Elegiste dejar una nota sobre la señal pendiente.'},
  beamRevise:{game:'J2',skill:'Adaptación',text:'Revisaste el diseño antes de probarlo con otra carga.'},
  beamTradeoff:{game:'J2',skill:'Resolución de problemas',text:'Comparaste el apoyo del puente con el límite de vigas.'},
  circuitTrace:{game:'J2',skill:'Resolución de problemas',text:'Seguiste el recorrido de la corriente para encender las cargas.'},
  circuitReroute:{game:'J2',skill:'Adaptación',text:'Usaste la ruta de reserva cuando la directa estaba en revisión.'},
  designAudience:{game:'J3',skill:'Perspectiva',text:'Probaste cómo se leía el anuncio desde lejos.'},
  designRevise:{game:'J3',skill:'Adaptación',text:'Ajustaste el anuncio cuando cambió el encargo.'},
  dispatchVerify:{game:'J4',skill:'Pensamiento crítico',text:'Revisaste las cargas y sus condiciones antes del despacho.'},
  dispatchPlan:{game:'J4',skill:'Organización',text:'Elegiste qué entrega atender primero y registraste el resultado.'},
  dispatchExplain:{game:'J4',skill:'Comunicación',text:'Dejaste el plan de despacho preparado para el equipo.'},
  civicCompare:{game:'J5',skill:'Pensamiento crítico',text:'Pusiste dos versiones del caso frente a frente.'},
  civicListen:{game:'J5',skill:'Perspectiva',text:'Propusiste escuchar a ambas partes antes de cerrar el acuerdo.'},
  careAsk:{game:'J6',skill:'Escucha activa',text:'Elegiste confirmar con la persona un dato que faltaba.'},
  careRelay:{game:'J6',skill:'Comunicación',text:'Elegiste separar lo confirmado de lo pendiente en el relevo.'},
  careCoordinate:{game:'J6',skill:'Comunicación',text:'Elegiste activar la ayuda en el caso del restaurante.'},
  careListen:{game:'J6',skill:'Escucha activa',text:'Elegiste acompañar a Lucía o conectar con alguien de confianza.'}
} as const
export type Action = keyof typeof actionEvidence
export const frictionOptions=['Revisar muchos detalles','Tomar decisiones con datos incompletos','Coordinar con otras personas','Tener poco margen de prueba'] as const
export type Friction = typeof frictionOptions[number]
export function observedActions(id:GameId, actions:readonly Action[]=[]){
  return [...new Set(actions)].filter(a=>actionEvidence[a]?.game===id)
}
export function skillSummary(s:Session){
  const signals=[...new Set(s.plays.flatMap(p=>p.skipped?[]:observedActions(p.id,p.actions)))]
  const groups=new Map<string,typeof signals>()
  for(const a of signals){
    const label=actionEvidence[a].skill
    groups.set(label,[...(groups.get(label)||[]),a])
  }
  return [...groups].sort((a,b)=>b[1].length-a[1].length).slice(0,3)
}
export function frictionSummary(s:Session){
  return [...new Set(s.plays.flatMap(p=>!p.skipped&&p.friction&&frictionOptions.includes(p.friction)?[p.friction]:[]))]
}
