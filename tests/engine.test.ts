import {describe,expect,it} from 'vitest'
import {catalog, courses, games, interests, isTechnical, jurySession, newSession, recommend, type Note, type Rating, type Session} from '../lib/engine'
import profiles from './profiles.json'

const syn:Record<string,string>={'videojuegos':'programar','lógica':'resolver problemas','organización':'organizar','iniciativa':'emprender','argumentación':'debatir','redacción':'leer','empatía':'ayudar a personas','sociabilidad':'atender personas','inglés':'idiomas','comunicación visual':'diseño','curiosidad':'investigar','observación':'analizar','trabajo manual':'trabajo manual de precisión','videos':'medios','cálculo':'números'}
const gold=['C27 C30 C28 C01','C15 C12 C11 C34','C39 C26 C30 C19','C40 C20 C36 C24','C36 C16 C19 C38 C20','C32 C31 C33 C29 C08','C09 C02 C10 C07','C21 C22 C18 C24 C13','C17 C18 C37 C02']
const split=(str:string)=>str.split(';').map(t=>t.trim())
function fixture(p:typeof profiles[number]):Session{
  if(p.id==='P10')return jurySession()
  const chips=[...new Set([...split(p.intereses),...split(p.fortalezas)].map(x=>syn[x]||x))].filter(t=>interests.includes(t))
  const chipRoles=new Set(catalog.filter(c=>c.intereses_afines.filter(t=>chips.includes(t)).length>=2).map(c=>c.principal))
  const plays=games.map(game=>{
    const primary=Object.entries(game.weights).find(([,w])=>w===1)?.[0]
    const rating:Rating=game.tags.some(t=>chips.includes(t))?1:[...chipRoles].some(r=>r===primary)?.5:0
    return {id:game.id,rating,conduct:.5}
  })
  const fields = p as Record<string,string>
  return {...newSession(),grade:p.grado.startsWith('4')?'4':'5',chips,plays,notes:Object.fromEntries(courses.map(c=>[c,fields['nota_'+c] as Note])),preference:/técnico|corta/.test(p.preferencia)?'tecnica':p.preferencia.startsWith('universidad')?'uni':'ambas',early:p.preferencia.includes('trabajar pronto'),budget:Number(p.presupuesto_mensual_soles)}
}
describe('Motor para los perfiles ficticios del sponsor',()=>{
  it('mantiene origen de datos, alternativas, paridad, evidencias y determinismo',()=>{
    for(const p of profiles){
      const s=fixture(p)
      const result=recommend(s)
      expect(new Set(result.top.map(x=>x.career.id)).size).toBe(3)
      expect(result.top.map(x=>x.career.id)).toEqual(recommend(s).top.map(x=>x.career.id))
      const technical=result.top.filter(x=>isTechnical(x.career)).length
      expect(technical).toBeGreaterThanOrEqual(s.preference==='tecnica'?2:s.preference==='ambas'?1:0)
      if(s.preference==='uni')expect(technical).toBeLessThanOrEqual(1)
      for(const r of result.top){
        expect(r.evidence).toHaveLength(3)
        expect(r.friction).toBeTruthy()
        const twin=result.twin(r.career)
        if(twin)expect(isTechnical(twin)).not.toBe(isTechnical(r.career))
        expect(r.costWarning).toBe(r.career.pension_mensual_min_soles_ref>s.budget!)
      }
    }
  })
  it('supera el 80 % en casos dorados y evita recomendaciones vetadas',()=>{
    const rows=profiles.slice(0,9).map(p=>recommend(fixture(p)).top.map(x=>x.career.id))
    const hit=rows.reduce((n,ids,i)=>n+ids.filter(id=>gold[i].split(' ').includes(id)).length,0)
    expect(hit/27).toBeGreaterThanOrEqual(.8)
    expect(rows[2][0]).not.toBe('C25')
    expect(rows[6].some(id=>['C13','C11'].includes(id))).toBe(false)
    expect(rows[7]).not.toContain('C11')
    expect(rows[8].every(id=>catalog.find(c=>c.id===id)?.pension_mensual_min_soles_ref===0)).toBe(true)
    expect(rows[0].every(id=>catalog.find(c=>c.id===id)?.area==='Tecnología')).toBe(true)
    expect(rows[1].every(id=>catalog.find(c=>c.id===id)?.area==='Salud')).toBe(true)
    console.info(rows.map((ids,i)=>`P0${i+1} ${ids.join(' ')}`).join('\n'),`\nAcierto: ${hit}/27`)
  })
  it('P10 queda abierto y la música no se añade al catálogo',()=>{
    const r=recommend(jurySession())
    const ids=r.top.map(x=>x.career.id)
    expect(r.confidence).toBe('baja')
    expect(ids.filter(id=>['C22','C26','C39','C30'].includes(id)).length).toBeGreaterThanOrEqual(2)
    expect(catalog.some(c=>c.nombre==='Música')).toBe(false)
    console.info('P10',ids.join(' '))
  })
  it('reordenar conserva los 40 caminos con cualquier presupuesto',()=>{
    const s=fixture(profiles[0])
    const a=recommend({...s,budget:0},3)
    const b=recommend({...s,budget:2000},3)
    expect(a.ranked.map(x=>x.career.id).sort()).toEqual(b.ranked.map(x=>x.career.id).sort())
    expect(a.ranked).toHaveLength(40)
  })
})
