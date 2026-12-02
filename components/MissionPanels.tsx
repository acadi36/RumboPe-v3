'use client'
import {useState} from 'react'
import {ArrowRight,Check,Clock3,TriangleAlert} from 'lucide-react'
import type {GameId} from '@/lib/engine'
import {controlOrder,controlPlans,sensorRuns} from '@/lib/missions'

export type Report={title:string;detail:string}
type Props={id:GameId;station:string;finish:(report:Report)=>void;decide:()=>void;openOther:()=>void;support:boolean}

function Chart({series,limit,label}:{series:{label:string;color:string;data:number[]}[];limit?:number;label:string}){
  const y=(n:number)=>145-n*1.05
  const x=(i:number)=>35+i*35
  return <figure className="sim-chart">
    <svg viewBox="0 0 300 177" role="img" aria-label={label}>
      {[0,20,40,60,80,100].map(v=><g key={v}><path d={`M32 ${y(v)}H282`} stroke="#375158"/><text x="6" y={y(v)+4}>{v}</text></g>)}
      {Array.from({length:8},(_,i)=><g key={i}><path d={`M${x(i)} 38V145`} stroke="#2d444a"/><text x={x(i)-3} y="160">{i+1}</text></g>)}
      {limit!==undefined&&<><path d={`M32 ${y(limit)}H281`} stroke="#ffd1a1" strokeDasharray="5 4"/><text x="196" y={y(limit)-5} fill="#ffd1a1">Límite {limit}%</text></>}
      {series.map(line=><g key={line.label}><polyline fill="none" stroke={line.color} strokeWidth="2.6" strokeLinejoin="round" points={line.data.map((v,i)=>`${x(i)},${y(v)}`).join(' ')}/>{line.data.map((v,i)=><circle key={i} cx={x(i)} cy={y(v)} r="2.8" fill={line.color}/>)}</g>)}
      <text x="110" y="174">Lectura del ensayo</text>
    </svg>
    <figcaption>{series.map(line=><span key={line.label}><i style={{background:line.color}}/>{line.label}</span>)}</figcaption>
  </figure>
}
function Choice({items,value,select}:{items:string[];value:number;select:(i:number)=>void}){
  return <div className="sim-choices">{items.map((item,i)=><button key={item} type="button" aria-pressed={i===value} onClick={()=>select(i)}>{item}{i===value&&<Check size={15}/>}</button>)}</div>
}
function Main({children,onClick,disabled=false}:{children:string;onClick:()=>void;disabled?:boolean}){
  return <button className="sim-primary" onClick={onClick} disabled={disabled}>{children}<ArrowRight size={17}/></button>
}
function Signal({children}:{children:React.ReactNode}){
  return <div className="sim-signal" role="status">{children}</div>
}
function SitePlan({station,finish,decide,openOther}:Props){
  const [route,setRoute]=useState(-1)
  const routes=['Paso recto','Ruta por el lateral']
  return <>{station==='data'?<><p>Dos equipos necesitan cruzar un almacén durante el montaje ficticio.</p><p>En el plano, un equipo descarga cajas junto al paso recto.</p><Main onClick={openOther}>Comparar recorridos</Main></>:<>
    <p>Compara un recorrido corto con otro que evita la descarga.</p>
    <svg className="site-plan" role="img" aria-label={route===0?'Ruta recta cerca de la zona de descarga':route===1?'Ruta lateral que rodea la zona de descarga':'Plano de dos rutas en el almacén'} viewBox="0 0 330 120">
      <rect x="11" y="10" width="307" height="100" fill="#14262a" stroke="#668780"/>
      <rect x="130" y="38" width="77" height="40" fill="#4c3b2e" stroke="#f0b57d" strokeDasharray="5 4"/>
      <text x="137" y="63" fill="#ffe1b9" fontSize="13">Descarga</text>
      <path d="M43 53H287" fill="none" stroke={route===0?'#98f2d4':'#678783'} strokeWidth={route===0?5:2} strokeDasharray="6 5"/>
      <path d="M43 53V87H287V53" fill="none" stroke={route===1?'#98f2d4':'#678783'} strokeWidth={route===1?5:2}/>
      <circle cx="43" cy="53" r="6" fill="#e1f8ee"/><circle cx="287" cy="53" r="6" fill="#e1f8ee"/>
    </svg>
    <Choice items={routes} value={route} select={i=>{setRoute(i);decide()}}/>
    {route>=0&&<Signal>{route===0?'El paso es más corto, pero coincide con la descarga.':'La ruta añade distancia y deja libre la descarga.'}</Signal>}
    <Main disabled={route<0} onClick={()=>finish({title:routes[route],detail:route===0?'Revisaste dónde coinciden dos actividades.':'Comparaste un desvío para separar actividades.'})}>Guardar recorrido</Main>
  </>}</>
}
function Electric({station,finish,decide,openOther}:Props){
  const [plan,setPlan]=useState(0)
  const [run,setRun]=useState(false)
  const chosen=controlPlans[plan]
  return <><p>Objetivo del turno: iniciar dos líneas sin pasar del 80 %.</p>
    {station==='data'?<><Chart label="Arranque simultáneo: alcanza un pico de 97 por ciento." series={[{label:'Carga actual (%)',color:'#92e6ce',data:controlPlans[0].data}]} limit={80}/><p>La curva muestra cuánta capacidad se usa en cada lectura.</p><Main onClick={openOther}>Abrir simulador</Main></>:<>
      <Choice items={controlPlans.map(i=>i.name)} value={plan} select={i=>{setPlan(i);setRun(false);decide()}}/>
      <Chart label={chosen.summary} series={[{label:'Carga simulada (%)',color:'#92e6ce',data:chosen.data}]} limit={80}/>
      <p className="sim-summary">{chosen.summary}</p>
      {run&&<Signal>{chosen.outcome}</Signal>}
      <div className="sim-actions"><Main onClick={()=>{setRun(true);decide()}}>Simular arranque</Main>{run&&<button className="sim-quiet" onClick={()=>finish({title:chosen.name,detail:chosen.outcome})}>Cerrar misión</button>}</div>
    </>}
  </>
}
function Lab({station,finish,decide,openOther,support}:Props){
  const [choice,setChoice]=useState(-1)
  const [outcome,setOutcome]=useState(false)
  const result=choice===1?'Al repetir B, el pico desaparece. Conviene registrar la discrepancia.':choice===0?'A sigue estable. El salto de B aún necesita verificación.':'La comparación muestra el salto. Aún falta repetir la medición.'
  return <><p>{support?'Dos sensores miden la turbidez del agua en el mismo punto.':'Dos sensores registran el mismo ensayo. Valida el dato antes de usarlo.'}</p>
    <Chart label="Los sensores coinciden salvo en la sexta lectura: A marca 54, B marca 88." series={sensorRuns}/>
    {station==='data'?<><p>En la lectura 6, A marca 54 y B marca 88.</p><Main onClick={openOther}>Ir al banco</Main></>:<>
    <Choice items={['Repetir con sensor A','Repetir con sensor B','Revisar ambos registros']} value={choice} select={i=>{setChoice(i);setOutcome(false);decide()}}/>
    {outcome&&<Signal>{result}</Signal>}
    <div className="sim-actions"><Main disabled={choice<0} onClick={()=>{setOutcome(true);decide()}}>Comprobar</Main>{outcome&&<button className="sim-quiet" onClick={()=>finish({title:'Ensayo revisado',detail:result})}>Cerrar misión</button>}</div></>}
  </>
}
const visualLayouts=['El título primero','La fecha primero','Orden equilibrado']
const visualColors=[{name:'Malva',bg:'#ddafe7',fg:'#281c33'},{name:'Lima',bg:'#def2a3',fg:'#1b281e'},{name:'Arena',bg:'#f1c38c',fg:'#2b1815'}]
function Design({station,finish,decide,openOther,support}:Props){
  const [layout,setLayout]=useState(0)
  const [palette,setPalette]=useState(0)
  const [distance,setDistance]=useState(false)
  const colors=visualColors[palette]
  const report=support?'Probaste qué información se reconoce al reducir la pieza.':layout===0?'El título se reconoce rápido. La fecha queda en segundo plano.':layout===1?'La fecha gana visibilidad. El título ocupa menos espacio.':'Título y fecha comparten protagonismo en la pantalla.'
  return <>{station==='brief'?<><p>Encargo: anuncia una muestra de fotografía en una pantalla urbana.</p><p>El público debe reconocer el evento y la fecha al pasar.</p><Main onClick={openOther}>Editar el anuncio</Main></>:<>
    <div className={'sim-poster preview-'+layout+(distance?' from-far':'')} style={{background:colors.bg,color:colors.fg}}><span>MUESTRA / FOTOGRAFÍA</span><strong>Muestra<br/>abierta</strong><b>18 JUN · 19:00</b><i aria-hidden="true"/></div>
    <p>{support?'Compara la jerarquía de la información a dos distancias.':'Ajusta qué se lee primero y compruébalo a distancia.'}</p>
    <Choice items={visualLayouts} value={layout} select={i=>{setLayout(i);decide()}}/>
    <div className="sim-colors" aria-label="Paleta">{visualColors.map((c,i)=><button key={c.name} title={c.name} aria-label={c.name} aria-pressed={i===palette} style={{background:c.bg,color:c.fg}} onClick={()=>{setPalette(i);decide()}}>{i===palette?'✓':c.name}</button>)}</div>
    {distance&&<Signal>{report}</Signal>}
    <div className="sim-actions"><Main onClick={()=>{setDistance(!distance);decide()}}>{distance?'Ver de cerca':'Ver a distancia'}</Main><button className="sim-quiet" onClick={()=>finish({title:visualLayouts[layout],detail:report})}>Guardar propuesta</button></div>
  </>}</>
}
function Operations({station,finish,decide,openOther,support}:Props){
  const [plan,setPlan]=useState(-1)
  const [run,setRun]=useState(false)
  const order=controlOrder[plan]
  const bundles=['Atender en lotes pequeños','Preparar todos los pedidos juntos']
  const bundleDetails=['Sale rápido el primer lote. Quedan cuatro pedidos pendientes.','Salen todos juntos. Los primeros pedidos esperan ocho minutos más.']
  const plans=support?bundles:controlOrder.map(o=>o.name)
  const detail=plan<0?'':support?bundleDetails[plan]:order.detail
  return <>{station==='data'?<>
    <p>{support?'Llegan doce pedidos y puedes preparar ocho al mismo tiempo.':'Una movilidad recoge dos pedidos. Cada uno tiene su propio límite.'}</p>
    <div className="sim-tasks"><div><Clock3 size={17}/><b>{support?'Lote 1':'Norte'}</b><span>{support?'8 pedidos':'Límite: 32 min'}</span></div><div><Clock3 size={17}/><b>{support?'Lote 2':'Centro'}</b><span>{support?'4 pedidos':'Límite: 40 min'}</span></div></div>
    <Main onClick={openOther}>Probar un plan</Main></>:<>
    <p>{support?'Elige entre reducir la espera o entregar todo junto.':'Compara puntualidad y costo. El presupuesto es de 30 créditos.'}</p>
    <Choice items={plans} value={plan} select={i=>{setPlan(i);setRun(false);decide()}}/>
    {run&&<Signal>{!support&&<div className="sim-arrivals"><b>Norte: {order.arrival[0]} min</b><b>Centro: {order.arrival[1]} min</b><b>Costo estimado: {plan===0?24:30} créditos</b></div>}<p>{detail}</p></Signal>}
    <div className="sim-actions"><Main disabled={plan<0} onClick={()=>{setRun(true);decide()}}>Simular despacho</Main>{run&&<button className="sim-quiet" onClick={()=>finish({title:plans[plan],detail})}>Cerrar misión</button>}</div></>}
  </>
}
function Civic({station,finish,decide,openOther}:Props){
  const [choice,setChoice]=useState(-1)
  const options=['Organizar dos turnos','Aplicar solo el orden de llegada','Preguntar por horarios compatibles']
  const outcomes=['Ambos grupos acceden. Falta acordar quién usa el primer turno.','La regla es clara. Un grupo queda fuera por su horario.','Puedes encontrar un acuerdo antes de asignar los turnos.']
  return <>{station==='listen'?<>
    <p>Dos equipos reclaman el mismo taller de la tarde.</p>
    <div className="sim-record"><p>Equipo A: «Reservamos el taller primero».</p><p>Equipo B: «Nuestro grupo solo puede venir a esa hora».</p><p>Acuerdo escrito: cada grupo puede reservar un turno por semana.</p></div>
    <Main onClick={openOther}>Abrir la mediación</Main></>:<>
    <p>Revisa qué efecto tendría cada propuesta sobre el acceso.</p>
    <Choice items={options} value={choice} select={i=>{setChoice(i);decide()}}/>
    {choice>=0&&<Signal>{outcomes[choice]}</Signal>}
    <Main disabled={choice<0} onClick={()=>finish({title:options[choice],detail:outcomes[choice]})}>Guardar propuesta</Main></>}
  </>
}
function Health({station,finish,decide,openOther}:Props){
  const [choice,setChoice]=useState(-1)
  const [asked,setAsked]=useState(false)
  const options=['Confirmar el canal y avisar al equipo','Enviar el mensaje por escrito','Dejar el dato como pendiente']
  const outcomes=[asked?'El relevo recibe el horario y el canal que la persona confirmó.':'El relevo sabe que debe confirmar el horario con la persona.','La persona pidió una llamada. El mensaje podría pasar inadvertido.','El equipo tendrá que volver a comprobar cómo contactar a la persona.']
  return <>{station==='chart'?<>
    <p>Ficha ficticia. El equipo prepara una visita de seguimiento.</p>
    <div className="sim-record"><p>Persona atendida: «Prefiero que me llamen por la tarde».</p><p>Ficha del turno: canal de contacto sin confirmar.</p><p>El relevo necesita saber qué está confirmado y qué falta.</p></div>
    <Main onClick={openOther}>Preparar el relevo</Main></>:<>
    <p>¿Qué dejarías listo para que el siguiente equipo pueda continuar?</p>
    <button className="sim-quiet" onClick={()=>{setAsked(!asked);decide()}} aria-expanded={asked}>Preguntar cuándo puede contestar</button>{asked&&<Signal>«Puedo responder una llamada de 3 a 5 de la tarde».</Signal> }
    <Choice items={options} value={choice} select={i=>{setChoice(i);decide()}}/>
    {choice>=0&&<Signal><TriangleAlert size={16}/>{outcomes[choice]}</Signal>}
    <Main disabled={choice<0} onClick={()=>finish({title:options[choice],detail:outcomes[choice]})}>Registrar relevo</Main></>}
  </>
}
const panels={J1:Lab,J2:Electric,J3:Design,J4:Operations,J5:Civic,J6:Health}
export default function MissionPanels(props:Props){
  const Panel=props.id==='J2'&&props.support?SitePlan:panels[props.id]
  return <Panel {...props}/>
}
