export const institutionLabels={publica:'Pública',privada:'Privada',indecisa:'Aún no lo decido'} as const
export type Institution = keyof typeof institutionLabels

export const tuitionBands=[
  {id:'0-300',label:'S/ 0–300',ceiling:300},
  {id:'300-600',label:'S/ 300–600',ceiling:600},
  {id:'600-900',label:'S/ 600–900',ceiling:900},
  {id:'900-1200',label:'S/ 900–1,200',ceiling:1200},
  {id:'1200-2000',label:'S/ 1,200–2,000',ceiling:2000},
  {id:'above',label:'Más de S/ 2,000',ceiling:null},
  {id:'minimum',label:'Lo mínimo posible',ceiling:0},
  {id:'unknown',label:'No sé',ceiling:null}
] as const
export type TuitionBand = (typeof tuitionBands)[number]['id']

export function toggleCareer(selected:readonly string[],id:string){
  if(selected.includes(id))return selected.filter(career=>career!==id)
  return selected.length<3?[...selected,id]:[...selected]
}
