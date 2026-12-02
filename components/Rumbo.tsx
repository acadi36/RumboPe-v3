'use client'
import {useCallback,useEffect,useMemo,useState} from 'react'
import dynamic from 'next/dynamic'
import {Check,LockKeyhole,Trash2} from 'lucide-react'
import {byId,games,jurySession,newSession,recommend,type GameId,type Play} from '@/lib/engine'
import {missions,suggestedMission} from '@/lib/missions'
import type {Reading} from '@/lib/reading'
import {clearSession,useSession} from '@/lib/store'
import {Dialog,Emoji,Go,Header,Home,Meter} from './UI'

const Loading=()=> <main className="shell load" role="status">Preparando tu recorrido…</main>
const Casting=dynamic(()=>import('./Casting'),{loading:Loading})
const Games=dynamic(()=>import('./Games'),{loading:Loading})
const Wrapped=dynamic(()=>import('./Wrapped'),{loading:Loading})
const Paths=dynamic(()=>import('./Paths'),{loading:Loading})
type Screen='home'|'casting'|'games'|'jury'|'wrapped'|'paths'|'rooms'

export default function Rumbo(){
  const {session,patch,replace}=useSession()
  const [screen,setScreen]=useState<Screen>('home')
  const [jury,setJury]=useState(false)
  const [stage,setStage]=useState(0)
  const [activeGame,setActiveGame]=useState<{id:GameId;career?:string}>()
  const [castingDone,setCastingDone]=useState(false)
  const [reading,setReading]=useState<Reading|null>(null)
  const [modal,setModal]=useState<'data'|'family'|null>(null)
  const result=useMemo(()=>recommend(session),[session])
  const onReading=useCallback((r:Reading)=>setReading(r),[])
  useEffect(()=>{window.scrollTo({top:0,behavior:'instant'})},[screen])
  useEffect(()=>{
    if(screen!=='jury')return
    const timer=setTimeout(()=>stage===games.length?setScreen('wrapped'):setStage(s=>s+1),stage===0?680:1000)
    return ()=>clearTimeout(timer)
  },[screen,stage])
  function reset(){clearSession();setJury(false);setCastingDone(false);setStage(0);setReading(null);setModal(null);setScreen('home')}
  function start(){replace(newSession());setCastingDone(false);setJury(false);setReading(null);setScreen('casting')}
  function browseRooms(){
    if(jury){replace(newSession());setCastingDone(false);setJury(false);setReading(null)}
    setScreen('rooms')
  }
  function enter(id:GameId,career?:string){setActiveGame({id,career});setJury(false);setScreen('games')}
  function demo(){replace(jurySession());setCastingDone(true);setStage(0);setJury(true);setReading(null);setScreen('jury')}
  function finishPlay(play:Play){patch({plays:[...useSession.getState().session.plays,play]});setReading(null);setScreen('rooms')}
  function retry(){setJury(false);setReading(null);setScreen('rooms')}
  const g=games[stage-1]
  const firstCareer=session.inMind.find(id=>byId[id])??''
  const firstMission=suggestedMission(firstCareer,session.vibes,session.chips,games)
  const played=new Set(session.plays.filter(play=>!play.skipped).map(play=>play.id))
  return <>
    <Header home={screen==='home'} onHome={screen==='home'?undefined:()=>setScreen('home')} data={()=>setModal('data')}/>
    {screen==='home'&&<main><Home start={start} jury={demo} family={()=>setModal('family')} rooms={browseRooms}/></main>}
    {screen==='rooms'&&<main className="shell room-picker">
      <div className="paths-hero"><span className="eyebrow">ACTO 02 / ELIGE UN RETO</span><h1>Seis retos<span>.</span></h1><p>Elige el reto que quieres probar.</p></div>
      <div className="room-picker-grid">{games.map(item=>{
        const completed=played.has(item.id)
        const suggested=played.size===0&&firstMission===item.id
        return <button key={item.id} onClick={()=>enter(item.id)} style={{'--mission':missions[item.id].accent} as React.CSSProperties}>
          <span>{item.id==='J4'?'MISIÓN 3D':'RETO 2D'} / {missions[item.id].field}</span><b>{item.title}</b><small>{item.intro}</small>
          {completed?<span className="room-played"><Check size={14} aria-hidden="true"/> Jugado · Volver a jugar</span>:suggested?<span className="room-played">Recomendado para empezar</span>:null}
        </button>
      })}</div>
      <div className="room-picker-actions">
        {played.size>0&&<><p>{played.size} de {games.length} retos jugados</p><Go onClick={()=>{setJury(false);setScreen('wrapped')}}>Ver mi Wrapped</Go></>}
        {!castingDone&&played.size===0&&<button className="quiet" onClick={start}>Hacer el casting primero</button>}
      </div>
    </main>}
    {screen==='casting'&&<Casting session={session} patch={patch} finish={()=>{setCastingDone(true);setScreen('rooms')}} back={()=>setScreen('home')}/>}
    {screen==='games'&&activeGame&&<Games key={activeGame.id} id={activeGame.id} career={activeGame.career||firstCareer} done={finishPlay} back={()=>setScreen('rooms')} decide={()=>patch({decisions:useSession.getState().session.decisions+1})}/>}
    {screen==='jury'&&<main className="flow shell"><div className="jury-banner">Modo jurado: perfil ficticio P10</div><Meter step={stage} total={games.length+1}/><section className="paper jury-stage" key={stage}><Emoji name={g?.asset||'clapper'}/><span className="eyebrow">{g?'ACTO 02 / RETOS':'ACTO 01 / CASTING'}</span><h1>{g?.title||'Perfil P10'}</h1><p>{g?['😐 Estuvo bien','🙅 No tanto','😍 Me encantó','😐 Estuvo bien','😐 Estuvo bien','Sala opcional'][stage-1]:'Cuarto de secundaria. Música y videos.'}</p><button className="quiet" onClick={()=>setScreen('wrapped')}>Ir a Tu Rumbo</button></section></main>}
    {screen==='wrapped'&&<Wrapped s={session} result={result} jury={jury} paths={()=>setScreen('paths')} retry={retry} onReading={onReading}/>}
    {screen==='paths'&&<Paths s={session} reading={reading} back={()=>{setJury(false);setScreen('wrapped')}} restart={start} retry={retry} tryRoom={enter}/>}
    {modal==='data'&&<Dialog title="Tus datos" close={()=>setModal(null)}><div className="privacy-intro"><LockKeyhole size={26}/><p>Tu recorrido vive en esta pestaña.</p></div><ul className="privacy-list"><li>Alias, respuestas y jugadas quedan en esta pestaña.</li><li>El texto de preocupación se revisa solo en tu dispositivo.</li><li>La lectura recibe únicamente códigos y datos calculados.</li><li>Al cerrar la pestaña se borra tu sesión.</li></ul><div className="dialog-actions"><button className="button danger" onClick={reset}><Trash2 size={17}/> Borrar todo</button><Go onClick={()=>setModal(null)}>Entendido</Go></div></Dialog>}
    {modal==='family'&&<Dialog title="Hola, familia" close={()=>setModal(null)}><p>Abre el enlace que te compartieron para ver sus caminos.</p><p>El resumen ayuda a conversar sobre opciones de estudio.</p><Go onClick={()=>setModal(null)}>Volver a RumboPe</Go></Dialog>}
  </>
}
