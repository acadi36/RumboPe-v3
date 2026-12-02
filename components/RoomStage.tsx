'use client'
import {useEffect,useRef,useState} from 'react'
import * as THREE from 'three'
import {ArrowDown,ArrowLeft,ArrowRight,ArrowUp,Compass,Focus,LocateFixed,ScanLine} from 'lucide-react'
import {missions,type Station} from '@/lib/missions'
import {buildRoom,roomWalkBounds,roomWalkAreas} from '@/lib/room-world'
import type {GameId} from '@/lib/engine'
import {accessPoint,nearStation,stepWalk,yawTo,type Pose} from '@/lib/walker'

type Key='forward'|'back'|'left'|'right'|'turnLeft'|'turnRight'
const inputs:Record<string,Key>={w:'forward',arrowup:'forward',s:'back',arrowdown:'back',a:'left',d:'right',arrowleft:'turnLeft',arrowright:'turnRight',q:'turnLeft',e:'turnRight'}
const initial:Pose={x:0,z:2.50,yaw:0,pitch:0}
const pivots=[
  {key:'forward',label:'Avanzar',Icon:ArrowUp},{key:'left',label:'Mover a la izquierda',Icon:ArrowLeft},
  {key:'back',label:'Retroceder',Icon:ArrowDown},{key:'right',label:'Mover a la derecha',Icon:ArrowRight}
] as const
const blank=()=>{}

function makePreviewSign(){
  const canvas=document.createElement('canvas')
  canvas.width=512;canvas.height=256
  const ctx=canvas.getContext('2d')!
  const texture=new THREE.CanvasTexture(canvas)
  texture.colorSpace=THREE.SRGBColorSpace
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(.98,.49),new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide}))
  mesh.position.set(-3.58,1.54,.32)
  let last=''
  return {mesh,write:(phase:string)=>{
    mesh.visible=phase==='date'||phase==='arrow'
    if(!mesh.visible||phase===last)return
    last=phase
    ctx.fillStyle='#e7bff1'
    ctx.fillRect(0,0,512,256)
    ctx.fillStyle='#362137'
    ctx.font='700 34px sans-serif'
    ctx.fillText('MUESTRA ABIERTA',30,51)
    ctx.font=phase==='arrow'?'800 116px sans-serif':'800 95px sans-serif'
    ctx.fillText(phase==='arrow'?'↗ ENTRADA':'18 JUN',26,164,456)
    ctx.font='700 38px sans-serif'
    ctx.fillText(phase==='arrow'?'18 JUN · 19:00':'ACCESO LATERAL ↗',30,221)
    texture.needsUpdate=true
  }}
}
type FieldItem={id:string;label:string}
type Props={id:GameId;target:Station;active:boolean;assisted:boolean;progress:number;effect:string;objects:FieldItem[];picked:string[];take:(id:string)=>void;open:()=>void}
export default function RoomStage({id,target,active,assisted,progress,effect,objects,picked,take,open}:Props){
  const host=useRef<HTMLDivElement>(null)
  const root=useRef<HTMLDivElement>(null)
  const marker=useRef<HTMLDivElement>(null)
  const direction=useRef<HTMLSpanElement>(null)
  const items=useRef<HTMLDivElement>(null)
  const current=useRef({point:target.point,active,progress,effect,objects,picked,open})
  const held=useRef(new Set<Key>())
  const drag=useRef<{x:number;y:number;id:number}|null>(null)
  const actions=useRef<{draw:()=>void;look:(x:number,y:number)=>void;step:(key:Key)=>void;approach:()=>void;use:()=>void}>({draw:blank,look:blank,step:blank,approach:blank,use:blank})
  const [status,setStatus]=useState<'starting'|'pov'|'fixed'>('starting')
  const [near,setNear]=useState(false)
  const [map,setMap]=useState(false)
  const miss=missions[id]
  useEffect(()=>{
    current.current={point:target.point,active,open,progress,effect,objects,picked}
    if(!active)held.current.clear()
    actions.current.draw()
  },[target.point,progress,active,open,effect,objects,picked])

  useEffect(()=>{
    const node=host.current
    const wrapper=root.current
    if(!node||!wrapper)return
    let context:WebGL2RenderingContext|null=null
    let renderer:THREE.WebGLRenderer
    const canvas=document.createElement('canvas')
    try{
      context=canvas.getContext('webgl2',{antialias:false,powerPreference:'high-performance'})
      if(!context){setStatus('fixed');return}
      renderer=new THREE.WebGLRenderer({canvas,context,antialias:false})
    }catch{setStatus('fixed');return}
    const scene=buildRoom(id)
    const camera=new THREE.PerspectiveCamera(63,1,.08,32)
    camera.rotation.order='YXZ'
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<650?1.12:1.35))
    renderer.shadowMap.enabled=true
    renderer.shadowMap.type=THREE.PCFShadowMap
    renderer.shadowMap.autoUpdate=false
    renderer.shadowMap.needsUpdate=true
    renderer.toneMapping=THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure=1.14
    canvas.setAttribute('aria-hidden','true')
    node.append(canvas)
    const fieldFill=new THREE.PointLight(0xffd4a2,6,5,2)
    scene.add(fieldFill)
    const objects3D=Array.from({length:4},(_,i)=>{
      const forms={
        J1:new THREE.CylinderGeometry(.075,.075,.2,12),J2:new THREE.BoxGeometry(.11,.10,.115),
        J3:new THREE.BoxGeometry(.18,.023,.12),J4:new THREE.BoxGeometry(.155,.13,.13),
        J5:new THREE.BoxGeometry(.16,.023,.11),J6:new THREE.BoxGeometry(.15,.026,.11)
      }
      const hue=[0xfce3ae,0x98f5d8,0xb1c6ff,0xf7b58a][i]
      const token=new THREE.Mesh(forms[id],new THREE.MeshStandardMaterial({color:hue,emissive:hue,emissiveIntensity:.26,roughness:.42}))
      for(const other of Object.entries(forms))if(other[0]!==id)other[1].dispose()
      scene.add(token)
      return token
    })
    const sign=id==='J3'?makePreviewSign():null
    if(sign)scene.add(sign.mesh)
    const obstacles=roomWalkAreas[id]
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
    const vector=new THREE.Vector3()
    const facing=new THREE.Vector3()
    const sense=new THREE.Vector3()
    let pose={...initial}
    let lastNear=false
    let frame=0
    let previous=0
    let motion=0
    function draw(){
      if(!node||!wrapper)return
      const objective=current.current
      camera.position.set(pose.x,1.56+(reduced?0:Math.sin(motion*12)*.018),pose.z)
      camera.rotation.set(pose.pitch,pose.yaw,0,'YXZ')
      camera.updateMatrixWorld(true)
      const [x,y,z]=objective.point
      facing.set(-Math.sin(pose.yaw),0,-Math.cos(pose.yaw))
      sense.set(x-pose.x,0,z-pose.z)
      const front=facing.dot(sense)>0
      const p=vector.set(x,y+.18,z).project(camera)
      const dist=Math.hypot(x-pose.x,z-pose.z)
      const nextNear=nearStation(pose,objective.point)
      const delta=Math.atan2(Math.sin(yawTo(pose,objective.point)-pose.yaw),Math.cos(yawTo(pose,objective.point)-pose.yaw))
      const onScreen=front&&Math.abs(p.x)<=1&&Math.abs(p.y)<=1
      if(marker.current){
        marker.current.style.left=onScreen?`${Math.max(10,Math.min(90,(p.x*.5+.5)*100))}%`:delta>0?'9%':'91%'
        marker.current.style.top=onScreen?`${Math.max(28,Math.min(68,(.5-p.y*.5)*100-7))}%`:'48%'
        marker.current.style.setProperty('--arrow-angle',onScreen?'180deg':delta>0?'-90deg':'90deg')
        marker.current.hidden=!objective.active||nextNear
      }
      wrapper.dataset.guide=nextNear?'arrived':Math.abs(delta)<.38?'forward':delta>0?'left':'right'
      wrapper.dataset.position=`${pose.x.toFixed(2)},${pose.z.toFixed(2)}`
      wrapper.dataset.yaw=pose.yaw.toFixed(2)
      if(nextNear!==lastNear){setNear(nextNear);lastNear=nextNear}
      const nextItem=objective.objects.find(item=>!objective.picked.includes(item.id))
      objects3D.forEach((mesh,i)=>{
        const item=objective.objects[i]
        const visible=objective.active&&item!==undefined&&!objective.picked.includes(item.id)
        mesh.visible=visible
        const label=items.current?.children[i] as HTMLElement|undefined
        const offset=(i-(objective.objects.length-1)/2)*.52
        mesh.position.set(x+offset,Math.min(1.23,y-.16),z+.43+(i%2)*.07)
        if(!label)return
        const itemView=vector.copy(mesh.position).add(new THREE.Vector3(0,.11,0)).project(camera)
        sense.set(mesh.position.x-pose.x,0,mesh.position.z-pose.z)
        label.hidden=!visible||!nextNear||facing.dot(sense)<=0||Math.abs(itemView.x)>.91||Math.abs(itemView.y)>.83
        label.dataset.next=String(item?.id===nextItem?.id)
        label.style.left=`${(itemView.x*.5+.5)*100}%`
        label.style.setProperty('--item-y',`${(.5-itemView.y*.5)*100}%`)
      })
      if(direction.current){
        const turn=dist<1.82?'Aquí':Math.abs(delta)<.49?'De frente':Math.abs(delta)>2.55?'Detrás':delta>0?'A tu izquierda':'A tu derecha'
        direction.current.textContent=`${turn} · ${dist.toFixed(1)} m`
      }
      if(sign)sign.write(objective.effect)
      fieldFill.position.set(x,y+.65,z+.2)
      const alert=objective.effect==='peak'
      const steady=['stable','staged','verified'].includes(objective.effect)
      fieldFill.color.set(alert?0xff8b4d:steady?0x89ffcb:0xffd4a2)
      fieldFill.intensity=(alert?29:steady?22:8)+objective.progress*1.2
      renderer.render(scene,camera)
    }
    function resize(){
      if(!node)return
      const {clientWidth:w,clientHeight:h}=node
      if(!w||!h)return
      renderer.setSize(w,h,false)
      camera.aspect=w/h
      camera.fov=w<640?67:61
      camera.updateProjectionMatrix()
      draw()
    }
    function tick(now:number){
      frame=0
      const d=previous===0?.018:Math.min(.05,(now-previous)/1000)
      previous=now
      if(!current.current.active||!held.current.size){previous=0;return}
      const keys=held.current
      const horizontal=Number(keys.has('right'))-Number(keys.has('left'))
      const forward=Number(keys.has('forward'))-Number(keys.has('back'))
      pose.yaw+=(Number(keys.has('turnLeft'))-Number(keys.has('turnRight')))*1.65*d
      const next=stepWalk(pose,{side:horizontal,forward},d*2.24,roomWalkBounds,obstacles)
      motion+=Math.hypot(next.x-pose.x,next.z-pose.z)
      pose=next
      draw()
      frame=requestAnimationFrame(tick)
    }
    const startLoop=()=>{if(!frame)frame=requestAnimationFrame(tick)}
    const updateKeys=(key:Key,on:boolean)=>{if(on){held.current.add(key);startLoop()}else held.current.delete(key)}
    const isGameplayFocus=(e:KeyboardEvent)=>!(e.target instanceof HTMLElement&&e.target.closest('input,textarea,select,button,a,dialog'))
    function keyDown(e:KeyboardEvent){
      if(!current.current.active||!isGameplayFocus(e)||e.altKey||e.ctrlKey||e.metaKey)return
      const key=e.key.toLowerCase()
      if(key==='f'){if(!e.repeat)actions.current.use();e.preventDefault();return}
      if(inputs[key]){e.preventDefault();updateKeys(inputs[key],true)}
    }
    function keyUp(e:KeyboardEvent){const key=inputs[e.key.toLowerCase()];if(key)updateKeys(key,false)}
    function clear(){held.current.clear()}
    const stopPointer=()=>{drag.current=null}
    const obs=new ResizeObserver(resize)
    obs.observe(node)
    actions.current={
      draw,
      look:(dx,dy)=>{pose.yaw-=dx*.0060;pose.pitch=Math.min(.73,Math.max(-.76,pose.pitch-dy*.0047));draw()},
      step:key=>{
        if(key==='turnLeft'||key==='turnRight'){pose.yaw+=(key==='turnLeft'?1:-1)*.32;draw();return}
        pose=stepWalk(pose,{forward:key==='forward'?1:key==='back'?-1:0,side:key==='right'?1:key==='left'?-1:0},.42,roomWalkBounds,obstacles)
        if(held.current.size)startLoop()
        draw()
      },
      approach:()=>{
        const p=accessPoint(current.current.point,roomWalkBounds,obstacles)
        if(p){pose={...p,yaw:yawTo(p,current.current.point),pitch:0};draw()}
      },
      use:()=>{if(current.current.active&&nearStation(pose,current.current.point))current.current.open()}
    }
    const lost=(e:Event)=>{e.preventDefault();clear();setStatus('fixed')}
    const restored=()=>{resize();setStatus('pov')}
    canvas.addEventListener('webglcontextlost',lost)
    canvas.addEventListener('webglcontextrestored',restored)
    window.addEventListener('keydown',keyDown)
    window.addEventListener('keyup',keyUp)
    window.addEventListener('blur',clear)
    window.addEventListener('pointerup',stopPointer)
    resize()
    setStatus('pov')
    return ()=>{
      obs.disconnect()
      cancelAnimationFrame(frame)
      clear()
      stopPointer()
      actions.current={draw:blank,look:blank,step:blank,approach:blank,use:blank}
      window.removeEventListener('keydown',keyDown);window.removeEventListener('keyup',keyUp)
      window.removeEventListener('blur',clear);window.removeEventListener('pointerup',stopPointer)
      canvas.removeEventListener('webglcontextlost',lost);canvas.removeEventListener('webglcontextrestored',restored)
      const disposed=new Set<THREE.Material>()
      scene.traverse(item=>{
        if(!(item instanceof THREE.Mesh))return
        item.geometry.dispose()
        const mats:THREE.Material[]=Array.isArray(item.material)?item.material:[item.material]
        for(const mat of mats)if(!disposed.has(mat)){
          disposed.add(mat)
          if('map' in mat&&mat.map instanceof THREE.Texture)mat.map.dispose()
          mat.dispose()
        }
      })
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    }
  },[id])

  const live=status==='pov'
  useEffect(()=>{
    if(live&&active){host.current?.focus({preventScroll:true});actions.current.draw()}
  },[live,active])
  function press(key:Key){
    if(!active)return
    held.current.add(key)
    actions.current.step(key)
  }
  function release(key:Key){held.current.delete(key)}
  const nextItem=objects.find(item=>!picked.includes(item.id))
  const guide=assisted||status==='fixed'?`Abre ${target.label} para seguir.`:near?(nextItem?`Recoge ${nextItem.label} o toca Interactuar.`:'Toca Interactuar para revisar la estación.'):`Sigue la flecha hacia ${target.label}.`
  return <>{active&&<div className="pov-guide"><div><LocateFixed size={19} aria-hidden="true"/><p role="status">{status==='starting'?'Preparando la sala…':guide}</p></div>
    {live&&!near&&!assisted&&<button className="sim-quiet" type="button" onClick={()=>actions.current.approach()}>Acercarme con ayuda</button>}
  </div>}
  <div ref={root} className="room-stage pov-stage" data-render={live?'webgl':status==='starting'?'cargando':'imagen'} style={{backgroundImage:`url(/rooms/${id.toLowerCase()}.webp)`}} aria-label={miss.space}>
    <div ref={host} className="room-canvas" tabIndex={live?0:undefined} aria-label="Vista en primera persona" style={{visibility:live?'visible':'hidden'}}
      onPointerDown={e=>{if(!live||!active||e.button!==0)return;e.currentTarget.focus({preventScroll:true});e.currentTarget.setPointerCapture(e.pointerId);drag.current={x:e.clientX,y:e.clientY,id:e.pointerId}}}
      onPointerMove={e=>{const p=drag.current;if(!p||p.id!==e.pointerId)return;actions.current.look(e.clientX-p.x,e.clientY-p.y);drag.current={x:e.clientX,y:e.clientY,id:e.pointerId}}}
      onPointerUp={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null}}/>
    <div className="room-shade"/>
    <div className="room-inside"><span><ScanLine size={14}/> {miss.space}</span><span>{live?'PRIMERA PERSONA':status==='starting'?'CARGANDO':'MODO SIN MOVIMIENTO'}</span></div>
    <div className="pov-objective"><span><LocateFixed size={15}/> {target.label}</span><span ref={direction}>{live?'Busca la estación':'Usa el acceso de abajo'}</span></div>
    {live&&<><div className="pov-marker" ref={marker} aria-hidden="true"><ArrowUp size={22}/></div><span className="pov-reticle" aria-hidden="true">+</span></>}
    {live&&<div ref={items} className="pov-items">{objects.map(item=><button key={item.id} hidden onClick={()=>take(item.id)} aria-label={'Recoger '+item.label}><span aria-hidden="true">+</span>{item.label}</button>)}</div>}
    {live&&active&&<><div className="pov-pad"  aria-label="Moverse">
      {pivots.map(({key,label,Icon})=><button key={key} className={key} aria-label={label} onPointerDown={e=>{e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);press(key)}} onPointerUp={()=>release(key)} onPointerCancel={()=>release(key)} onLostPointerCapture={()=>release(key)} onClick={e=>{if(e.detail===0)actions.current.step(key)}}><Icon size={21}/></button>)}
    </div>
    <div className="pov-actions">
      <div className="pov-turn"><button aria-label="Girar a la izquierda" onClick={()=>actions.current.step('turnLeft')}>‹</button><button aria-label="Girar a la derecha" onClick={()=>actions.current.step('turnRight')}>›</button><button aria-label="Ver radar" aria-expanded={map} onClick={()=>setMap(!map)}><Compass size={19}/></button></div>
      <button className="pov-use" disabled={!near} onClick={()=>actions.current.use()}><Focus size={17}/>{near?'Interactuar':'Acércate a la estación'}</button>
    </div></>}
    {map&&live&&<div className="pov-map"><p>{target.label}</p><button onClick={()=>actions.current.approach()}>Ir con asistencia</button></div>}
    {(assisted||status==='fixed')&&active&&<div className="pov-fallback"><button className="pov-use" onClick={open}><Focus size={17}/> Abrir {target.label}</button></div>}
  </div></>
}
