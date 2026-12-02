import {readingSchema, readingOptions, template, verifyReading} from '@/lib/reading'
export const runtime='nodejs'
const attempts=new Map<string,{count:number;until:number}>()
const limit=10
const minute=60_000

function limited(key:string){
  const now=Date.now()
  for(const [k,v] of attempts)if(v.until<=now)attempts.delete(k)
  const current=attempts.get(key)
  if(current){current.count++;return current.count>limit}
  if(attempts.size>=10_000)return true
  attempts.set(key,{count:1,until:now+minute})
  return false
}
export async function POST(req:Request){
  if(req.headers.get('origin')!==new URL(req.url).origin||req.headers.get('sec-fetch-site')==='cross-site')return Response.json({error:'Origen inválido'},{status:403})
  if(limited(req.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim()||'local'))return Response.json({error:'Límite de solicitudes'},{status:429})
  if(!req.headers.get('content-type')?.startsWith('application/json'))return Response.json({error:'Se requiere JSON'},{status:400})
  let body:unknown
  try{
    const reader=req.body?.getReader()
    if(!reader)throw new Error()
    const decoder=new TextDecoder('utf-8',{fatal:true})
    let total=0
    let raw=''
    while(true){
      const {done,value}=await reader.read()
      if(done)break
      total+=value.byteLength
      if(total>4096){await reader.cancel();return Response.json({error:'Cuerpo demasiado grande'},{status:413})}
      raw+=decoder.decode(value,{stream:true})
    }
    body=JSON.parse(raw+decoder.decode())
  }catch{return Response.json({error:'JSON inválido'},{status:400})}
  const result=readingSchema.safeParse(body)
  if(!result.success)return Response.json({error:'Datos fuera del esquema'},{status:400})
  const p=result.data
  const fallback=template(p)
  const key=process.env.GEMINI_API_KEY
  const model=process.env.GEMINI_MODEL
  if(!key||!model||!/^[a-zA-Z0-9._-]+$/.test(model))return Response.json(fallback,{headers:{'Cache-Control':'no-store'}})
  try{
    const options=readingOptions(p)
    const run=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,{
      method:'POST',headers:{'content-type':'application/json','x-goog-api-key':key},cache:'no-store',signal:AbortSignal.timeout(6000),
      body:JSON.stringify({systemInstruction:{parts:[{text:'Edita una lectura vocacional breve en español peruano. Elige una frase literal de cada grupo, en el mismo orden. Prioriza una lectura natural. No reescribas ni agregues datos. Responde JSON con la clave frases.'}]},contents:[{parts:[{text:JSON.stringify({grupos:options})}]}],generationConfig:{responseMimeType:'application/json',maxOutputTokens:450,temperature:.25}})
    })
    if(!run.ok)throw new Error()
    const response=await run.json()
    const value=JSON.parse(response.candidates?.[0]?.content?.parts?.map((part:{text?:string})=>part.text||'').join('')||'')
    return Response.json(verifyReading(value,p),{headers:{'Cache-Control':'no-store'}})
  }catch{return Response.json({...fallback,tachadas:[{texto:'Respuesta no disponible',motivo:'No se pudo verificar a tiempo.'}]},{headers:{'Cache-Control':'no-store'}})}
}
