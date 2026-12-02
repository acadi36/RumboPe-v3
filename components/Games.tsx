'use client'
import {useState} from 'react'
import dynamic from 'next/dynamic'
import {ArrowLeft,ArrowRight,BookOpen,Check,ClipboardList,Flag,MapPin,Radio} from 'lucide-react'
import {games,type GameId,type Play} from '@/lib/engine'
import {missions,fieldPoint,type Station} from '@/lib/missions'
import {fieldCampaign,type FieldChoice} from '@/lib/field-campaign'
import MissionPanels from './MissionPanels'
import Reflection,{type Reflect} from './Reflection'
import MicroGame from './MicroGame'
import CircuitGame from './CircuitGame'
import CareGame from './CareGame'
import type {Action} from '@/lib/play-signals'
import {Dialog} from './UI'

const RoomStage=dynamic(()=>import('./RoomStage'),{ssr:false,loading:()=> <div className="room-stage room-loading">Abriendo la sala…</div>})
const emptyItems:NonNullable<(typeof fieldCampaign.J1.steps)[number]['tokens']>=[]

type RoomProps={id:GameId;career:string;next:Reflect;decide:()=>void}
function Room({id,career,next,decide}:RoomProps){
  const game=games.find(g=>g.id===id)!
  const meta=missions[id]
  const campaign=fieldCampaign[id]
  const [stepId,setStepId]=useState(campaign.steps[0].id)
  const [stage,setStage]=useState<'field'|'task'|'result'|'journal'|'keyboard'|'extra'>('field')
  const [chosen,setChosen]=useState<FieldChoice>()
  const [stock,setStock]=useState<string[]>([])
  const [log,setLog]=useState<{title:string;note:string}[]>([])
  const [ending,setEnding]=useState<string>()
  const [actions,setActions]=useState<Action[]>([])
  const [assisted,setAssisted]=useState(false)
  const [hint,setHint]=useState(false)
  const [extraStation,setExtraStation]=useState(meta.stations[0].id)
  const step=campaign.steps.find(s=>s.id===stepId)!
  const field:Station={id:'field',label:campaign.fieldLabel,point:fieldPoint}
  const target=meta.stations.find(s=>s.id===step.station)||field
  const result=ending?campaign.outcomes[ending]:undefined
  const counted=new Set(log.map(l=>l.title)).size
  const pendingItem=step.tokens?.find(token=>!stock.includes(token.id))
  const alt=(id==='J4'&&['C35','C40'].includes(career))||(id==='J1'&&career==='C09')||(id==='J2'&&['C07','C10','C25'].includes(career))

  function take(item:string){setStock(current=>current.includes(item)?current.filter(x=>x!==item):[...current,item])}

  function pick(choice:FieldChoice){
    setChosen(choice)
    decide()
  }
  function advance(){
    if(!chosen)return
    setLog([...log,{title:step.title,note:chosen.feedback}])
    const action:Action|undefined=step.id==='dock'?'dispatchVerify':step.id==='route'?'dispatchPlan':step.verb==='deliver'?'dispatchExplain':undefined
    if(action)setActions(values=>values.includes(action)?values:[...values,action])
    if(chosen.ending){setEnding(chosen.ending);setStage('result')}
    else if(chosen.next){setStepId(chosen.next);setStage('field')}
    else{setEnding(campaign.defaultOutcome);setStage('result')}
    setChosen(undefined)
    setStock([])
    setHint(false)
  }

  return <section className="mission pov-mission" style={{'--mission':meta.accent} as React.CSSProperties}>
    <div className="mission-heading"><div className="mission-label"><Radio size={15}/> {meta.field} <span className="pov-role">{campaign.role}</span></div><h1>{game.title}<i>.</i></h1><p>{campaign.briefing}</p></div>
    <RoomStage id={id} target={target} active={stage==='field'&&!result} assisted={assisted} progress={counted} effect={stepId} objects={step.tokens||emptyItems} picked={stock} take={take} open={()=>setStage('task')}/>
    <div className="mission-deck pov-deck">
      <div className="mission-objective"><span className="mission-marker"><MapPin size={19}/></span><div><span>{result?'MISIÓN COMPLETADA':`PASO ${counted+1} DE 6`}</span><p>{result?result.title:step.title}</p></div></div>
      <div className="mission-tools"><button className="sim-quiet" onClick={()=>setStage(result?'result':'journal')}><BookOpen size={15}/> {result?'Ver cierre':'Bitácora'}</button></div>
      <div className="pov-objective-log"><p>{result?result.activity:step.tokens?.length?`Objetos: ${stock.length}/${step.tokens.length} · ${step.cue}`:step.cue}</p><span>{counted} {counted===1?'acción registrada':'acciones registradas'}</span></div>
      <div className="pov-help">
        <button className="sim-quiet" onClick={()=>setStage('keyboard')}>Cómo moverte</button>
        <button className="sim-quiet" onClick={()=>setAssisted(!assisted)} aria-pressed={assisted}>Acceso sin caminar</button>
      </div>
    </div>
    <div className="mission-footer"><span>Situación ficticia</span>{result&&<span>¿Qué actividad repetirías?</span>}</div>

    {stage==='keyboard'&&<Dialog title="Cómo moverte" close={()=>setStage('field')} className="sim-dialog">
      <p>En computadora, usa W, A, S y D para caminar.</p>
      <p>Arrastra para mirar, o gira con las flechas izquierda y derecha.</p>
      <p>En celular, mantén presionadas las flechas y arrastra la escena.</p>
      <p>Al acercarte al punto, toca Interactuar o presiona F.</p>
      <button className="sim-primary" onClick={()=>setStage('field')}>Entrar a la sala <ArrowRight size={16}/></button>
    </Dialog>}

    {stage==='journal'&&<Dialog title="Bitácora de misión" close={()=>setStage('field')} className="sim-dialog">
      <p>{campaign.objective}</p>
      {log.length===0?<p>Las pistas que encuentres aparecerán aquí.</p>:<ul className="field-log">{log.map(({title,note},i)=><li key={title+i}><Check size={15}/><div><b>{title}</b><p>{note}</p></div></li>)}</ul>}
      <details className="field-intel"><summary>Práctica de la estación (opcional)</summary><button className="sim-quiet" onClick={()=>{setExtraStation(meta.stations[0].id);setStage('extra')}}>Consultar material <ArrowRight size={16}/></button></details>
    </Dialog>}

    {stage==='extra'&&<Dialog title={meta.stations.find(s=>s.id===extraStation)?.label||meta.space} close={()=>setStage('journal')} className="sim-dialog">
      <MissionPanels key={extraStation} id={id} station={extraStation} finish={()=>setStage('journal')} decide={decide} openOther={()=>setExtraStation(meta.stations.find(s=>s.id!==extraStation)!.id)} support={alt}/>
    </Dialog>}

    {stage==='task'&&<Dialog title={step.title} close={()=>setStage('field')} className="sim-dialog field-task">
      <span className="field-station"><ClipboardList size={15}/> {target.label}</span><p>{step.cue}</p>
      {step.evidence&&<p className="field-evidence">{step.evidence}</p>}
      {step.tokens?.length? <div className="field-objects" aria-label="Objetos de la estación">
        {step.tokens.map(token=><button className="field-object" data-next={pendingItem?.id===token.id} key={token.id} aria-pressed={stock.includes(token.id)} disabled={Boolean(chosen)} onClick={()=>take(token.id)}><span className={'object-icon object-'+(step.verb||'inspect')} aria-hidden="true"/><span>{token.label}</span>{stock.includes(token.id)&&<Check size={15}/>}</button>)}
      </div>:null}
      {!chosen&&<p className="field-next" role="status">{pendingItem?`Toca ${pendingItem.label} para recogerlo.`:step.choices.length===1?'Todo listo. Toca la acción marcada.':'Compara las opciones y elige cómo continuar.'}</p>}
      {!chosen?<><div className="sim-choices">{step.choices.map(c=><button key={c.id} onClick={()=>pick(c)} disabled={c.requiredTokens?.some(id=>!stock.includes(id))}>{c.label}<ArrowRight size={15}/></button>)}</div>
        <button className="sim-quiet" onClick={()=>setHint(!hint)} aria-expanded={hint}>{hint?'Ocultar pista':'Pedir una pista'}</button>{hint&&<p className="field-hint">{step.hint}</p>}</>:<>
        <div className="sim-signal" role="status"><p>{chosen.feedback}</p></div>
        <div className="sim-actions"><button className="sim-primary" onClick={advance}>{chosen.ending?'Cerrar misión':'Volver a la sala'} <ArrowRight size={17}/></button><button className="sim-quiet" onClick={()=>setChosen(undefined)}>Revisar decisión</button></div>
      </>}
    </Dialog>}

    {stage==='result'&&result&&<Dialog title="¿Qué volverías a hacer?" close={()=>setStage('field')} className="sim-dialog">
      <div className="field-ending"><Flag size={19}/><b>{result.title}</b><p>{result.body}</p></div>
      <Reflection id={id} career={career} actions={actions} next={next}/>
    </Dialog>}
  </section>
}

export default function GameRunner({id,career,done,back,decide}:{id:GameId;career:string;done:(p:Play)=>void;back:()=>void;decide:()=>void}){
  const next:Reflect=(rating,skipped=false,focus,actions,friction)=>{
    done({id,rating,conduct:skipped?0:.5,skipped,focus,actions,friction})
  }
  return <main className="shell mission-shell">
    <div className="mission-nav"><button className="quiet" onClick={back}><ArrowLeft size={17}/> Volver a los retos</button><button className="quiet" onClick={()=>next(.5,true)}>Saltar</button></div>
    {id==='J4'?<Room key={id} id={id} career={career} next={next} decide={decide}/>
      :id==='J2'?<CircuitGame key={id} career={career} next={next} decide={decide}/>
      :id==='J6'?<CareGame key={id} career={career} next={next} decide={decide}/>
      :<MicroGame key={id} id={id} career={career} next={next} decide={decide}/>}
  </main>
}
