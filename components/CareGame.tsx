'use client'
import {useState} from 'react'
import {ArrowRight,BookOpen,Check,HeartHandshake,MapPin,MessageCircle,Radio,Utensils} from 'lucide-react'
import {careCases,reviewCare} from '@/lib/care-scenarios'
import {missions} from '@/lib/missions'
import type {Action} from '@/lib/play-signals'
import Reflection,{type Reflect} from './Reflection'

export default function CareGame({career,next,decide}:{career:string;next:Reflect;decide:()=>void}){
  const [round,setRound]=useState(0)
  const [selected,setSelected]=useState<number[]>([])
  const [reviewed,setReviewed]=useState(false)
  const [finished,setFinished]=useState(false)
  const [actions,setActions]=useState<Action[]>([])
  const scene=careCases[round]
  const {helpful,retry}=reviewCare(round,selected)
  function choose(i:number){setReviewed(false);setSelected(old=>old.includes(i)?old.filter(x=>x!==i):[...old,i])}
  function check(){
    setReviewed(true)
    decide()
    const action=round===0?'careCoordinate':'careListen'
    if(helpful&&!retry)setActions(old=>old.includes(action)?old:[...old,action])
  }
  function advance(){
    if(round===1)setFinished(true)
    else{setRound(1);setSelected([]);setReviewed(false)}
    window.scrollTo({top:0,behavior:'instant'})
  }
  return <section className="mission micro-mission care-mission">
    <header className="mission-heading"><div className="mission-label"><Radio size={15}/> {missions.J6.field}</div><h1>Estás ahí<i>.</i></h1></header>
    <div className="micro-workbench">
      {finished?<><h2>¿Qué te llevas?</h2><Reflection id="J6" career={career} actions={actions} next={next}/></>:<>
        <div className="micro-round"><span>ESCENA {round+1}/2</span><span>CASO SIMULADO</span></div>
        <div className={'care-scene '+(round===0?'dinner':'hall')} key={round}>
          <div className="care-set" aria-hidden>{round===0?<Utensils/>:<MessageCircle/>}</div>
          <span><MapPin size={14}/> {scene.place}</span>
          <h2>{scene.title}</h2>
          <p>{scene.scene}</p><p>{scene.context}</p>
          <strong>{scene.cue}</strong>
        </div>
        <h3 className="care-question">¿Qué harías?</h3><p>Puedes marcar una o varias acciones.</p>
        <div className="care-options">
          {scene.options.map((option,i)=><button type="button" key={option.label} className="care-option" aria-pressed={selected.includes(i)} onClick={()=>choose(i)}>
            <b aria-hidden>{['A','B','C'][i]}</b><span>{option.label}</span><span className="care-box" aria-hidden>{selected.includes(i)&&<Check size={15}/>}</span>
          </button>)}
        </div>
        <div className="sim-actions"><button type="button" className="sim-primary" disabled={!selected.length} onClick={check}>Revisar decisiones <ArrowRight size={16}/></button></div>
        {reviewed&&<div className="care-review">
          <div className="sim-signal" role="status">{helpful?(retry?'Una acción ayuda. Revisa la otra.':'Elegiste una forma de ayudar.'):'Revisa por qué esa acción no ayuda.'}</div>
          <ul>{scene.options.map((option,i)=><li key={option.label} className={option.good?'helpful':'rethink'}><b>{['A','B','C'][i]} · {option.good?'Ayuda':'Mejor evitar'}</b><span>{option.feedback}</span></li>)}</ul>
          <p className="care-principle"><HeartHandshake size={17}/> {scene.principle}</p>
          <aside className="study-takeaway"><span><BookOpen size={15}/> ASÍ SE ESTUDIA</span><h3>{scene.career}</h3><p>{scene.work}</p>
            <details><summary>{round===0?'Primeros auxilios y fuentes':'Escucha activa y fuente'}</summary><p>{scene.fact}</p>
              <ul>{scene.links.map(([name,url])=><li key={url}><a href={url} target="_blank" rel="noreferrer">{name}</a></li>)}</ul>
            </details>
          </aside>
          <button className="sim-primary" onClick={advance}>{round===0?'Siguiente escena':'Ver qué me llevé'} <ArrowRight size={16}/></button>
        </div>}
      </>}
    </div>
    <div className="mission-footer"><span>Escenas ficticias · Puedes probar otra decisión</span></div>
  </section>
}
