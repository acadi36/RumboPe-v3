'use client'
import {useMemo,useState} from 'react'
import {ArrowUpRight,ChartNoAxesColumnIncreasing,Clock3,SlidersHorizontal,ShieldCheck} from 'lucide-react'
import {byId,games,concernAnswer,isTechnical,money,outside,pension,prefs,recommend,roles,type GameId,type Preference,type Result,type Session} from '@/lib/engine'
import type {Reading} from '@/lib/reading'
import {institutionLabels,tuitionBands} from '@/lib/casting-choices'
import {Back,Emoji,Go} from './UI'
import {CareerReality} from './CareerReality'
import {CareerCuriosity,OutsideCuriosities} from './Curiosity'

type Career=typeof byId[string]
type Row=Result['top'][number]
export const employment='https://ponteencarrera.minedu.gob.pe/'
export function Facts({c}:{c:Career}){
  return <div className="career-facts"><div className="inline-facts"><span><Clock3 size={15}/> {c.duracion_anios} años</span><span>{pension(c)}</span></div>
    <h4>Requisitos</h4><ul>{c.requisitos.map(r=><li key={r}>{r}</li>)}</ul><h4>Salidas laborales</h4><ul>{c.salidas_laborales.map(r=><li key={r}>{r}</li>)}</ul>
    <a href={employment} target="_blank" rel="noreferrer">Ver empleo e ingresos <ArrowUpRight size={15}/></a>
  </div>
}
function CareerCard({c,label,twin=false}:{c:Career;label:string;twin?:boolean}){
  return <article className="career-card"><div className="career-tag"><span>{label}</span><span>{isTechnical(c)?'TÉCNICA':'UNIVERSITARIA'}</span></div><h3>{c.nombre}</h3><Facts c={c}/><CareerCuriosity id={c.id}/><CareerReality id={c.id}/>{twin&&<small>Otra modalidad para explorar.</small>}</article>
}
function Pair({row,result,s,index,tryRoom}:{row:Row;result:Result;s:Session;index?:number;tryRoom:(id:GameId,career:string)=>void}){
  const c=row.career
  const twin=result.twin(c)
  const room=games.find(game=>game.careers.includes(c.id))
  return <details className="career-pair"><summary><span className="path-number">{index?String(index).padStart(2,'0'):'↗'}</span><div><b>{c.nombre}</b><p>{c.tipo} · {c.duracion_anios} años</p></div><span className="pair-arrow" aria-hidden="true">+</span></summary>
    <div className="pair-body">
      {row.costWarning&&<p className="cost-warning">Desde S/ {money(c.pension_mensual_min_soles_ref)} al mes: supera tu presupuesto.</p>}
      <div className="career-columns"><CareerCard c={c} label="POR EXPLORAR"/>{twin?<CareerCard c={twin} label="GEMELA" twin/>:<article className="career-card"><h3>Gemela</h3><p>Este dato no lo tenemos en el catálogo.</p></article>}</div>
      <div className="why"><div><h3>Por qué te la mostramos</h3>{row.observed.length>0&&<><h4>Lo que hiciste en el juego</h4><ul>{row.observed.map(line=><li key={line}>{line}</li>)}</ul></>}<h4>Cómo se conecta contigo</h4><ul>{row.evidence.map(e=><li key={e.factor}>{e.text}</li>)}</ul></div><div><h3>Lo que no encaja</h3><p>{row.friction}</p><h3>Para tu preocupación</h3>{concernAnswer(s,c,twin).map(t=><p key={t}>{t}</p>)}</div></div>
      {room&&<button className="quiet path-room-link" onClick={()=>tryRoom(room.id,c.id)}>Probar: {room.title} <ArrowUpRight size={17}/></button>}
    </div>
  </details>
}
export default function Paths({s,reading,back,restart,retry,tryRoom}:{s:Session;reading:Reading|null;back:()=>void;restart:()=>void;retry:()=>void;tryRoom:(id:GameId,career:string)=>void}){
  const [tuition,setTuition]=useState({budget:s.budget,tuitionBand:s.tuitionBand})
  const [preference,setPreference]=useState(s.preference)
  const [max,setMax]=useState(Infinity)
  const view=useMemo(()=>({...s,...tuition,preference}),[s,tuition,preference])
  const result=useMemo(()=>recommend(view,max),[view,max])
  const [catalogOpen,setCatalogOpen]=useState(false)
  const baseline=useMemo(()=>recommend(s),[s])
  const changed=baseline.top.some((r,i)=>r.career.id!==result.top[i].career.id)
  const inMind=s.inMind.flatMap(id=>result.ranked.filter(r=>r.career.id===id))
  const outsideChoices=s.inMind.filter(id=>Object.hasOwn(outside,id))
  const originalAmount=s.tuitionBand===null?s.budget:null
  return <main className="shell paths">
    <Back onClick={back} label="Volver a mi Rumbo"/>
    <div className="paths-hero"><span className="eyebrow"><ChartNoAxesColumnIncreasing size={17}/> TU RUMBO / EXPLORAR</span><h1>Tus caminos<span>.</span></h1><p>Tres opciones para probar, con sus razones y alternativas.</p></div>
    {result.confidence==='baja'&&<aside className="low-note"><div><b>Tu primer camino aún se está definiendo.</b><p>Estas opciones son un punto de partida.</p></div><button className="quiet" onClick={retry}>Probar más retos <ArrowUpRight size={17}/></button></aside>}
    <div className="paths-layout">
      <div className="path-list">{result.top.map((r,i)=><Pair key={r.career.id} row={r} result={result} s={view} tryRoom={tryRoom} index={i+1}/>)}
      {inMind.length>0&&<section className="path-list" aria-label="Carreras que tenías en mente"><h2>Las que tenías en mente</h2>{inMind.map(row=><Pair key={row.career.id} row={row} result={result} s={view} tryRoom={tryRoom}/>)}</section>}
      {outsideChoices.map(name=><aside className="outside" key={name}><h2>La que tenías en mente</h2><p>{name} no está en nuestra base de 40 caminos.</p>{outside[name].length?<><p>Explora estas opciones cercanas. Son caminos distintos.</p><ul>{outside[name].map(id=><li key={id}>{byId[id].nombre}</li>)}</ul></>:<p>No tenemos un equivalente cercano. Revisa fuentes oficiales.</p>}</aside>)}
      <details className="technical-panel"><summary><ShieldCheck size={22}/> ¿Cómo lo supimos?</summary><div className="trace-pack"><h3>Observador</h3><p>{result.played.filter(g=>!g.skipped).length} retos calificados y {s.chips.length} intereses marcados.</p>{result.played.map(g=><p key={g.id}>{g.title}: {g.skipped?'saltado':g.rating>=.75?'me encantó':g.rating>=.25?'estuvo bien':'no tanto'}.</p>)}<h3>Motor determinista</h3>{result.top.map(r=><details key={r.career.id}><summary>{r.career.nombre}</summary>{r.trace.map(t=><p key={t.factor}><strong>{t.factor}</strong> · {Math.round(t.contribution*100)} puntos · {t.source}</p>)}</details>)}<h3>Verificador</h3><p>{reading?.fuente==='ia'?'La redacción coincide con los datos de esta sesión.':'La sesión usa lectura con plantilla.'}</p>{reading?.tachadas.map((line,i)=><div key={i}><del>{line.texto}</del><p>{line.motivo}</p></div>)}<h3>Guardián</h3><p>Respuestas locales. La lectura usa solo datos calculados.</p></div></details>
      <button className="quiet catalog-trigger" aria-expanded={catalogOpen} onClick={()=>setCatalogOpen(!catalogOpen)}>{catalogOpen?'Ocultar':'Explorar'} los 40 caminos <ArrowUpRight size={17}/></button>{catalogOpen&&result.ranked.map(r=><Pair key={r.career.id} row={r} result={result} s={view} tryRoom={tryRoom}/>)}
      <OutsideCuriosities/>
      </div>
      <aside className="lab"><div className="lab-icon"><SlidersHorizontal size={25}/></div><h2>¿Y si…?</h2><p>Compara opciones cambiando una preferencia.</p><label className="field-label" htmlFor="lab-mode">Modalidad</label><select className="field" id="lab-mode" value={preference} onChange={e=>setPreference(e.target.value as Preference)}>{Object.entries(prefs).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>
        {s.institution!=='indecisa'&&<p>Tipo de institución que prefieres · {institutionLabels[s.institution]}</p>}
        <label className="field-label" htmlFor="lab-budget">Pensión mensual</label><select className="field" id="lab-budget" value={tuition.tuitionBand??(tuition.budget===null?'unknown':'original')} onChange={e=>{
          const band=tuitionBands.find(b=>b.id===e.target.value)
          setTuition({tuitionBand:band?.id??null,budget:band?band.ceiling:originalAmount})
        }}>{originalAmount!==null&&<option value="original">S/ {money(originalAmount)}</option>}{tuitionBands.map(b=><option key={b.id} value={b.id}>{b.label}</option>)}</select>
        <label className="field-label" htmlFor="lab-years">Duración que prefieres</label><select className="field" id="lab-years" value={String(max)} onChange={e=>setMax(Number(e.target.value))}><option value="Infinity">Cualquier duración</option><option value="3">Hasta 3 años</option><option value="5">Hasta 5 años</option><option value="6">Hasta 6 años</option></select>
        <p className="lab-status" role="status">{changed?'Cambió el orden de tus opciones.':'Los 40 caminos siguen disponibles.'}</p>
        <a className="quiet" href={employment} target="_blank" rel="noreferrer">Fuente oficial de empleo <ArrowUpRight size={16}/></a>
      </aside>
    </div>
    <div className="paths-next"><h2>Una prueba fuera del juego</h2><p>Elige una carrera y pregunta a alguien que la estudie.</p><p>«¿Qué tarea te sorprendió al comenzar?»</p></div>
    <div className="paths-end"><Emoji name="compass"/><p>Tu build de hoy puede cambiar.</p><Go onClick={restart}>Empezar de nuevo</Go></div>
  </main>
}
