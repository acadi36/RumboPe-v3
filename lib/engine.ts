import {actionEvidence,observedActions,type Action,type Friction} from './play-signals'
import data from './catalog.json'
import gameData from './games.json'
import classData from '../data/clases.json'
import type {Institution,TuitionBand} from './casting-choices'

export const roleIds = ['glitch','crafter','creator','carry','support','lore'] as const
export const courses = ['Matemática','Comunicación','Ciencia y Tecnología','Ciencias Sociales','Inglés','Arte y Cultura','Educación para el Trabajo'] as const
export const concerns = {caro:'Que sea caro',equivocarme:'Arrepentirme',largo:'Que sea muy largo',trabajo:'Conseguir trabajo',familia:'Lo que diga mi familia',todos_decidieron:'Todos ya decidieron menos yo',otra:'Otra preocupación'} as const
export const prefs = {ambas:'Aún no tengo preferencia',uni:'Universidad',tecnica:'Programa técnico'} as const
export type Role = typeof roleIds[number]
export type Course = typeof courses[number]
export type Concern = keyof typeof concerns
export type Preference = keyof typeof prefs
export type Note = 'AD'|'A'|'B'|'C'|null
export type Rating = 0|0.5|1
export type GameId = 'J1'|'J2'|'J3'|'J4'|'J5'|'J6'
export type Play = {id:GameId; rating:Rating; conduct:number; focus?:string; skipped?:boolean; actions?:Action[]; friction?:Friction}
export type Session = {alias:string; grade:'4'|'5'; notes:Partial<Record<Course,Note>>; budget:number|null; tuitionBand:TuitionBand|null; institution:Institution; preference:Preference; early:boolean; concern:Concern; inMind:string[]; vibes:Role[]; chips:string[]; plays:Play[]; decisions:number}
type Career = Omit<(typeof data)[number],'principal'|'secundaria'> & {principal:Role; secundaria:Role|null}
type Game = {id:GameId; title:string; intro:string; asset:string; mechanic:string; weights:Partial<Record<Role,number>>; tags:string[]; example:string; signals:string[]; careers:string[]; related:string[]}
export const catalog = data as Career[]
export const games = gameData as Game[]
export const byId = Object.fromEntries(catalog.map(c=>[c.id,c]))
export const interests = [...new Set(catalog.flatMap(c=>c.intereses_afines))].sort((a,b)=>a.localeCompare(b,'es'))
export const roles = classData.clases
export const visuals:Record<Role,{color:string;asset:string}> = {
  glitch:{color:'#aab3ff',asset:'bolt'},crafter:{color:'#ffad7d',asset:'tools'},creator:{color:'#f7a5d0',asset:'palette'},
  carry:{color:'#f5cd74',asset:'trophy'},support:{color:'#a6d9a5',asset:'heart'},lore:{color:'#9ad6e6',asset:'search'}
}
export const outside: Record<string,string[]> = {'Estadística':['C02','C18'],'Pastelería':['C35'],'Cocina':['C35'],'Docencia':['C23'],'Educación física':['C23'],'Agronomía':['C09'],'Biología':['C09'],'Veterinaria':['C09'],'Música':['C22'],'Aviación':[],'Aviación comercial':[],'Piloto':[],'Telecomunicaciones':['C05','C28'],'Farmacia':[],'Biomédica':[]}
export const newSession = ():Session=>({alias:'',grade:'5',notes:{},budget:null,tuitionBand:null,institution:'indecisa',preference:'ambas',early:false,concern:'equivocarme',inMind:[],vibes:[],chips:[],plays:[],decisions:0})
export const jurySession = ():Session=>({...newSession(),grade:'4',notes:Object.fromEntries(courses.map(c=>[c,'B'])),budget:1000,concern:'todos_decidieron',inMind:['Música'],plays:games.slice(0,5).map((g,i)=>({id:g.id,rating:([.5,0,1,.5,.5] as const)[i],conduct:.5,actions:([['dataCompare'],['circuitTrace'],['designAudience','designRevise'],['dispatchPlan'],['civicListen']] as Action[][])[i],friction:i===1?'Tener poco margen de prueba':undefined})),decisions:5})
export function isTechnical(c:Career){return c.tipo==='Programa técnico'}
export function money(n:number){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}
export function pension(c:Career){return `S/ ${money(c.pension_mensual_min_soles_ref)}–${money(c.pension_mensual_max_soles_ref)} al mes (ref.)`}
const noteValues = {AD:1,A:.75,B:.5,C:.25}
const average = (n:number[],fallback=.5)=>n.length?n.reduce((a,b)=>a+b,0)/n.length:fallback
const idf = Object.fromEntries(interests.map(t=>[t,1/Math.log2(1+catalog.filter(c=>c.intereses_afines.includes(t)).length)]))
const roleInterests = Object.fromEntries(roleIds.map(r=>[r,new Set(catalog.filter(c=>c.principal===r).flatMap(c=>c.intereses_afines))]))
export function observe(s:Session){
  return games.flatMap(g=>{
    const group=s.plays.filter(p=>p.id===g.id)
    if(!group.length)return []
    const rated=group.filter(p=>!p.skipped)
    return [{...g,rating:average(rated.map(p=>p.rating)),conduct:average(rated.map(p=>p.conduct),0),skipped:!rated.length,actions:observedActions(g.id,rated.flatMap(p=>p.actions||[])),focus:rated.findLast(p=>p.focus&&g.signals.includes(p.focus))?.focus}]
  })
}
type Factor = 'afinidad'|'intereses'|'cursos'|'presupuesto'|'modalidad'
const factorWeights:Record<Factor,number>={afinidad:.40,intereses:.25,cursos:.15,presupuesto:.10,modalidad:.10}
export function recommend(s:Session, maxYears=Infinity){
  const played=observe(s)
  const tagged=new Map(s.chips.map(t=>[t,1]))
  for(const p of played.filter(p=>!p.skipped))for(const tag of p.tags)tagged.set(tag,Math.max(tagged.get(tag)||0,p.rating*.5))
  const affinity=Object.fromEntries(roleIds.map(r=>{
    const meaningful=played.filter(p=>!p.skipped)
    const weight=meaningful.reduce((a,p)=>a+(p.weights[r]||0),0)
    const weighted=(field:'rating'|'conduct')=>weight?meaningful.reduce((a,p)=>a+(p.weights[r]||0)*p[field],0)/weight:.5
    const overlap=s.chips.length?s.chips.filter(t=>roleInterests[r].has(t)).length/s.chips.length:0
    return [r,.45*weighted('rating')+.15*weighted('conduct')+.20*Number(s.vibes.includes(r))+.20*overlap]
  })) as Record<Role,number>
  const rankedRoles=[...roleIds].sort((a,b)=>affinity[b]-affinity[a])
  const [first,second]=rankedRoles
  const total=affinity[first]+affinity[second]
  const primaryPct=total?5*Math.round(20*affinity[first]/total):50
  const build: [[Role,number],[Role,number]]=[[first,primaryPct],[second,100-primaryPct]]
  const ranked=catalog.map(c=>{
    const minimum=c.pension_mensual_min_soles_ref
    const tags=c.intereses_afines.filter(t=>(tagged.get(t)||0)>0)
    const relevant=c.cursos_relacionados as Course[]
    const costWarning=s.budget!==null&&minimum>s.budget
    const values:Record<Factor,number>={
      afinidad:c.secundaria?.75*affinity[c.principal]+.25*affinity[c.secundaria]:affinity[c.principal],
      intereses:c.intereses_afines.reduce((a,t)=>a+(tagged.get(t)||0)*idf[t],0)/c.intereses_afines.reduce((a,t)=>a+idf[t],0),
      cursos:average(relevant.map(course=>noteValues[s.notes[course]||'B'])),
      presupuesto:costWarning?Math.max(.2,s.budget!/minimum):1,
      modalidad:(s.early&&isTechnical(c))?1:s.preference==='ambas'?.75:(s.preference==='tecnica')===isTechnical(c)?1:.35
    }
    const preferred=played.find(p=>!p.skipped && p.focus && p.rating>=.5 && (p.careers.includes(c.id)||p.related.includes(c.id)))
    const direct=played.find(p=>!p.skipped && p.actions.length && (p.careers.includes(c.id)||p.related.includes(c.id)))
    const linked=preferred||direct||[...played].filter(p=>!p.skipped && ((p.weights[c.principal]||0)>0||p.tags.some(t=>c.intereses_afines.includes(t)))).sort((a,b)=>b.rating-a.rating)[0]
    const course=[...relevant].sort((a,b)=>noteValues[s.notes[b]||'B']-noteValues[s.notes[a]||'B'])[0]
    const reaction=linked?.rating===1?'Te encantó':linked?.rating===0.5?'Probaste':'Te interesó menos'
    const descriptions:Record<Factor,{text:string;source:string}>={
      afinidad:{text:preferred?.focus?`Marcaste «${preferred.focus.toLowerCase()}» en ${preferred.title}.`:direct?actionEvidence[direct.actions[0]].text:linked?`${reaction} «${linked.title}».`:s.vibes.includes(c.principal)?`Elegiste el rol ${roles[c.principal].nombre}.`:`Explora actividades de ${roles[c.principal].stat.toLowerCase()}.`,source:linked?.id||'Rol del catálogo'},
      intereses:{text:tags.length?`Coincides en ${tags.slice(0,2).join(' y ')}.`:'Aún no hay intereses compartidos para este camino.',source:'intereses_afines'},
      cursos:{text:s.notes[course]?`Marcaste ${s.notes[course]} en ${course}, un curso relacionado.`:`${course} forma parte de su base escolar.`,source:course},
      presupuesto:{text:costWarning?`Desde S/ ${money(minimum)} al mes: supera lo que marcaste.`:s.tuitionBand==='above'?'Marcaste más de S/ 2,000, con presupuesto abierto.':s.budget===null?'Dejaste el presupuesto abierto.':pension(c),source:'Pensión del catálogo'},
      modalidad:{text:s.preference==='ambas'?'Dejaste ambas modalidades abiertas.':values.modalidad===1?'Coincide con la modalidad que elegiste.':'Es otra modalidad que puedes comparar.',source:'Preferencia'}
    }
    const trace=(Object.keys(values) as Factor[]).map(factor=>({factor,...descriptions[factor],value:values[factor],contribution:values[factor]*factorWeights[factor]}))
    const weakest=[...trace].sort((a,b)=>a.value-b.value)[0]
    const friction:Record<Factor,string>={afinidad:'Tus jugadas aún dan pocas pistas para este camino.',intereses:'Hay pocas coincidencias directas con tus intereses.',cursos:`Revisa cuánto te interesa ${course}.`,presupuesto:`El mínimo supera tu presupuesto: S/ ${money(minimum)}.`,modalidad:`Esta opción dura ${c.duracion_anios} años. Compárala con su gemela.`}
    return {career:c, values, trace, score:trace.reduce((a,x)=>a+x.contribution,0), costWarning, observed:direct?.actions.map(a=>actionEvidence[a].text)||[], friction:costWarning?friction.presupuesto:friction[weakest.factor], evidence:trace.slice(0,3).sort((a,b)=>b.contribution-a.contribution)}
  }).sort((a,b)=>b.score-a.score||b.values.intereses-a.values.intereses||a.career.duracion_anios-b.career.duracion_anios||a.career.id.localeCompare(b.career.id))
  // Keep longer options visible in the ranked catalog; duration only changes order.
  const ordered=[...ranked].sort((a,b)=>Number(a.career.duracion_anios>maxYears)-Number(b.career.duracion_anios>maxYears))
  const top=ordered.slice(0,3)
  const target=s.preference==='tecnica'?2:s.preference==='uni'?2:1
  const matches=(row:typeof top[number])=>s.preference==='uni'?!isTechnical(row.career):isTechnical(row.career)
  while(top.filter(matches).length<target){
    const swap=ordered.find(r=>matches(r)&&!top.includes(r))
    if(!swap)break
    top[top.findLastIndex(r=>!matches(r))]=swap
  }
  top.sort((a,b)=>ordered.indexOf(a)-ordered.indexOf(b))
  const rated=played.filter(p=>!p.skipped)
  const confidence:'baja'|'media'|'alta'=top[0].score<.45||affinity[first]-affinity[rankedRoles[5]]<=.12||rated.length<3||(!s.chips.length&&rated.filter(p=>p.rating===1).length<=1)?'baja':top[0].score>=.62&&affinity[first]-affinity[second]>=.10?'alta':'media'
  function twin(c:Career){
    const other=ranked.filter(r=>isTechnical(r.career)!==isTechnical(c))
    return (other.find(r=>r.career.principal===c.principal||r.career.secundaria===c.principal||(c.secundaria&&r.career.principal===c.secundaria))||other.find(r=>r.career.area===c.area))?.career
  }
  return {played,affinity,rankedRoles,build,top,ranked:ordered,confidence,twin}
}
export type Result = ReturnType<typeof recommend>
export function concernAnswer(s:Session,c:Career,twin?:Career):string[]{
  switch(s.concern){
    case 'caro':return [`Pensión referencial: ${pension(c)}.`]
    case 'largo':return [`Este camino dura ${c.duracion_anios} años.`, ...(twin?[`Su gemela dura ${twin.duracion_anios} años.`]:[])]
    case 'trabajo':return ['Podrías explorar estas salidas laborales:',...c.salidas_laborales.slice(0,2)]
    case 'familia':return ['Compáralo en casa con la vista familia.']
    case 'todos_decidieron':return ['Puedes seguir explorando antes de elegir.']
    case 'equivocarme':return ['Prueba otra actividad y compara cómo cambia tu rumbo.']
    default:return ['Puedes conversar esta duda con tu familia o tutor.']
  }
}
