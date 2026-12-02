import {z} from 'zod'
import {byId,courses,games,roles,roleIds,prefs,concerns,type Result,type Session} from './engine'

const role=z.enum(roleIds)
const game=z.enum(['J1','J2','J3','J4','J5','J6'])
const career=z.string().regex(/^C(0[1-9]|[1-3]\d|40)$/)
const share=z.number().int().min(0).max(100).multipleOf(5)
export const readingSchema=z.strictObject({
  top:z.tuple([career,career,career]).refine(v=>new Set(v).size===3),
  build:z.tuple([z.tuple([role,share]),z.tuple([role,share])]).refine(([a,b])=>a[0]!==b[0]&&a[1]+b[1]===100),
  stats:z.array(role).max(5).refine(v=>new Set(v).size===v.length),
  juegos:z.array(z.strictObject({id:game,rating:z.union([z.literal(0),z.literal(0.5),z.literal(1)])})).max(6).refine(v=>new Set(v.map(x=>x.id)).size===v.length),
  cursosFuertes:z.array(z.enum(courses)).max(3),
  preferencia:z.enum(Object.keys(prefs) as [keyof typeof prefs,...(keyof typeof prefs)[]]),
  trabajarPronto:z.boolean(),preocupacion:z.enum(Object.keys(concerns) as [keyof typeof concerns,...(keyof typeof concerns)[]]),
  grado:z.enum(['4','5']),confianza:z.enum(['alta','media','baja'])
})
export type ReadingPayload=z.infer<typeof readingSchema>
export type Reading={frases:string[];fuente:'ia'|'plantilla';tachadas:{texto:string;motivo:string}[]}
export function readingPayload(s:Session,r:Result):ReadingPayload{
  const top=r.top.map(x=>x.career.id) as ReadingPayload['top']
  return {top,build:r.build,stats:r.rankedRoles.slice(0,5),juegos:r.played.filter(x=>!x.skipped).map(x=>({id:x.id,rating:x.rating>=.75?1:x.rating<.25?0:.5})),cursosFuertes:courses.filter(c=>s.notes[c]==='AD'||s.notes[c]==='A').sort((a,b)=>Number(s.notes[b]==='AD')-Number(s.notes[a]==='AD')).slice(0,3),preferencia:s.preference,trabajarPronto:s.early,preocupacion:s.concern,grado:s.grade,confianza:r.confidence}
}
export function readingOptions(p:ReadingPayload):string[][]{
  const favorite=p.juegos.find(g=>g.rating===1)
  const least=p.juegos.find(g=>g.rating===0)
  const title=(id:string)=>games.find(g=>g.id===id)!.title
  const subject=p.cursosFuertes[0]
  const name=byId[p.top[0]].nombre
  const opening=favorite?[`Marcaste «Me encantó» en ${title(favorite.id)}.`,`Tu reacción favorita fue en ${title(favorite.id)}.`]:['Exploraste distintas actividades en los retos.','Tus retos todavía dejan espacio para explorar.']
  const contrast=least?[`Marcaste «No tanto» en ${title(least.id)}.`]:[`Tu rol de hoy se acerca a ${roles[p.build[0][0]].nombre}.`]
  const study=subject?[`Destacaste ${subject} entre tus cursos.`]:['Tus cursos no marcaron una preferencia clara.']
  const modality=p.trabajarPronto?['Marcaste que te interesa trabajar pronto.']:p.preferencia==='ambas'?['Dejaste abiertas ambas modalidades.']:[`Marcaste una preferencia: ${prefs[p.preferencia]}.`]
  const answers:Record<keyof typeof concerns,string>={caro:'Compara la pensión mínima antes de decidir.',largo:'Compara la duración de ambas modalidades.',trabajo:'Mira las salidas laborales en cada ficha.',familia:'Puedes revisar las fichas en familia.',equivocarme:'Prueba otro reto para comparar tus opciones.',todos_decidieron:'Puedes seguir explorando a tu ritmo.',otra:'Lleva tus dudas a una conversación con tu tutor.'}
  const ending=p.confianza==='baja'?['Tu primer camino aún se está definiendo.']:[`Podrías explorar ${name} como primer camino.`,`Una opción por probar sería ${name}.`]
  return [opening,contrast,study,modality,[answers[p.preocupacion]],ending]
}
export function template(p:ReadingPayload):Reading{
  return {frases:readingOptions(p).map(a=>a[0]),fuente:'plantilla',tachadas:[]}
}
export function verifyReading(value:unknown,p:ReadingPayload):Reading{
  const options=readingOptions(p)
  const schema=z.strictObject({frases:z.array(z.string().trim().min(1).max(150)).length(options.length)})
  const parsed=schema.safeParse(value)
  if(!parsed.success)return {...template(p),tachadas:[{texto:'Respuesta del modelo',motivo:'Formato diferente al esperado.'}]}
  const tachadas=parsed.data.frases.flatMap((line,i)=>options[i].includes(line)?[]:[{texto:line,motivo:'No coincide con la evidencia validada de esta sesión.'}])
  return tachadas.length?{...template(p),tachadas}:{frases:parsed.data.frases,fuente:'ia',tachadas:[]}
}
