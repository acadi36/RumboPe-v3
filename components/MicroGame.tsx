'use client'
import {useState} from 'react'
import {ArrowRight,Check,Hand,Play,Radio} from 'lucide-react'
import {missions} from '@/lib/missions'
import {games,type GameId} from '@/lib/engine'
import type {Action} from '@/lib/play-signals'
import Reflection,{type Reflect} from './Reflection'
import StudyTakeaway from './StudyTakeaway'
import {Traffic,CaseBoard} from './DecisionVisual'
import {posterContrast} from '@/lib/study-models'

type FlatId=Exclude<GameId,'J2'|'J4'|'J6'>
type Option={label:string;effect:string;action?:Action}
type Round={title:string;prompt:string;options:Option[]}
const cases:Record<Exclude<FlatId,'J3'>,{title:string;guide:string;rounds:Round[]}>={
  J1:{title:'Sala de monitoreo',guide:'Compara el registro y decide qué revisar.',rounds:[
    {title:'Algo cambió a las 10:00',prompt:'Toca el pico del gráfico o elige una señal.',options:[
      {label:'10:00 · Las visitas se triplicaron',effect:'Hay un pico de tráfico. El registro dará más contexto.'},
      {label:'09:55 · La página cargó en 2 s',effect:'La carga se mantuvo estable en ese tramo.'},
      {label:'09:50 · Se publicó un anuncio',effect:'El anuncio podría explicar el aumento; contrástalo con el registro.'}
    ]},
    {title:'Hay un dato nuevo',prompt:'Se repiten alertas justo después de la publicación.',options:[
      {label:'Cruzar tráfico y eventos',effect:'El aumento de visitas coincide con la campaña. Las alertas requieren otra revisión.',action:'dataCompare'},
      {label:'Anotar la alerta pendiente',effect:'La siguiente persona sabrá qué falta revisar.',action:'dataExplain'},
      {label:'Mirar solo las visitas',effect:'Ves el aumento, pero aún no sabes por qué cambiaron las alertas.'}
    ]},
    {title:'Otra pista',prompt:'Elige qué dejarías listo para el siguiente turno.',options:[
      {label:'Dejar una nota con la hora',effect:'La nota señala dónde retomar la investigación.',action:'dataExplain'},
      {label:'Comparar con el tramo anterior',effect:'El tramo anterior sirve como referencia para leer el pico.',action:'dataCompare'}
    ]}
  ]},
  J5:{title:'El caso del taller',guide:'Tú organizas el uso del taller para dos equipos.',rounds:[
    {title:'Primero, escucha y revisa',prompt:'Toca las tres tarjetas. Averigua qué horario sirve a cada equipo.',options:[
      {label:'Versión A',effect:'Reservamos el taller de 3 a 4 p. m.'},
      {label:'Versión B',effect:'El turno de 4 a 5 p. m. nos sirve.'},
      {label:'Regla escrita',effect:'Un turno por equipo. De 4 a 5 está libre.'}
    ]},
    {title:'Acuerda un horario',prompt:'Cuida la reserva de A y busca un turno viable para B.',options:[
      {label:'Mantener la reserva de A y confirmar el turno libre con B',effect:'A conserva su reserva. B recibe un turno que sí puede usar.',action:'civicListen'},
      {label:'Dejar que A use el taller y cerrar el caso',effect:'A conserva su reserva. B queda sin un turno.'},
      {label:'Dar a B el turno de A sin consultar',effect:'B consigue espacio, pero A pierde una reserva ya confirmada.'}
    ]},
    {title:'Revisa el acuerdo',prompt:'Dos notas nombran horas distintas para la misma reserva.',options:[
      {label:'Comparar ambas notas',effect:'La diferencia debe aclararse antes de cerrar el acuerdo.',action:'civicCompare'},
      {label:'Pedir que confirmen las dos partes',effect:'La confirmación permite escribir un horario que ambos entiendan.',action:'civicListen'}
    ]}
  ]}
}

const palettes=[
  {label:'Terracota',bg:'#f68a55',fg:'#231a24'},
  {label:'Azul tinta',bg:'#293548',fg:'#f2e8d7'},
  {label:'Crema suave',bg:'#efe2cb',fg:'#987b6b'}
]

function Design({round,answer,invalidate}:{round:number;answer:(message:string,action?:Action)=>void;invalidate:()=>void}){
  const [color,setColor]=useState(0)
  const [date,setDate]=useState(false)
  const [far,setFar]=useState(false)
  const {bg,fg}=palettes[color]
  const ratio=posterContrast(bg,fg)
  function update(change:()=>void){change();invalidate()}
  return <><p>{['Da un estilo al anuncio de fotografía.','El cliente pide que la fecha se lea desde la calle.','Pruébalo en formato de historia vertical.'][round]}</p>
    <div className="poster-device"><div className="micro-visual-label">{far?'Vista desde lejos':'Vista de cerca'}</div>
      <div className={'micro-poster '+(round===2?'vertical ':'')+(far?'far':'')} style={{background:bg,color:fg}}><div><small>MUESTRA / FOTOGRAFÍA</small>{date&&<b>18 JUN · 19:00</b>}<strong>Luz<br/>de calle.</strong>{!date&&<small>18 JUN · 19:00</small>}</div></div>
    </div>
    <div className="micro-tools">{palettes.map(({label},i)=><button className="sim-quiet" key={label} onClick={()=>update(()=>setColor(i))} aria-pressed={i===color}>{label}</button>)}
    <button className="sim-quiet" onClick={()=>update(()=>setDate(!date))} aria-pressed={date}>Destacar fecha</button>
    <button className="sim-quiet" onClick={()=>update(()=>setFar(!far))} aria-pressed={far}>Vista de lejos</button></div>
    <div className="poster-contrast" aria-live="polite"><b>Contraste del texto: {ratio.toFixed(1).replace('.',',')}:1</b>
      <span>{ratio>=4.5?'Supera la referencia digital para texto normal.':'Prueba una paleta que separe más el texto del fondo.'}</span>
      <i style={{'--level':Math.min(ratio/9,1)} as React.CSSProperties}/>
    </div>
    <button className="sim-primary" onClick={()=>answer(date?'La fecha gana tamaño y se distingue del título.':'El título domina. La fecha queda pequeña.',round===1&&date?'designRevise':far?'designAudience':undefined)}>Probar versión <ArrowRight size={16}/></button></>
}

export default function MicroGame({id,career,next,decide}:{id:FlatId;career:string;next:Reflect;decide:()=>void}){
  const [round,setRound]=useState(0)
  const [selected,setSelected]=useState<number[]>([])
  const [feedback,setFeedback]=useState<string>()
  const [actions,setActions]=useState<Action[]>([])
  const [finished,setFinished]=useState(false)
  const meta=missions[id]
  const game=games.find(g=>g.id===id)!
  const collection=id==='J3'?undefined:cases[id]
  const scene=collection?.rounds[round]
  const title=collection?.title||'Brief del cliente'
  function add(action?:Action){if(action)setActions(values=>values.includes(action)?values:[...values,action])}
  function answer(message:string,action?:Action){setFeedback(message);add(action);decide()}
  function open(i:number,option:Option){
    if(id==='J5'&&round===0){
      if(selected.includes(i))return
      const read=[...selected,i]
      setSelected(read)
      if(read.length===scene?.options.length)answer('Ya sabes qué reservó A, cuándo puede B y qué turno está libre.','civicCompare')
      return
    }
    setSelected([i]);answer(option.effect,option.action)
  }
  const invalidate=()=>setFeedback(undefined)
  const proceed=()=>{setSelected([]);setFeedback(undefined);setRound(round+1)}
  return <section className="mission micro-mission" style={{'--mission':meta.accent} as React.CSSProperties}>
    <header className="mission-heading"><div className="mission-label"><Radio size={15}/> {meta.field}</div><h1>{title}<i>.</i></h1></header>
    {finished?<div className="micro-workbench"><h2>¿Qué te llevas?</h2><Reflection id={id} career={career} actions={actions} next={next}/></div>:
    <div className="micro-workbench">
      <div className="micro-round"><span>{round===2?'RONDA EXTRA':'RONDA '+(round+1)+'/2'}</span>{round===0&&<span className="micro-gesture"><Hand size={15}/> Toca para elegir</span>}</div>
      <h2>{scene?.title||['Primer diseño','Cambio de encargo','Formato historia'][round]}</h2>
      {round===0&&<p className="micro-instruction">{collection?.guide||'Compón el anuncio y comprueba qué se lee.'}</p>}
      {scene&&<>
        {id==='J1'&&<Traffic key={round} round={round} selected={selected} pickPeak={()=>open(0,scene.options[0])}/>}
        <p className={id==='J5'?'workshop-instruction':undefined}>{scene.prompt}</p>
        {id==='J5'&&<CaseBoard round={round} selected={selected} clues={round===0?scene.options:[]} open={i=>open(i,scene.options[i])}/>}
        {(id!=='J5'||round!==0)&&<div className="sim-choices">{scene.options.map((option,i)=><button key={option.label} aria-pressed={selected.includes(i)} onClick={()=>open(i,option)}>{option.label}{selected.includes(i)&&<Check size={16}/>}</button>)}</div>}
      </>}
      {id==='J3'&&<Design round={round} answer={answer} invalidate={invalidate}/>}
      {feedback&&<><div className="sim-signal micro-feedback" role="status">{feedback}</div>
        <StudyTakeaway id={id} detail={id==='J1'&&(round>0||selected.includes(0))?'De 100 a 300 visitas: (300 − 100) ÷ 100 = +200 %.':id==='J3'?'En pantalla, WCAG usa 4,5:1 como referencia para texto normal.':''
        }/>
        <div className="sim-actions">
        {round===0?<button className="sim-primary" onClick={proceed}>Siguiente ronda <ArrowRight size={15}/></button>:<button className="sim-primary" onClick={()=>setFinished(true)}>Ver qué me llevé <ArrowRight size={15}/></button>}
        {round===1&&<button className="sim-quiet" onClick={proceed}>Probar ronda extra</button>}
      </div></>}
    </div>}
    <div className="mission-footer"><span>Situación ficticia · exploración de preferencias</span><span>{game.careers.length} carreras relacionadas</span></div>
  </section>
}
