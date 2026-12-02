import {expect,it} from 'vitest'
import {catalog} from '../lib/engine'
import {careerAreas,searchCareers} from '../lib/career-areas'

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
