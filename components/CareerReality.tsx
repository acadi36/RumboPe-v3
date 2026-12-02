'use client'
import {useState} from 'react'
import {Film} from 'lucide-react'
import {byId} from '@/lib/engine'
import clips from '@/lib/career-clips.json'

const pilots:Record<string,{lens:string;question:string;voice:string}> = clips
const questions:Record<string,string> = {
  'Tecnología':'¿Qué pesa más en un proyecto: programar, depurar o coordinar?',
  'Ingeniería':'¿Qué protocolos y supervisión exige una práctica real?',
  'Industria':'¿Qué condiciones, turnos y medidas de seguridad tiene tu práctica?',
  'Salud':'¿Cómo se supervisa el trato y la atención durante las prácticas?',
  'Negocios':'¿Qué decisiones tomas cuando el costo y el plazo chocan?',
  'Sociales y comunicación':'¿Cuánto tiempo dedicas a escuchar, investigar y documentar?',
  'Arte y diseño':'¿Cómo cambia tu trabajo cuando el cliente pide varias revisiones?',
  'Servicios':'¿Qué temporadas o turnos cambian más la carga de trabajo?'
}

export function CareerReality({id}:{id:string}){
  const c=byId[id]
  const clip=pilots[id]
  const [opened,setOpen]=useState(false)
  if(!c)return null
  return <details className="curiosity career-reality">
    <summary><Film size={15}/> La carrera de cerca</summary>
    <div className="reality-points">
      <div><b>Lo que podrías explorar</b><p>{c.salidas_laborales.join(' · ')}</p></div>
      <div><b>Qué probar primero</b><p>{clip?.lens||'Pide ver una tarea de práctica y pregunta qué decisiones implica.'}</p></div>
      <div><b>Lo exigente: qué preguntar</b><p>{clip?.question||questions[c.area]||'Pregunta qué tarea cuesta más al empezar.'}</p></div>
    </div>
    {clip&&<><button type="button" className="quiet clip-trigger" onClick={()=>setOpen(!opened)} aria-expanded={opened}><Film size={15}/> {opened?'Ocultar video':'Ver video · 27 s'}</button>
      {opened&&<div className="clip-frame"><video controls playsInline preload="metadata" src={'/clips/'+id.toLowerCase()+'.mp4'} aria-label={'Video sobre '+c.nombre} title={'Video sobre '+c.nombre}/><details><summary>Leer transcripción</summary><p>{clip.voice}</p></details></div>}
    </>}
  </details>
}
