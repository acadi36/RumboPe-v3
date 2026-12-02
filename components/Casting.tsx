'use client'
import {useState} from 'react'
import {CircleHelp,HeartHandshake,Shuffle} from 'lucide-react'
import {courses,concerns,interests,prefs,roleIds,roles,visuals,type Concern,type Note,type Preference,type Session} from '@/lib/engine'
import {Back,Emoji,Go,Meter} from './UI'
import CareerPicker from './CareerPicker'
import {institutionLabels,tuitionBands,type Institution} from '@/lib/casting-choices'

const titles=['¿Cómo te decimos?','¿En qué grado estás?','¿Cómo van tus cursos?','¿Dónde te gustaría estudiar?','¿Cuánto podrían pagar de pensión al mes?','¿Qué modalidad te llama?','¿Qué te gustaría explorar?','¿Qué te preocupa?','¿Qué te prende?']
const proposals=['Órbita','Chispa','Modo Avión','Pixel','Luna']
const notes:Note[]=['AD','A','B','C',null]
export function Care(){
  return <aside className="care" role="status"><HeartHandshake size={26}/><div><strong>No tienes que cargar con esto a solas.</strong><p>Habla con un adulto de confianza.</p><p>Orientación gratuita del Minsa: <a href="tel:+51113?oai_link_source=model_response_hotline">Línea 113</a>, opción 5.</p></div></aside>
}
export default function Casting({session,patch,finish,back}:{session:Session;patch:(s:Partial<Session>)=>void;finish:()=>void;back:()=>void}){
  const [step,setStep]=useState(0)
  const [care,setCare]=useState(false)
  const [showChips,setShowChips]=useState(false)
  const [suggestion,setSuggestion]=useState(0)
  return <main className="flow shell">
    <div className="flow-top"><Back onClick={()=>step===0?back():setStep(step-1)}/><span className="eyebrow">ESCENA {step+1} / {titles.length}</span></div>
    <Meter step={step} total={titles.length}/>
    <section className="paper casting" key={step}>
      <div className="section-kicker"><span><Emoji name="clapper"/></span><span className="eyebrow">ACTO 01 / EL CASTING</span></div>
      <h1>{titles[step]}</h1>
      {step===0&&<><p>Usa un alias. Puedes dejarlo vacío.</p><label className="field-label" htmlFor="alias">Alias opcional</label><input id="alias" className="field" placeholder="Tu alias" value={session.alias} maxLength={20} onChange={e=>patch({alias:e.target.value})}/><p className="mini">Evita poner tu nombre real.</p><button className="quiet" onClick={()=>{patch({alias:proposals[suggestion%proposals.length]});setSuggestion(suggestion+1)}}><Shuffle size={16}/> Sugiéreme uno</button></>}
      {step===1&&<div className="pick-grid">{(['4','5'] as const).map(g=><button key={g} className="pick" aria-pressed={g===session.grade} onClick={()=>patch({grade:g})}>{g}.º de secundaria</button>)}</div>}
      {step===2&&<><p>Marca tus notas o déjalas en blanco.</p><div className="course-list">{courses.map(c=><div className="course-row" key={c}><strong>{c}</strong><div className="note-row" aria-label={c}>{notes.map(n=><button key={n||'skip'} aria-label={`${c}: ${n||'Prefiero no decir'}`} title={n||'Prefiero no decir'} aria-pressed={(session.notes[c]??null)===n} onClick={()=>patch({notes:{...session.notes,[c]:n}})}>{n||'—'}</button>)}</div></div>)}</div></>}
      {step===3&&<><p>Elige el tipo de institución que tienes en mente.</p><div className="pick-grid">{(Object.keys(institutionLabels) as Institution[]).map(i=><button className="pick" key={i} aria-pressed={session.institution===i} onClick={()=>patch({institution:i})}>{institutionLabels[i]}</button>)}</div></>}
      {step===4&&<><p>Piensa en lo que podrían pagar cada mes por estudiar.</p><p className="mini">Usamos el máximo del rango para avisar si una opción cuesta más.</p><div className="pick-grid">{tuitionBands.map(b=><button className="pick" key={b.id} aria-pressed={(session.tuitionBand??'unknown')===b.id} onClick={()=>patch({tuitionBand:b.id,budget:b.ceiling})}>{b.label}</button>)}</div></>}
      {step===5&&<><div className="pick-grid">{(Object.keys(prefs) as Preference[]).map(p=><button className="pick" key={p} aria-pressed={session.preference===p} onClick={()=>patch({preference:p})}>{prefs[p]}</button>)}</div><label className="toggle"><input type="checkbox" checked={session.early} onChange={e=>patch({early:e.target.checked})}/> Quiero trabajar pronto</label></>}
      {step===6&&<CareerPicker selected={session.inMind} onSelect={inMind=>patch({inMind})}/>}
      {step===7&&<><div className="pick-grid">{(Object.keys(concerns) as Concern[]).map(c=><button className="pick" key={c} aria-pressed={session.concern===c} onClick={()=>{patch({concern:c});setCare(c==='todos_decidieron')}}>{concerns[c]}</button>)}</div>{session.concern==='otra'&&<><label className="field-label" htmlFor="worry">Solo tú puedes ver lo que escribes aquí.</label><input className="field" id="worry" maxLength={120} autoComplete="off" onChange={e=>setCare(/no quiero vivir|sin salida|much[ao] angustia|hacerme da[nñ]o|quiero desaparecer|me supera|no puedo m[aá]s|suicid/i.test(e.target.value))}/></>}<button className="quiet" onClick={()=>setCare(!care)}><CircleHelp size={17}/> Necesito apoyo</button>{care&&<Care/>}</>}
      {step===8&&<><p>Elige hasta dos roles y cinco intereses.</p><div className="role-picks">{roleIds.map(r=><button className="pick" key={r} aria-pressed={session.vibes.includes(r)} onClick={()=>patch({vibes:session.vibes.includes(r)?session.vibes.filter(x=>x!==r):[...session.vibes,r].slice(-2)})}><Emoji name={visuals[r].asset}/> {roles[r].nombre}</button>)}</div><button className="quiet" onClick={()=>setShowChips(!showChips)} aria-expanded={showChips}>Elegir intereses ({session.chips.length}/5)</button>{showChips&&<div className="chips">{interests.map(i=><button className="chip" key={i} aria-pressed={session.chips.includes(i)} onClick={()=>patch({chips:session.chips.includes(i)?session.chips.filter(x=>x!==i):[...session.chips,i].slice(-5)})}>{i}</button>)}</div>}</>}
      <div className="flow-action"><Go onClick={()=>step===8?finish():setStep(step+1)}>{step===8?'Elegir un reto':step===6&&!session.inMind.length?'Seguir sin elegir':'Continuar'}</Go></div>
    </section>
  </main>
}
