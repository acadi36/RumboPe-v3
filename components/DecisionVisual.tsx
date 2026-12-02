import {FileText,Timer} from 'lucide-react'

const visits=[90,100,105,100,300,200,119,105]
const events=['Campaña publicada','Pico de tráfico','Alerta pendiente']
const evidence=['A reservó primero.','B solo puede en la tarde.','Un turno por equipo.']
const times=['09:40','09:45','09:50','09:55','10:00','10:05','10:10','10:15']

export function Traffic({round,selected,pickPeak}:{round:number;selected:number[];pickPeak:()=>void}){
  const peaked=round>0||selected.includes(0)
  return <div className="micro-visual traffic-desk">
    <div className="micro-visual-label"><Timer size={14}/> Visitas cada 5 min</div>
    <div className="traffic-bars">
      {visits.map((value,i)=>i===4&&round===0?<button type="button" key={i} title="300 visitas a las 10:00" aria-label="Inspeccionar pico: 300 visitas a las 10:00" aria-pressed={peaked} onClick={pickPeak} className={peaked?'selected':''}><strong>{value}</strong><i style={{'--level':value/3+'%','--delay':i*35+'ms'} as React.CSSProperties}/><span>{times[i]}</span></button>:
      <div key={i} className={i===4&&peaked?'selected':''}><strong>{value}</strong><i style={{'--level':value/3+'%','--delay':i*35+'ms'} as React.CSSProperties}/><span>{times[i]}</span></div>)}
    </div>
    {(round>0||peaked)&&<div className="traffic-marker" key={round+'-'+selected.join('-')}>{events.map((event,i)=><span key={event} className={round>0&&selected[0]===0&&i<2?'related':''}>{event}</span>)}</div>}
  </div>
}

export function CaseBoard({round,selected}:{round:number;selected:number[]}){
  const pick=selected[0]
  if(round===2)return <div className="micro-visual case-board">
    <div className="micro-visual-label"><FileText size={14}/> Dos registros de la misma reserva</div>
    <div className="evidence-tiles proposal-tiles">
      <div className={pick!==undefined?'revealed':''}><b>Ficha de reserva</b><span>15:00</span></div>
      <div className={pick!==undefined?'revealed':''}><b>Mensaje de confirmación</b><span>16:00</span></div>
    </div>
    <div className="traffic-marker"><span>{pick===undefined?'Falta comparar':pick===0?'Hora contradictoria':'Confirmación solicitada'}</span></div>
  </div>
  const proposal=pick===0?['Turno por confirmar','Turno por confirmar']:pick===1?['Reserva vigente','Queda pendiente']:['Reserva vigente','Nueva fecha por confirmar']
  return <div className="micro-visual case-board">
    <div className="micro-visual-label"><FileText size={14}/> {round===0?'Mesa de pruebas':'Acceso al taller'}</div>
    {round===0?<div className="evidence-tiles">{evidence.map((text,i)=><div key={text} className={selected.includes(i)?'revealed':''}><b>{['Versión A','Versión B','Regla'][i]}</b><span>{selected.includes(i)?text:'Por leer'}</span></div>)}</div>:
    <div className="evidence-tiles proposal-tiles">{['Equipo A','Equipo B'].map((title,i)=><div key={title} className={pick!==undefined?'revealed':''}><b>{title}</b><span>{pick!==undefined?proposal[i]:'Propuesta pendiente'}</span></div>)}</div>}
  </div>
}
