import {byId,roles,visuals,roleIds,type Result,type Session} from './engine'
import {z} from 'zod'
const id=z.string().regex(/^C(0[1-9]|[1-3]\d|40)$/)
const familySchema=z.strictObject({v:z.literal(1),r:z.enum(roleIds),c:z.array(z.strictObject({id,twin:id.optional()})).length(3).refine(items=>new Set(items.map(x=>x.id)).size===3&&items.every(x=>!x.twin||byId[x.id].tipo!==byId[x.twin].tipo)),a:z.string().max(20).optional(),low:z.boolean()})
export type FamilyPayload=z.infer<typeof familySchema>
export function familyURL(s:Session,r:Result,alias=false){
  const data:FamilyPayload={v:1,r:r.build[0][0],c:r.top.map(x=>({id:x.career.id,twin:r.twin(x.career)?.id})),low:r.confidence==='baja',...(alias&&s.alias.trim()?{a:s.alias.trim()}:{})}
  const bytes=new TextEncoder().encode(JSON.stringify(data))
  const text=btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
  return new URL('/familia#'+text,location.origin).href
}
export function parseFamily(hash:string){
  try{
    if(!/^#[\w-]{1,1024}$/.test(hash))return null
    const raw=atob(hash.slice(1).replaceAll('-','+').replaceAll('_','/'))
    const parsed=familySchema.safeParse(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(raw,c=>c.charCodeAt(0)))))
    return parsed.success?parsed.data:null
  }catch{return null}
}
function wrap(ctx:CanvasRenderingContext2D,text:string,x:number,y:number,width:number,leading:number){
  let line=''
  for(const word of text.split(' ')){
    const next=line?line+' '+word:word
    if(line&&ctx.measureText(next).width>width){ctx.fillText(line,x,y);y+=leading;line=word}
    else line=next
  }
  ctx.fillText(line,x,y)
  return y+leading
}
export async function makeShare(s:Session,r:Result,alias:boolean){
  await document.fonts.ready
  const canvas=document.createElement('canvas')
  canvas.width=1080;canvas.height=1920
  const ctx=canvas.getContext('2d')
  if(!ctx)throw new Error('Canvas no disponible')
  const role=r.build[0][0]
  const accent=visuals[role].color
  ctx.fillStyle=accent;ctx.fillRect(0,0,1080,1920)
  ctx.strokeStyle='#211d19';ctx.globalAlpha=.2;ctx.lineWidth=11
  for(let i=1;i<13;i++){ctx.beginPath();ctx.arc(1000,450,i*48,0,Math.PI*2);ctx.stroke()}
  ctx.globalAlpha=1;ctx.fillStyle='#211d19'
  ctx.font='700 42px "Space Grotesk", sans-serif';ctx.fillText('RumboPe.  /  2026',88,135)
  ctx.font='700 125px "Space Grotesk", sans-serif';ctx.fillText('Mi rumbo.',80,340)
  ctx.font='700 80px "Space Grotesk", sans-serif';ctx.fillText(roles[role].nombre,84,465)
  if(alias&&s.alias.trim()){ctx.font='600 34px Inter,sans-serif';ctx.fillText(s.alias.trim(),88,540)}
  ctx.font='700 31px Inter,sans-serif';ctx.fillText('LO QUE ME PRENDIÓ',88,650)
  r.rankedRoles.slice(0,5).forEach((item,i)=>{
    const y=729+i*72
    ctx.font='600 39px "Space Grotesk", sans-serif';ctx.fillText(`${i+1}.  ${roles[item].stat}`,88,y)
    ctx.fillRect(560,y-25,Math.max(25,r.affinity[item]*395),23)
  })
  ctx.fillStyle='#211d19';ctx.fillRect(0,1098,1080,822)
  ctx.fillStyle=accent;ctx.font='700 31px Inter,sans-serif';ctx.fillText('TRES CAMINOS PARA EXPLORAR',88,1191)
  let y=1270
  r.top.forEach((item,i)=>{
    const name=i===0&&r.confidence==='baja'?'Mi #1 aún se está definiendo':item.career.nombre
    ctx.fillStyle='#fff3de';ctx.font='700 52px "Space Grotesk", sans-serif';y=wrap(ctx,`${i+1}.  ${name}`,88,y,914,61)+40
  })
  ctx.fillStyle=accent;ctx.font='600 32px Inter,sans-serif';ctx.fillText('Mi build de hoy puede cambiar.',88,1810)
  return new Promise<File>((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(new File([blob],'mi-rumbo.png',{type:'image/png'})):reject(new Error('No se generó la imagen')),'image/png'))
}
export function saveImage(file:File){
  const url=URL.createObjectURL(file)
  const link=document.createElement('a');link.href=url;link.download=file.name;link.click()
  setTimeout(()=>URL.revokeObjectURL(url),30000)
}
