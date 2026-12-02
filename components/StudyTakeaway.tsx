import {ArrowUpRight,BookOpen} from 'lucide-react'
import type {GameId} from '@/lib/engine'

type StudyId=Exclude<GameId,'J2'|'J4'|'J6'>
type Topic = {title:string;line:string;subject:string;links:[name:string,url:string][]}
const topics:Record<StudyId,Topic>={
  J1:{title:'Correlación y causa',line:'Que dos eventos coincidan no prueba que uno causó el otro.',subject:'Ciencia de Datos y Sistemas · Estadística y análisis de registros.',links:[['NIST · Asociación y causalidad','https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm']]},
  J3:{title:'Jerarquía visual y contraste',line:'El tamaño guía la mirada. El contraste distingue texto y fondo.',subject:'Diseño Gráfico y Desarrollo Web · Tipografía y accesibilidad.',links:[['W3C · Contraste para texto digital','https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html']]},
  J5:{title:'Verificación de fuentes',line:'Un testimonio, un registro y una regla aportan evidencias distintas.',subject:'Comunicación y Derecho · Verificación y argumentación.',links:[['UNESCO · Manual de verificación periodística','https://unesdoc.unesco.org/ark:/48223/pf0000373349']]},
}

export default function StudyTakeaway({id,detail}:{id:StudyId;detail?:string}){
  const t=topics[id]
  return <aside className="study-takeaway">
    <span><BookOpen size={15}/> ASÍ SE ESTUDIA</span>
    <h3>{t.title}</h3><p>{t.line}</p>{detail&&<p className="study-example">{detail}</p>}
    <p>{t.subject}</p>
    <details><summary>Ver fuentes y cursos</summary>
      <ul>{t.links.map(([name,url])=><li key={url}><a href={url} target="_blank" rel="noreferrer">{name} <ArrowUpRight size={14}/></a></li>)}</ul>
    </details>
  </aside>
}
