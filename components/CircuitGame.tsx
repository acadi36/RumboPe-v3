'use client'
import {useState} from 'react'
import {ArrowRight,BatteryCharging,Check,CircleHelp,Fan,Lightbulb,Radio,Zap} from 'lucide-react'
import {circuitJobs,checkCircuit,readCircuit,switches} from '@/lib/circuit'
import {missions} from '@/lib/missions'
import type {Action} from '@/lib/play-signals'
import CircuitGuide from './CircuitGuide'
import Reflection,{type Reflect} from './Reflection'

const initial=[false,false,false,false,false]

export default function CircuitGame({career,next,decide}:{career:string;next:Reflect;decide:()=>void}){
  const [started,setStarted]=useState(false)
  const [showGuide,setShowGuide]=useState(false)
  const [round,setRound]=useState(0)
  const [state,setState]=useState(initial)
  const [result,setResult]=useState<{message:string;correct:boolean}>()
  const [finished,setFinished]=useState(false)
  const [actions,setActions]=useState<Action[]>([])
  const {a,b,flow,direct,backup}=readCircuit(state)
  const job=circuitJobs[round]
  const guide=!started||showGuide
  function flip(index:number){
    setState(old=>old.map((value,i)=>i===index?!value:value));setResult(undefined)
  }
  function verify(){
    const message=checkCircuit(round,state)
    setResult({message:message??'Encargo cumplido. Mira por dónde pasó la corriente.',correct:message===null})
    decide()
    const action=round===1?'circuitReroute':'circuitTrace'
    if(!message)setActions(old=>old.includes(action)?old:[...old,action])
  }
  function advance(){
    if(round===2)setFinished(true)
    else{setRound(round+1);setState(initial);setResult(undefined)}
    window.scrollTo({top:0,behavior:'instant'})
  }
  return <section className="mission micro-mission circuit-mission" style={{'--mission':missions.J2.accent} as React.CSSProperties}>
    <header className="mission-heading"><div className="mission-label"><Radio size={15}/> {missions.J2.field}</div><h1>Enciende el tablero<i>.</i></h1></header>
    <div className="micro-workbench">
    {finished?<><h2>¿Qué te llevas?</h2><Reflection id="J2" career={career} actions={actions} next={next}/></>:guide?
      <CircuitGuide start={()=>{setStarted(true);setShowGuide(false)}}/>:<>
      <div className="micro-round"><span>ENCARGO {round+1}/3</span><button className="circuit-help" onClick={()=>setShowGuide(true)}><CircleHelp size={15}/> Volver a la guía</button></div>
      <h2>{job.title}</h2><p>{job.goal}</p>
      <div className="circuit-deck">
        <div className="circuit-deck-head"><span><Zap size={14}/> BANCO DE PRUEBAS</span><span><i className={flow?'on':''}/> {flow?'Corriente activa':'Sin corriente'}</span></div>
        <div className="circuit-board">
          <svg viewBox="0 0 420 245" aria-hidden="true">
            <path className={'circuit-trace '+(flow?'on':'')} d="M37 122V112H121M218 112H246M392 164V220H37V168"/>
            <path className={'circuit-trace direct '+(flow&&direct?'on':'')} d="M121 112V62H218V112"/>
            <path className={'circuit-trace reserve '+(flow&&backup?'on':'')} d="M121 112V156H218V112"/>
            <path className={'circuit-trace '+(a?'on':'')} d="M246 112V70H392"/>
            <path className={'circuit-trace '+(b?'on':'')} d="M246 112V164H392"/>
            <path className={'circuit-trace '+(a?'on':'')} d="M392 70V164"/>
            {[[121,112],[218,112],[246,112],[392,164],[392,220]].map(([x,y])=><circle key={x+'-'+y} className="circuit-junction" cx={x} cy={y} r="3.5"/>)}
            <text x="165" y="24" textAnchor="middle">DIRECTA</text><text x="165" y="195" textAnchor="middle">RESERVA</text><text x="211" y="239" textAnchor="middle">RETORNO A LA FUENTE</text>
          </svg>
          <span className="circuit-source" title="Fuente de energía"><BatteryCharging size={24}/><small>6 V</small></span>
          {switches.map(({id,name,x,y},i)=><button type="button" key={id} className="circuit-switch" style={{left:x/4.2+'%',top:y/2.45+'%'}} aria-label={id+' '+name} aria-pressed={state[i]} onClick={()=>flip(i)}><i aria-hidden/><b>{id}</b></button>)}
          <span className={'circuit-load load-a '+(a?'on':'')}><Lightbulb size={22}/><b>A</b></span>
          <span className={'circuit-load load-b '+(b?'on':'')}><Fan size={22}/><b>B</b></span>
        </div>
        <div className="circuit-readout"><span><b>A · Lámpara</b> {a?'Encendida':'Apagada'}</span><span><b>B · Ventilador</b> {b?'Encendido':'Apagado'}</span></div>
      </div>
      <p className="circuit-key">S1 General · S2 Directa · S3 Reserva · S4 Lámpara · S5 Ventilador</p>
      <div className="sim-actions"><button className="sim-primary" onClick={verify}>Comprobar encargo <Check size={16}/></button></div>
      {result&&<div className="sim-signal" role="status">{result.message}</div>}
      {result?.correct&&<section className="study-takeaway circuit-lesson">
        <span><Zap size={14}/> SIGUE LA CORRIENTE</span>
        {job.flow.split(/(?<=\.) /).map(line=><p key={line}>{line}</p>)}<p>{job.why}</p>
        <h3>{job.career}</h3><p>{job.application}</p>
        {round===2&&<a href="https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel" target="_blank" rel="noreferrer">OpenStax · Circuitos en paralelo</a>}
        <button className="sim-primary" onClick={advance}>{round===2?'Ver qué me llevé':'Siguiente encargo'} <ArrowRight size={16}/></button>
      </section>}
      </>}
    </div>
    <div className="mission-footer"><span>Circuito virtual · corriente continua</span></div>
  </section>
}
