'use client'
import {useState} from 'react'
import {ArrowLeft,ArrowRight,BriefcaseBusiness,Check,Cpu,GraduationCap,HeartPulse,Palette,Search,Wrench,X} from 'lucide-react'
import {careerAreas,searchCareers,type CareerArea} from '@/lib/career-areas'
import {byId,isTechnical} from '@/lib/engine'

const icons={tech:Cpu,industry:Wrench,health:HeartPulse,business:BriefcaseBusiness,society:GraduationCap,arts:Palette}

export default function CareerPicker({selected,onSelect}:{selected:string;onSelect:(id:string)=>void}){
  const [area,setArea]=useState<CareerArea>()
  const [query,setQuery]=useState('')
  const searching=Boolean(query.trim())
  const matches=searching?searchCareers(query):area?.ids.map(id=>byId[id])||[]
  const pick=byId[selected]
  function choose(id:string){
    onSelect(id)
    setQuery('')
    setArea(undefined)
  }
  return <div className="career-picker">
    <div className="picker-intro"><span>40 CARRERAS · 6 ÁREAS</span><p>Toca un área para ver sus carreras.</p></div>
    {pick&&<div className="picker-selection" role="status">
      <Check size={19}/><div><span>Tu elección</span><strong>{pick.nombre}</strong></div>
      <button type="button" aria-label={`Quitar ${pick.nombre}`} onClick={()=>choose('')}><X size={18}/></button>
    </div>}
    <label htmlFor="career" className="field-label">¿Ya sabes el nombre?</label>
    <div className="picker-search">
      <Search size={17} aria-hidden="true"/>
      <input id="career" type="search" aria-label="Buscar entre las 40 carreras" className="field" placeholder="Busca entre las 40 carreras" maxLength={60} value={query} onChange={e=>setQuery(e.target.value)}/>
    </div>
    {!(searching||area)?<div className="picker-areas" aria-label="Áreas del catálogo">{careerAreas.map(item=>{
      const Icon=icons[item.id]
      return <button key={item.id} type="button" className="picker-area" onClick={()=>setArea(item)}>
        <Icon size={19} aria-hidden="true"/><span><b>{item.name}</b><small>{item.ids.length} carreras</small></span><ArrowRight size={15} aria-hidden="true"/>
      </button>
    })}</div>:<div className="picker-results">
      <div className="picker-results-head"><button type="button" className="quiet" onClick={()=>{setQuery('');setArea(undefined)}}><ArrowLeft size={16}/> Ver áreas</button><span aria-live="polite">{searching?`${matches.length} resultados`:area?.name}</span></div>
      {matches.length>0?<><p>Toca una carrera para elegirla.</p><ul className="picker-list">{matches.map(c=><li key={c.id}>
        <button type="button" aria-pressed={c.id===selected} onClick={()=>choose(c.id)}><span><b>{c.nombre}</b><small>{isTechnical(c)?'Técnica':'Universitaria'}</small></span>{c.id===selected?<Check size={17}/>:<ArrowRight size={17}/>}</button>
      </li>)}</ul></>:<p className="picker-empty">No encontramos esa carrera entre las 40. Prueba otro nombre.</p>}
    </div>}
  </div>
}
