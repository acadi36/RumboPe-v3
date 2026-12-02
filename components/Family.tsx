'use client'
import {useSyncExternalStore} from 'react'
import {ArrowUpRight,HeartHandshake} from 'lucide-react'
import {byId,roles} from '@/lib/engine'
import {parseFamily} from '@/lib/share'
import {Brand} from './UI'
import {Facts} from './Paths'

const read=()=>window.location.hash
const server=()=>''
function subscribe(fn:()=>void){window.addEventListener('hashchange',fn);return ()=>window.removeEventListener('hashchange',fn)}
export default function Family(){
  const hash=useSyncExternalStore(subscribe,read,server)
  const payload=parseFamily(hash)
  return <><header className="site-header"><div className="shell header-inner"><Brand/><span className="eyebrow">VISTA FAMILIA</span></div></header><main className="shell family">
    <div className="paths-hero"><span className="eyebrow"><HeartHandshake size={19}/> VISTA FAMILIA</span><h1>Para conversar<span>.</span></h1><p>Exploren juntos los caminos que compartió.</p></div>
    {payload?<><p>Rol explorado: <strong>{roles[payload.r].nombre}</strong>{payload.a&&<> · {payload.a}</>}</p>{payload.low&&<p className="low-note">El primer camino todavía se está definiendo.</p>}{payload.c.map(({id,twin},i)=><details className="career-pair" key={id}><summary><span className="path-number">0{i+1}</span><b>{byId[id].nombre}</b><span className="pair-arrow">+</span></summary><div className="pair-body"><div className="career-columns"><article className="career-card"><span className="label">{byId[id].tipo}</span><h3>{byId[id].nombre}</h3><Facts c={byId[id]}/></article>{twin&&<article className="career-card"><span className="label">Gemela · {byId[twin].tipo}</span><h3>{byId[twin].nombre}</h3><Facts c={byId[twin]}/></article>}</div><h3>Por qué explorar este camino</h3><p>Intereses relacionados: {byId[id].intereses_afines.join(', ')}.</p><p>Rol relacionado: {roles[byId[id].principal].nombre}.</p></div></details>)}
    <section className="paper family-questions"><h2>Tres preguntas para conversar</h2><ol><li>¿Qué actividad te dieron ganas de repetir?</li><li>¿Qué salida laboral te gustaría conocer mejor?</li><li>¿Qué podríamos averiguar juntos esta semana?</li></ol><p>Consulta sedes e ingresos en fuentes oficiales.</p><a className="button primary" href={'https://wa.me/?text='+encodeURIComponent('Conversemos sobre las opciones de RumboPe. '+(typeof window==='undefined'?'':location.href))} target="_blank" rel="noreferrer">Compartir por WhatsApp <ArrowUpRight size={17}/></a></section></>:<div className="paper"><h2>Abre tu enlace compartido</h2><p>{hash?'Este enlace no contiene un resumen válido.':'Pide a quien jugó que te comparta su resumen.'}</p><a className="button primary" href="/">Ir a RumboPe <ArrowUpRight size={17}/></a></div>}
  </main></>
}
