import {expect,it} from 'vitest'
import {catalog} from '../lib/engine'
import {careerFacts,outsideFacts} from '../lib/curiosities'

it('covers all 40 sponsor IDs with one or two short, sourced notes',()=>{
  expect(Object.keys(careerFacts).sort()).toEqual(catalog.map(c=>c.id).sort())
  for(const item of Object.values(careerFacts)){
    expect(item.length).toBeGreaterThanOrEqual(1)
    expect(item.length).toBeLessThanOrEqual(2)
    for(const f of item){
      expect(new URL(f.href).protocol).toBe('https:')
      expect(f.source.trim()).not.toBe('')
      for(const line of f.lines)expect(line.split(/\s+/).filter(t=>/\p{Letter}|\p{Number}/u.test(t)).length).toBeLessThanOrEqual(12)
    }
  }
  for(const extra of outsideFacts)expect(catalog.map(c=>c.nombre)).not.toContain(extra.title)
})
