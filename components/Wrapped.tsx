'use client'
import {useEffect,useMemo,useState} from 'react'
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion'
import {ArrowDownToLine,ArrowLeft,ArrowRight,ArrowUpRight,ChevronRight,Clock3,Layers3,Lightbulb,Play,Share2,Sparkles} from 'lucide-react'
import {byId,games,pension,roles,visuals,type Result,type Session} from '@/lib/engine'
import {readingPayload,template,type Reading} from '@/lib/reading'
import {familyURL,makeShare,saveImage} from '@/lib/share'
import {Dialog,Emoji,Go,Meter} from './UI'
import {CuriosityFacts} from './Curiosity'
import {careerFacts} from '@/lib/curiosities'
import {actionEvidence,frictionSummary,skillSummary} from '@/lib/play-signals'

const labels=['Apertura','Tus jugadas','Superpoderes','Tu rol','Tu lectura','Kriptonita','Tus caminos','Comparte']
const revealOrder=[2,1,0]
const rankingOrder=[0,1,2]
export default function Wrapped({s,result,jury,paths,retry,onReading}:{s:Session;result:Result;jury:boolean;paths:()=>void;retry:()=>void;onReading:(reading:Reading)=>void}){
  const [step,setStep]=useState(0)
  const [curiosity,setCuriosity]=useState<string>()
  const [taps,setTaps]=useState([0,0,0])
  const [ranked,setRanked]=useState(false)
  const [complete,setComplete]=useState(false)
  const [count,setCount]=useState(0)
  const [read,setRead]=useState<Reading|null>(null)
  const [withAlias,setWithAlias]=useState(false)
  const [sharing,setSharing]=useState(false)
  const [showFamily,setShowFamily]=useState(false)
  const [status,setStatus]=useState('')
  const [paused,setPaused]=useState(false)
  const reduced=useReducedMotion()
  const [role,portion]=result.build[0]
  const [other,rest]=result.build[1]
  const payload=useMemo(()=>readingPayload(s,result),[s,result])
  const base=useMemo(()=>template(payload),[payload])
  const word=read||base
  const full=word.frases.join('\n')
  const lit=complete||reduced?full:full.slice(0,count)
  const accent=step>=3?visuals[role].color:'#fb6c37'
  const light=[1,2,4,6].includes(step)
  const skills=skillSummary(s)
  const sticking=frictionSummary(s)
  const less=result.played.filter(g=>!g.skipped&&g.rating===0)
  const rated=result.played.filter(g=>!g.skipped)
  const allRevealed=taps.every(n=>n===3)
  const showRanking=ranked||(allRevealed&&reduced)
  const family=showFamily?familyURL(s,result,withAlias):''

  useEffect(()=>{
    if(step!==4)return
    if(jury){onReading(base);return}
    const controller=new AbortController()
    fetch('/api/lectura',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload),signal:controller.signal})
      .then(r=>r.ok?r.json():base).then(r=>{if(!controller.signal.aborted){setRead(r);setCount(0);onReading(r)}})
      .catch(()=>{if(!controller.signal.aborted){setRead(base);onReading(base)}})
    return ()=>controller.abort()
  },[step,jury,base,payload,onReading])
  useEffect(()=>{
    if(step!==4||complete||reduced||paused)return
    const timer=setInterval(()=>setCount(n=>Math.min(n+2,full.length)),50)
    return ()=>clearInterval(timer)
  },[step,complete,reduced,paused,full.length])
  useEffect(()=>{
    if(!allRevealed)return
    // Let the #1 card finish flipping before the cards change positions.
    const timer=setTimeout(()=>setRanked(true),reduced?0:680)
    return ()=>clearTimeout(timer)
  },[allRevealed,reduced])
  useEffect(()=>{
    if(!jury||paused||curiosity||step===7)return
    if(step===6&&!allRevealed){
      const next=revealOrder.find(i=>taps[i]<3)!
      const timer=setTimeout(()=>setTaps(a=>a.map((n,i)=>i===next?n+1:n)),380)
      return ()=>clearTimeout(timer)
    }
    const timer=setTimeout(()=>setStep(i=>i+1),step===4?4300:step===6?2600:2650)
    return ()=>clearTimeout(timer)
  },[jury,step,taps,allRevealed,paused,curiosity])
  function go(to:number){setStep(to);setComplete(false);setCount(0)}
  async function share(download=false){
    setSharing(true);setStatus('')
    try{
      const image=await makeShare(s,result,withAlias)
      const files=[image]
      if(!download&&navigator.canShare?.({files})){await navigator.share({files,title:'Mi rumbo · RumboPe'});setStatus('Imagen compartida.')}
      else{saveImage(image);setStatus('Imagen lista para tus estados.')}
    }catch(e){if(!(e instanceof DOMException&&e.name==='AbortError'))setStatus('No se generó la imagen. Puedes volver a intentar.')}
    finally{setSharing(false)}
  }
  return <main className="story-shell shell" style={{'--story':accent} as React.CSSProperties}>
    {jury&&<div className="jury-banner"><Play size={13} fill="currentColor"/> Modo jurado: perfil ficticio P10 <button className="quiet" onClick={()=>setPaused(!paused)}>{paused?'Reanudar':'Pausar'}</button></div>}
    <Meter step={step} total={8} onChange={go}/>
    <AnimatePresence mode="wait" initial={false}>
      <motion.section className={`story ${light?'light':'dark'} story-${step}`} key={step} initial={{opacity:0,y:reduced?0:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduced?0:-6}} transition={{duration:reduced?.12:.25}}>
        <div className="story-top"><span className="eyebrow">ACTO 03 / {labels[step]}</span><span className="eyebrow">{String(step+1).padStart(2,'0')} / 08</span></div>
        {step===0&&<div className="story-center opening"><div className="story-rings"/><span className="big-year" aria-hidden="true">2026</span><Emoji name="compass"/><h1>Tu Rumbo<span>.</span></h1><p>Basado en tus jugadas de hoy.</p></div>}
        {step===1&&<div className="story-center number-story"><span className="large-number">{rated.length}</span><h1>retos probados.</h1><div className="number-annotation">{s.decisions} decisiones</div><p>Así empezó a tomar forma tu rumbo.</p></div>}
        {step===2&&<div className="story-detail"><h1>Tus superpoderes.</h1><p>Habilidades blandas que practicaste en los retos.</p>
          {skills.length?<ol className="skill-trail">{skills.map(([label,evidence],i)=><li key={label}><span>{i+1}</span><div><strong>{label}</strong><p>{actionEvidence[evidence[0]].text}</p></div></li>)}</ol>:<p>Completa un reto para ver ejemplos de lo que practicaste.</p>}
          <small>Ordenado por acciones distintas. No es una nota de habilidad.</small>
        </div>}
        {step===3&&<div className="story-center role-story"><div className="story-rings"/><Emoji name={visuals[role].asset}/><p>Tu rol de hoy</p><h1>{roles[role].nombre}<span>.</span></h1><div className="role-mix"><b>{portion}% {roles[role].nombre}</b><b>{rest}% {roles[other].nombre}</b></div><p>Tu build de hoy puede cambiar.</p></div>}
        {step===4&&<div className="story-detail"><h1>{word.fuente==='ia'?'La IA te lee.':'Tu lectura.'}</h1><span className="label">{word.fuente==='ia'?'Redacción de IA verificada':'Lectura con plantilla'}</span><div className="type-lines" aria-live="off">{lit.split('\n').map((line,i)=><p key={i}>{line}{i===lit.split('\n').length-1&&!complete&&!reduced&&lit.length<full.length&&<span className="cursor" aria-hidden="true"/>}</p>)}</div><button className="quiet" onClick={()=>setComplete(true)}>Mostrar lectura completa <ChevronRight size={18}/></button></div>}
        {step===5&&<div className="story-center least-story kryptonite"><Emoji name={less[0]?.asset||'sparkles'}/><h1>Tu kriptonita.</h1>
          {sticking.length?<><p>Estas partes te pesaron en el juego:</p><ul>{sticking.map(label=><li key={label}>{label}</li>)}</ul></>:less.length?<><p>Hoy te dieron menos ganas de repetir:</p>{less.map(g=><p key={g.id}>{g.title}</p>)}</>:<p>Todavía no marcaste una actividad que te pesara.</p>}
          <small>Puedes sentirte distinto en otro contexto.</small>
        </div>}
        {step===6&&<div className="story-detail reveals"><h1>Tu Top 3.</h1><p aria-live="polite">{showRanking?'Tus caminos en orden de afinidad.':'Toca tres veces cada carta para revelarla.'}</p><div className="reveal-stack">{(showRanking?rankingOrder:revealOrder).map(index=>{
          const row=result.top[index]
          const c=row.career
          const faded=index===0&&result.confidence==='baja'
          const opened=taps[index]===3
          const eligible=taps.slice(index+1).every(n=>n===3)
          const twin=result.twin(c)
          return <motion.div key={c.id} layout={reduced?false:'position'} transition={{layout:{type:'spring',duration:.66,bounce:.12}}} style={index===0?{position:'relative',zIndex:1}:undefined}>
          <div className={`reveal-card ${opened?'opened':''} ${index===0?'final-card':''}`} data-tap={taps[index]} data-rank={index+1}>
            {!opened?<button className="reveal-button" aria-label={`Revelar camino ${index+1}, ${taps[index]} de 3 toques`} disabled={!eligible} onClick={()=>setTaps(a=>a.map((n,i)=>i===index?Math.min(3,n+1):n))}><strong>0{index+1}</strong><span>{eligible?'Toca para revelar':'En espera'}</span><em>{taps[index]} / 3</em></button>:
            <div className="reveal-face"><span className="label">{faded?'PRIMER CAMINO · CONFIANZA BAJA':`0${index+1} / ${c.tipo}`}</span><h2>{faded?'Tu #1 aún se está definiendo.':c.nombre}</h2>{faded?<button className="quiet" onClick={retry}>Jugar 2 retos más <ArrowRight size={17}/></button>:<><div className="inline-facts"><span><Clock3 size={15}/> {c.duracion_anios} años</span><span>{pension(c)}</span></div><p>{c.salidas_laborales[0]}</p><p>{row.evidence[0].text}</p>{twin&&<small>Gemela: {twin.nombre}</small>}<button className="quiet curiosity-trigger" onClick={()=>setCuriosity(c.id)}><Lightbulb size={15}/> ¿Sabías que…?</button></>}</div>}
          </div></motion.div>
        })}</div></div>}
        {step===7&&<div className="story-detail share-story"><h1>Tu rumbo<br/>va contigo.</h1><div className="share-mini"><div><small>MI RUMBO / 2026</small><strong>{roles[role].nombre}.</strong><span>Mi build de hoy puede cambiar.</span></div><Emoji name={visuals[role].asset}/></div><label className="toggle"><input type="checkbox" checked={withAlias} disabled={!s.alias.trim()} onChange={e=>setWithAlias(e.target.checked)}/> Mostrar mi alias</label>
          <button className="button primary" onClick={()=>share()} disabled={sharing}><Share2 size={17}/> Compartir en mis estados</button>
          <div className="share-actions"><button className="quiet" disabled={sharing} onClick={()=>share(true)}><ArrowDownToLine size={16}/> Guardar imagen</button><button className="quiet" onClick={()=>setShowFamily(true)}><ArrowUpRight size={16}/> Enviar a mi familia</button></div>
          {status&&<p role="status">{status}</p>}
          <button className="button story-outline" onClick={paths}><Layers3 size={17}/> Ver mis caminos a fondo <ArrowRight size={17}/></button>
        </div>}
        {step<7&&<div className="story-side" aria-hidden="true"><div onPointerDown={()=>setPaused(true)} onPointerUp={()=>setPaused(false)} onPointerCancel={()=>setPaused(false)} onClick={()=>step>0&&go(step-1)}/><div onPointerDown={()=>setPaused(true)} onPointerUp={()=>setPaused(false)} onPointerCancel={()=>setPaused(false)} onClick={()=>step!==6&&go(step+1)}/></div>}
      </motion.section>
    </AnimatePresence>
    <div className="story-nav"><button className="square" onClick={()=>go(step-1)} disabled={step===0} aria-label="Historia anterior"><ArrowLeft size={20}/></button><button className="quiet" onClick={paths}>Ver caminos</button>{step<7?<Go onClick={()=>go(step+1)}>Siguiente historia</Go>:<Go onClick={paths}>Ver caminos</Go>}</div>
    {curiosity&&<Dialog title="¿Sabías que…?" close={()=>setCuriosity(undefined)} className="curiosity-dialog"><h3>{byId[curiosity].nombre}</h3><CuriosityFacts facts={careerFacts[curiosity]}/></Dialog>}
    {showFamily&&<Dialog title="Compartir con mi familia" close={()=>setShowFamily(false)}><p>Compartirás tus caminos y tu rol de hoy.</p><div className="dialog-actions"><a className="button primary" href={'https://wa.me/?text='+encodeURIComponent('Mira mis caminos para explorar en RumboPe: '+family)} target="_blank" rel="noreferrer">Abrir WhatsApp <ArrowUpRight size={18}/></a><a className="quiet" href={family}>Abrir resumen</a></div><label className="field-label" htmlFor="family-link">Enlace del resumen</label><input className="field" id="family-link" readOnly value={family} onFocus={e=>e.target.select()}/></Dialog>}
  </main>
}
