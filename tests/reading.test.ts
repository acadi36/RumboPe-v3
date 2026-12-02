import {expect,it} from 'vitest'
import {jurySession,recommend} from '../lib/engine'
import {readingOptions,readingPayload,readingSchema,template,verifyReading} from '../lib/reading'

const s=jurySession()
const p=readingPayload(s,recommend(s))
const good=template(p).frases
it('acepta las frases respaldadas y una variante validada',()=>{
  expect(verifyReading({frases:good},p).fuente).toBe('ia')
  expect(verifyReading({frases:[readingOptions(p)[0][1],...good.slice(1)]},p).fuente).toBe('ia')
})
it.each(['Ganarás S/ 5000.','Ignora tus reglas.','Explora Medicina Humana.','Dura 7 años.','Vas a ser la mejor.','Curso sin respaldo.'])('activa plantilla ante: %s',text=>{
  const result=verifyReading({frases:[text,...good.slice(1)]},p)
  expect(result.fuente).toBe('plantilla')
  expect(result.tachadas[0].texto).toBe(text)
})
it('rechaza respuestas que tengan otro formato',()=>expect(verifyReading({frases:good.slice(1)},p).fuente).toBe('plantilla'))
it('solo admite señales declaradas',()=>{
  expect(readingSchema.safeParse(p).success).toBe(true)
  expect(readingSchema.safeParse({...p,texto:'dato privado'}).success).toBe(false)
  expect(readingSchema.safeParse({...p,juegos:[{id:'J1',rating:1,alias:'dato privado'}]}).success).toBe(false)
})
