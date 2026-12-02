import {expect,it} from 'vitest'
import {catalog,newSession,recommend} from '../lib/engine'
import {careerAreas,searchCareers} from '../lib/career-areas'
import {toggleCareer,tuitionBands} from '../lib/casting-choices'

it('classifies all 40 catalog careers exactly once under six areas',()=>{
  expect(careerAreas.map(area=>area.ids.length)).toEqual([8,9,6,8,4,5])
  expect(careerAreas.flatMap(area=>[...area.ids]).sort()).toEqual(catalog.map(c=>c.id).sort())
})
it('searches the full catalog across accents and engineering abbreviations',()=>{
  expect(searchCareers('logistica operaciones').map(c=>c.id)).toEqual(['C38'])
  expect(searchCareers('ing.').length).toBe(8)
  expect(searchCareers('Matemática pura')).toEqual([])
  expect(searchCareers('   ')).toEqual([])
})

it('preserves the order of up to three career choices until one is removed',()=>{
  const chosen=['C38','C14','C23']
  expect(toggleCareer(chosen,'C21')).toEqual(chosen)
  expect(toggleCareer(toggleCareer(chosen,'C14'),'C21')).toEqual(['C38','C23','C21'])
})

it('uses the ceiling of each tuition range and keeps higher budgets open',()=>{
  expect(tuitionBands.slice(0,6).map(b=>b.ceiling)).toEqual([300,600,900,1200,2000,null])
  const base=newSession()
  const highCost=catalog.find(c=>c.pension_mensual_min_soles_ref>300)!
  const constrained=recommend({...base,budget:300,tuitionBand:'0-300'})
  const open=recommend({...base,budget:null,tuitionBand:'above'})
  expect(constrained.ranked.find(r=>r.career.id===highCost.id)?.costWarning).toBe(true)
  expect(open.ranked.some(r=>r.costWarning)).toBe(false)
})
