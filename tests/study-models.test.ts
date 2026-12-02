import {expect,it} from 'vitest'
import {posterContrast} from '../lib/study-models'

it('computes the contrast of identical colors and opposite luminances',()=>{
  expect(posterContrast('#f5d8ab','#f5d8ab')).toBe(1)
  expect(posterContrast('#000000','#ffffff')).toBe(21)
})
