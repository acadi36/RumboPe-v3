import {ArrowRight} from 'lucide-react'
import {useState} from 'react'
import {byId,games,type GameId,type Rating} from '@/lib/engine'
import {actionEvidence,frictionOptions,type Action,type Friction} from '@/lib/play-signals'

export type Reflect = (rating:Rating,skipped?:boolean,focus?:string,actions?:Action[],friction?:Friction)=>void
export default function Reflection({id,career,actions,next}:{id:GameId;career:string;actions:Action[];next:Reflect}){
  const [focus,setFocus]=useState<string>()
  const [friction,setFriction]=useState<Friction>()
  const [note,setNote]=useState('')
  const game=games.find(g=>g.id===id)!
  const example=byId[game.careers.includes(career)?career:game.example]
  return <>
    {actions.length>0&&<p className="field-evidence">{actionEvidence[actions[0]].text}</p>}
    <p>¿Qué parte volverías a probar?</p>
    <div className="sim-interests">{game.signals.map(signal=><button key={signal} className="sim-quiet" aria-pressed={signal===focus} onClick={()=>setFocus(focus===signal?undefined:signal)}>{signal}</button>)}</div>
    <details className="feedback-note"><summary>¿Qué te pareció? (opcional)</summary>
      <p>¿Qué parte te pesó?</p>
      <div className="sim-interests">{frictionOptions.map(x=><button key={x} className="sim-quiet" aria-pressed={x===friction} onClick={()=>setFriction(x===friction?undefined:x)}>{x}</button>)}</div>
      <label htmlFor="personal-mission-note">Tu nota personal</label>
      <textarea id="personal-mission-note" value={note} onChange={e=>setNote(e.target.value)} maxLength={180} placeholder="¿Qué te sorprendió?" autoComplete="off"/>
      <p>Tu nota se borra al continuar y nunca se envía.</p>
    </details>
    <p className="sim-career">Una carrera para explorar: <strong>{example.nombre}.</strong></p>
    <div className="sim-choices reflect">{([[1,'Quisiera repetirlo'],[.5,'Quizá lo probaría otra vez'],[0,'Prefiero explorar otra actividad']] as const).map(([rating,copy])=><button key={rating} onClick={()=>next(rating,false,focus,actions,friction)}>{copy}<ArrowRight size={16}/></button>)}</div>
  </>
}
