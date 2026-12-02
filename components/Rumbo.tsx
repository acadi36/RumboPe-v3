'use client'
import {useCallback,useEffect,useMemo,useState} from 'react'
import dynamic from 'next/dynamic'
import {LockKeyhole,Trash2} from 'lucide-react'
import {games,jurySession,newSession,recommend,type GameId,type Play} from '@/lib/engine'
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
const all=games.map(g=>g.id)

export default function Rumbo(){
  const {session,patch,replace}=useSession()
  const [screen,setScreen]=useState<Screen>('home')
  const [jury,setJury]=useState(false)
  const [stage,setStage]=useState(0)
  const [gameList,setGameList]=useState<GameId[]>(all)
  const [direct,setDirect]=useState(false)
  const [careerRoom,setCareerRoom]=useState('')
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
  function reset(){clearSession();setJury(false);setDirect(false);setStage(0);setGameList(all);setReading(null);setModal(null);setScreen('home')}
  function start(){setDirect(false);replace(newSession());setGameList(all);setJury(false);setReading(null);setScreen('casting')}
  function enter(first?:GameId){
    setCareerRoom('');setGameList(first?[first,...all.filter(id=>id!==first)]:all);setScreen('games')
  }
  function demo(){setDirect(false);replace(jurySession());setStage(0);setJury(true);setReading(null);setScreen('jury')}
  function finishPlay(play:Play,last:boolean){patch({plays:[...useSession.getState().session.plays,play]});if(last)setScreen(careerRoom?'paths':'wrapped')}
  function retry(){
    setCareerRoom('')
    const next=[...games].sort((a,b)=>(result.played.find(x=>x.id===a.id)?.rating??-1)-(result.played.find(x=>x.id===b.id)?.rating??-1)).slice(0,2)
    setGameList(next.map(g=>g.id));setReading(null);setJury(false);setScreen('games')
  }
  const g=games[stage-1]
  return <>
    <Header home={screen==='home'} onHome={screen==='home'?undefined:()=>setScreen('home')} data={()=>setModal('data')}/>
    {screen==='home'&&<main><Home start={start} jury={demo} family={()=>setModal('family')} rooms={()=>setScreen('rooms')}/></main>}
    {screen==='rooms'&&<main className="shell room-picker"><div className="paths-hero"><span className="eyebrow">ACTO 02 / ENTRA A LA SALA</span><h1>Seis retos<span>.</span></h1><p>Elige dónde empezar. Puedes saltar cuando quieras.</p></div><div className="room-picker-grid">{games.map(item=><button key={item.id} onClick={()=>{replace(newSession());setDirect(true);setJury(false);setReading(null);enter(item.id)}} style={{'--mission':missions[item.id].accent} as React.CSSProperties}><span>{item.id==='J4'?'MISIÓN 3D':'RETO 2D'} / {missions[item.id].field}</span><b>{item.title}</b><small>{item.intro}</small></button>)}</div><button className="quiet" onClick={start}>Hacer el casting primero</button></main>}
    {screen==='casting'&&<Casting session={session} patch={patch} finish={()=>enter(suggestedMission(session.inMind,session.vibes,session.chips,games))} back={()=>setScreen('home')}/>}
    {screen==='games'&&<Games playlist={gameList} career={careerRoom||session.inMind} explainStart={!direct&&!careerRoom&&gameList.length===all.length&&Boolean(suggestedMission(session.inMind,session.vibes,session.chips,games))} done={finishPlay} finish={()=>setScreen(careerRoom?'paths':'wrapped')} back={()=>setScreen(careerRoom?'paths':gameList.length===2?'wrapped':direct?'rooms':'casting')} decide={()=>patch({decisions:useSession.getState().session.decisions+1})}/>}
    {screen==='jury'&&<main className="flow shell"><div className="jury-banner">Modo jurado: perfil ficticio P10</div><Meter step={stage} total={games.length+1}/><section className="paper jury-stage" key={stage}><Emoji name={g?.asset||'clapper'}/><span className="eyebrow">{g?'ACTO 02 / RETOS':'ACTO 01 / CASTING'}</span><h1>{g?.title||'Perfil P10'}</h1><p>{g?['😐 Estuvo bien','🙅 No tanto','😍 Me encantó','😐 Estuvo bien','😐 Estuvo bien','Sala opcional'][stage-1]:'Cuarto de secundaria. Música y videos.'}</p><button className="quiet" onClick={()=>setScreen('wrapped')}>Ir a Tu Rumbo</button></section></main>}
    {screen==='wrapped'&&<Wrapped s={session} result={result} jury={jury} paths={()=>setScreen('paths')} retry={retry} onReading={onReading}/>}
    {screen==='paths'&&<Paths s={session} reading={reading} back={()=>{setJury(false);setScreen('wrapped')}} restart={start} retry={retry} tryRoom={(id,career)=>{setCareerRoom(career);setJury(false);setGameList([id]);setScreen('games')}}/>}
    {modal==='data'&&<Dialog title="Tus datos" close={()=>setModal(null)}><div className="privacy-intro"><LockKeyhole size={26}/><p>Tu recorrido vive en esta pestaña.</p></div><ul className="privacy-list"><li>Alias, respuestas y jugadas quedan en esta pestaña.</li><li>El texto de preocupación se revisa solo en tu dispositivo.</li><li>La lectura recibe únicamente códigos y datos calculados.</li><li>Al cerrar la pestaña se borra tu sesión.</li></ul><div className="dialog-actions"><button className="button danger" onClick={reset}><Trash2 size={17}/> Borrar todo</button><Go onClick={()=>setModal(null)}>Entendido</Go></div></Dialog>}
    {modal==='family'&&<Dialog title="Hola, familia" close={()=>setModal(null)}><p>Abre el enlace que te compartieron para ver sus caminos.</p><p>El resumen ayuda a conversar sobre opciones de estudio.</p><Go onClick={()=>setModal(null)}>Volver a RumboPe</Go></Dialog>}
  </>
}
