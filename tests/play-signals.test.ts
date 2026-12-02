import {expect,it} from 'vitest'
import {newSession,recommend,type Session} from '../lib/engine'
import {frictionSummary,skillSummary} from '../lib/play-signals'

it('shows evidence of practice without scoring it or counting skips and duplicates',()=>{
  const base=newSession()
  const plays:Session['plays']=[{id:'J1',rating:1,conduct:.5,actions:['dataCompare','dataCompare','careAsk']},{id:'J2',rating:0,conduct:.5,skipped:true,actions:['beamTradeoff'],friction:'Tener poco margen de prueba'},{id:'J6',rating:.5,conduct:.5,actions:['careRelay'],friction:'Coordinar con otras personas'}]
  const s={...base,plays}
  expect(skillSummary(s)).toEqual([['Pensamiento crítico',['dataCompare']],['Comunicación',['careRelay']]])
  expect(frictionSummary(s)).toEqual(['Coordinar con otras personas'])
  const plain=recommend({...base,plays:plays.map(({actions,friction,...play})=>play)})
  const observed=recommend(s)
  expect(observed.top.map(r=>r.score)).toEqual(plain.top.map(r=>r.score))
  expect(observed.ranked.find(r=>r.career.id==='C02')?.observed).toContain('Contrastaste el pico de tráfico con el registro de eventos.')
})
