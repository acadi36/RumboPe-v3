import {expect,it} from 'vitest'
import {catalog,games,newSession,recommend} from '../lib/engine'
import {missions,suggestedMission} from '../lib/missions'
import {readingPayload,readingSchema} from '../lib/reading'

it('maps every sponsor career to exactly one room and validates the display anchors',()=>{
  expect(games).toHaveLength(6)
  expect(games.flatMap(g=>g.careers).sort()).toEqual(catalog.map(c=>c.id).sort())
  for(const g of games){
    expect(g.careers).toContain(g.example)
    expect(missions[g.id].stations).toHaveLength(2)
    for(const id of g.related)expect(catalog.some(c=>c.id===id)).toBe(true)
  }
  expect(suggestedMission('C14',['glitch'],['programar'],games)).toBe('J6')
  expect(suggestedMission('C09',[],[],games)).toBe('J1')
  expect(suggestedMission('Música',['creator'],[],games)).toBe('J3')
})
it('allows all six reactions and recognizes a declared activity without passing it to the API',()=>{
  const s=newSession()
  s.plays=games.map(g=>({id:g.id,rating:1,conduct:.5,focus:g.signals[0]}))
  const r=recommend(s)
  expect(r.played).toHaveLength(6)
  expect(r.played.find(g=>g.id==='J6')?.focus).toBe('Revisar una ficha')
  expect(r.ranked.find(x=>x.career.id==='C34')?.trace[0].text).toContain('revisar una ficha')
  const body=readingPayload(s,r)
  expect(readingSchema.safeParse(body).success).toBe(true)
  expect(JSON.stringify(body)).not.toContain('Revisar una ficha')
})
it('treats a skipped room as missing information rather than a neutral rating',()=>{
  const s=newSession()
  const first=recommend(s)
  const skipped=recommend({...s,plays:[{id:'J2',rating:.5,conduct:0,skipped:true}]})
  expect(skipped.affinity).toEqual(first.affinity)
  expect(skipped.top.map(r=>r.career.id)).toEqual(first.top.map(r=>r.career.id))
})
