import {catalog} from './engine'

export const careerAreas=[
  {id:'tech',name:'Tecnología y datos',ids:['C01','C02','C03','C04','C27','C28','C29','C30']},
  {id:'industry',name:'Ingeniería e industria',ids:['C05','C06','C07','C08','C09','C10','C31','C32','C33']},
  {id:'health',name:'Salud',ids:['C11','C12','C13','C14','C15','C34']},
  {id:'business',name:'Negocios y economía',ids:['C16','C17','C18','C19','C20','C36','C37','C38']},
  {id:'society',name:'Sociedad y educación',ids:['C21','C22','C23','C24']},
  {id:'arts',name:'Arte, diseño y servicios',ids:['C25','C26','C35','C39','C40']}
] as const
export type CareerArea = typeof careerAreas[number]

const fold=(value:string)=>value.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()

export function searchCareers(query:string){
  const terms=fold(query).replace(/\bing\.?\b/g,'ingenieria').match(/[a-z0-9]+/g)||[]
  if(!terms.length)return []
  return catalog.filter(c=>{
    const name=fold(c.nombre)
    return terms.every(term=>name.includes(term))
  })
}
