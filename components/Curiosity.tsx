import {ArrowUpRight,Lightbulb} from 'lucide-react'
import {careerFacts,outsideFacts} from '@/lib/curiosities'

export function CuriosityFacts({facts}:{facts:typeof careerFacts[string]}){
  return <ul className="curiosity-list">{facts.map(({lines,source,href})=><li key={href}>
    {lines.map(line=><p key={line}>{line}</p>)}
    <a href={href} target="_blank" rel="noreferrer">{source} <ArrowUpRight size={13}/></a>
  </li>)}</ul>
}

export function CareerCuriosity({id}:{id:string}){
  const facts=careerFacts[id]
  if(!facts)return null
  return <details className="curiosity"><summary><Lightbulb size={16}/> ¿Sabías que…?</summary><CuriosityFacts facts={facts}/></details>
}

export function OutsideCuriosities(){
  return <details className="curiosity curiosity-extra">
    <summary><Lightbulb size={18}/> Curiosidades fuera del catálogo</summary>
    <p>Estos campos no forman parte de los 40 caminos recomendados.</p>
    {outsideFacts.map(({title,facts})=><div key={title}><h3>{title}</h3><CuriosityFacts facts={facts}/></div>)}
  </details>
}
