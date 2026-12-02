import {useCallback,useEffect,useRef,useState} from 'react'
import {ArrowRight,BookOpen,Lightbulb,Zap} from 'lucide-react'

const intros=[
  'Imagina un camino de ida y vuelta. La fuente empuja la corriente por ese camino. Si hay un corte, la corriente no pasa.',
  'Piensa en una lámpara: un cable lleva la corriente desde la fuente y otro la devuelve. Tiene que existir un recorrido completo.',
  'La fuente pone la energía y la lámpara la usa. Cuando cierras el camino de ida y vuelta, puedes encenderla.'
]
type ModelSession={prompt:(input:string,options:{signal:AbortSignal})=>Promise<string>;destroy:()=>void}
const languageOptions={expectedInputs:[{type:'text' as const,languages:['es']}],expectedOutputs:[{type:'text' as const,languages:['es']}]}
type PromptModel={availability:(options:typeof languageOptions)=>Promise<string>;create:(options:typeof languageOptions&{signal:AbortSignal})=>Promise<ModelSession>}
const model=()=> (window as Window & {LanguageModel?:PromptModel}).LanguageModel

export default function CircuitGuide({start}:{start:()=>void}){
  const [closed,setClosed]=useState(false)
  const [tried,setTried]=useState(false)
  const [intro,setIntro]=useState(0)
  const [live,setLive]=useState(false)
  const [available,setAvailable]=useState(false)
  const [pending,setPending]=useState(false)
  const controller=useRef<AbortController|null>(null)
  const explain=useCallback(async()=>{
    const browserModel=model()
    if(!browserModel)return
    controller.current?.abort()
    const request=new AbortController()
    controller.current=request
    setPending(true)
    const timeout=setTimeout(()=>request.abort(),5500)
    let session:ModelSession|undefined
    try{
      session=await browserModel.create({...languageOptions,signal:request.signal})
      const answer=(await session.prompt('Escoge la explicación más fácil para un escolar de 15 años que nunca vio un circuito. Responde solo con el número 1, 2 o 3. '+intros.map((text,i)=>`${i+1}. ${text}`).join('\n'),{signal:request.signal})).trim()
      if(!request.signal.aborted&&/^[123]$/.test(answer)){setIntro(Number(answer)-1);setLive(true)}
    }catch{/* The reviewed guide is already on screen. */}
    finally{clearTimeout(timeout);session?.destroy();if(controller.current===request)setPending(false)}
  },[])
  useEffect(()=>{
    let active=true
    void model()?.availability(languageOptions).then(value=>{
      if(active&&value==='available'){setAvailable(true);void explain()}
    }).catch(()=>{})
    return ()=>{active=false;controller.current?.abort();controller.current=null}
  },[explain])
  return <div className="circuit-guide">
    <div className="micro-round"><span><BookOpen size={14}/> GUÍA INTERACTIVA</span>{live&&<span>IA DEL DISPOSITIVO</span>}</div>
    <h2>¿Cómo llega la corriente?</h2>
    <div className="guide-intro" aria-live="polite">{intros[intro].split(/(?<=\.) /).map(line=><p key={line}>{line}</p>)}</div>
    <div className={'guide-demo '+(closed?'powered':'')}>
      <Zap size={23} aria-hidden/><span className="guide-wire"/>
      <button type="button" aria-pressed={closed} onClick={()=>{setClosed(!closed);setTried(true)}}>{closed?'Abrir interruptor':'Cerrar interruptor'}</button>
      <span className="guide-wire"/><Lightbulb size={24} aria-hidden/>
    </div>
    <p className="guide-result" role="status">{closed?'Camino completo. ¡La lámpara se enciende!':tried?'Camino cortado. La lámpara se apaga.':'Toca el interruptor para probar.'}</p>
    <p><strong>Fuente</strong> = batería. <strong>Carga</strong> = lo que usa la energía.</p>
    <div className="sim-actions">
      <button type="button" className="sim-primary" onClick={start}>Ir al tablero <ArrowRight size={16}/></button>
      {available&&!live&&<button type="button" className="sim-quiet" disabled={pending} onClick={explain}>{pending?'Consultando la guía…':'Consultar IA del dispositivo'}</button>}
    </div>
  </div>
}
