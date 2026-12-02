import * as T from 'three'
import type {GameId} from './engine'

const roomThemes:Record<GameId,{wall:number;floor:number;metal:number;light:number;warm:number}> = {
  J1:{wall:0x415262,floor:0x3a4346,metal:0x263741,light:0x9fddff,warm:0xd6edff},
  J2:{wall:0x273638,floor:0x34383b,metal:0x162528,light:0x76ffe3,warm:0xffbc79},
  J3:{wall:0x665664,floor:0x4d4946,metal:0x3e343f,light:0xc6b2ff,warm:0xffbf83},
  J4:{wall:0x4c5152,floor:0x464542,metal:0x312b25,light:0xffc473,warm:0xffdba3},
  J5:{wall:0x6f6251,floor:0x493b32,metal:0x332b25,light:0xffc690,warm:0xffd6a7},
  J6:{wall:0x587777,floor:0x5d7074,metal:0x344649,light:0x9ff7ec,warm:0xe2f5ef}
}
type Paint = string|number|T.Material

export type RoomObstacle={minX:number;maxX:number;minZ:number;maxZ:number}
export const roomWalkBounds={minX:-5,maxX:5,minZ:-4,maxZ:3.25} as const
export {fieldPoint as roomFieldPoint} from './missions'

function footprint(x:number,z:number,width:number,depth:number):RoomObstacle {
  return {minX:x-width/2,maxX:x+width/2,minZ:z-depth/2,maxZ:z+depth/2}
}

const fieldFootprint=footprint(-3.7,.2,1.94,.78)
export const roomWalkAreas:Record<GameId,readonly RoomObstacle[]>={
  J1:[fieldFootprint,footprint(-2.4,-3.07,3.25,1.06),footprint(1.86,-2.08,3.39,1.25),footprint(-4.24,-3.95,1.04,.62),footprint(-2.32,-2.22,.58,.48)],
  J2:[fieldFootprint,footprint(-2.34,-3.13,3.6,.8),footprint(1.62,-2.18,3.15,1.07),footprint(1.44,-1.27,.58,.48),footprint(-4.28,-3.96,1.36,.62),footprint(4.25,.2,1.13,.73)],
  J3:[fieldFootprint,footprint(-2.85,-3.26,2.68,.95),footprint(1.58,-2.22,3.67,1.16),footprint(1.38,-1.29,.58,.48),footprint(-4.2,-3.72,.53,.53),footprint(4.55,.18,.74,1.28)],
  J4:[fieldFootprint,footprint(-4.3,-4.06,1.48,.49),footprint(-1.99,-2.38,2.49,1.17),footprint(1.61,-3.15,3.54,1.02),footprint(1.57,-2.14,.58,.48),footprint(4.31,.5,1,.83)],
  J5:[fieldFootprint,footprint(-1.8,-2.48,.64,.63),footprint(1.42,-2.08,.64,.63),footprint(-.17,-2.30,1.05,1.05),footprint(-3.28,-4.07,1.58,.62),footprint(3.76,-3.65,.53,.53),footprint(4.32,.3,1.24,.61)],
  J6:[fieldFootprint,footprint(-2.4,-3.04,3.49,.94),footprint(1.57,-2.26,3.48,1.14),footprint(-4.25,-3.98,1.15,.62),footprint(1.6,-1.33,.58,.48),footprint(3.95,-3.74,.53,.53),footprint(4.36,.32,.98,.79)]
}

const scenery:Record<GameId,{field:string;secondary:string;room:string;finish:string;edge:string;sky:string[]}>={
  J1:{field:'Borde del canal',secondary:'Muestreo del estero',room:'Laboratorio de datos',finish:'#36434a',edge:'#a8d5e3',sky:['#32577b','#cca880']},
  J2:{field:'Pasarela de inspección',secondary:'Sector de maniobras',room:'Sala de control',finish:'#333c3d',edge:'#8bdac1',sky:['#213645','#7d9399']},
  J3:{field:'Acceso de la muestra',secondary:'Pruebas de impresión',room:'Estudio visual',finish:'#514844',edge:'#e4b8d7',sky:['#5c4260','#f0bf91']},
  J4:{field:'Muelle de carga',secondary:'Recepción y despacho',room:'Centro de operaciones',finish:'#47443e',edge:'#dfad75',sky:['#5e564d','#d5ac74']},
  J5:{field:'Antesala de equipos',secondary:'Acuerdos comunitarios',room:'Mesa de mediación',finish:'#5a493d',edge:'#f0bc9f',sky:['#797c78','#e0b485']},
  J6:{field:'Área de atención',secondary:'Coordinación del turno',room:'Sala de coordinación clínica',finish:'#647676',edge:'#a8e1db',sky:['#456b7d','#d5d4b2']}
}

function noiseAt(x:number,y:number,seed=0){
  const n=Math.sin(x*127.1+y*311.7+seed)*43758.5453123
  return n-Math.floor(n)
}

export function buildRoom(id:GameId) {
  const theme=roomThemes[id]
  const design=scenery[id]
  const scene=new T.Scene()
  scene.background=new T.Color(0x15191c)
  scene.fog=new T.Fog(0x161b1c,12,27)
  const materials=new Map<Paint,T.Material>()
  const geometryCache=new Map<string,T.BufferGeometry>()
  const material=(color:Paint)=>{
    if(typeof color==='object')return color
    const existing=materials.get(color)
    if(existing)return existing
    const m=new T.MeshStandardMaterial({color,roughness:.74})
    materials.set(color,m)
    return m
  }
  function place(geometry:T.BufferGeometry,color:Paint,x:number,y:number,z:number,parent:T.Object3D=scene){
    const mesh=new T.Mesh(geometry,material(color))
    mesh.position.set(x,y,z)
    mesh.castShadow=true
    mesh.receiveShadow=true
    parent.add(mesh)
    return mesh
  }
  function cached(key:string,create:()=>T.BufferGeometry){
    const known=geometryCache.get(key)
    if(known)return known
    const geometry=create();geometryCache.set(key,geometry);return geometry
  }
  const box=(x:number,y:number,z:number,w:number,h:number,d:number,color:Paint,parent?:T.Object3D)=>place(cached(`b:${w}:${h}:${d}`,()=>new T.BoxGeometry(w,h,d)),color,x,y,z,parent)
  const cyl=(x:number,y:number,z:number,r:number,h:number,color:Paint,parent?:T.Object3D)=>place(cached(`c:${r}:${h}`,()=>new T.CylinderGeometry(r,r,h,16)),color,x,y,z,parent)
  function texture(draw:(ctx:CanvasRenderingContext2D,w:number,h:number)=>void,w=512,h=256){
    const canvas=document.createElement('canvas')
    canvas.width=w;canvas.height=h
    draw(canvas.getContext('2d')!,w,h)
    const tex=new T.CanvasTexture(canvas)
    tex.colorSpace=T.SRGBColorSpace
    tex.anisotropy=4
    return tex
  }
  function paper(draw:(ctx:CanvasRenderingContext2D,w:number,h:number)=>void,lit=false){
    const map=texture(draw)
    return lit?new T.MeshBasicMaterial({map}):new T.MeshStandardMaterial({map,roughness:.94})
  }
  function screen(title:string,style:'graph'|'map'|'log'|'poster',hue:string){
    return paper((ctx,w,h)=>{
      ctx.fillStyle='#101c20';ctx.fillRect(0,0,w,h)
      ctx.fillStyle='#202c31';ctx.fillRect(0,0,w,43)
      ctx.fillStyle=hue;ctx.font='700 19px monospace';ctx.fillText(title,22,29)
      ctx.font='12px monospace';ctx.fillStyle='#a9bcc1';ctx.fillText('RUMBO LAB     /     SIMULACIÓN',22,233)
      ctx.strokeStyle='#30464b';ctx.lineWidth=1
      for(let x=25;x<490;x+=33){ctx.beginPath();ctx.moveTo(x,67);ctx.lineTo(x,211);ctx.stroke()}
      for(let y=67;y<220;y+=24){ctx.beginPath();ctx.moveTo(25,y);ctx.lineTo(486,y);ctx.stroke()}
      ctx.strokeStyle=hue;ctx.lineWidth=4
      if(style==='graph'){
        for(let j=0;j<2;j++){
          ctx.beginPath()
          for(let i=0;i<=44;i++){
            const x=25+i*10.4
            const y=184-i*1.7+Math.sin(i*(j?.32:.24)+j)*16+Math.cos(i*.61)*7+j*29
            if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)
          }
          ctx.globalAlpha=j?.42:.94;ctx.stroke();ctx.globalAlpha=1
        }
      }else if(style==='map'){
        ctx.beginPath();ctx.moveTo(66,190);ctx.lineTo(154,126);ctx.lineTo(253,149);ctx.lineTo(332,91);ctx.lineTo(449,101);ctx.stroke()
        for(const [x,y] of [[66,190],[253,149],[449,101]]){ctx.fillStyle=hue;ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2);ctx.fill()}
      }else if(style==='poster'){
        ctx.fillStyle='#d9ade5';ctx.fillRect(25,64,460,142)
        ctx.fillStyle='#232136';ctx.font='900 55px sans-serif';ctx.fillText('MUESTRA',43,128);ctx.fillText('ABIERTA',43,179)
        ctx.fillStyle='#a34db8';ctx.beginPath();ctx.arc(400,132,47,0,Math.PI*2);ctx.fill()
      }else {
        for(let i=0;i<5;i++){ctx.fillStyle=i%2?'#7f969a':hue;ctx.fillRect(40,83+i*23,65+i*16,5);ctx.fillStyle='#b1c3c5';ctx.fillRect(270,83+i*23,28+i*13,5)}
      }
    },true)
  }
  function monitor(x:number,y:number,z:number,w:number,h:number,title:string,style:'graph'|'map'|'log'|'poster',color:string){
    box(x,y,z,w+.08,h+.08,.11,0x10191b)
    box(x,y,z+.061,w,h,.016,screen(title,style,color))
    box(x,y-h/2-.15,z,.11,.27,.12,theme.metal)
    box(x,y-h/2-.29,z,.49,.038,.32,theme.metal)
  }
  function sideLight(x:number,y:number,z:number,width:number,hue:number){
    const glow=new T.MeshStandardMaterial({color:hue,emissive:hue,emissiveIntensity:1.5})
    box(x,y,z,width,.035,.12,glow)
  }
  function desk(x:number,z:number,w:number,d:number,top:Paint=0x5d615e){
    box(x,.91,z,w,.1,d,top)
    box(x,.78,z-d*.3,w,.13,.07,theme.metal)
    for(const a of [-1,1])for(const b of [-1,1])box(x+a*(w/2-.12),.45,z+b*(d/2-.09),.1,.9,.1,theme.metal)
  }
  function keyboard(x:number,z:number){
    box(x,.972,z,.73,.035,.29,0x272d31)
    for(let i=0;i<10;i++)for(let j=0;j<3;j++)box(x-.29+i*.063,.994,z-.082+j*.077,.049,.007,.049,0x58636a)
  }
  function seat(x:number,z:number,color:Paint=0x282d2d){
    cyl(x,.32,z,.052,.49,theme.metal)
    for(let i=0;i<5;i++){const r=i*Math.PI*.4;const leg=box(x+.19*Math.sin(r),.095,z+.19*Math.cos(r),.082,.045,.36,theme.metal);leg.rotation.y=r}
    box(x,.57,z,.63,.115,.55,color)
    box(x,.82,z+.245,.59,.46,.115,color).rotation.x=-.08
    box(x-.31,.73,z,.045,.045,.42,theme.metal);box(x+.31,.73,z,.045,.045,.42,theme.metal)
  }
  function book(x:number,y:number,z:number,color:Paint,rotation=0){
    box(x,y,z,.31,.043,.41,color).rotation.y=rotation
    box(x,y+.009,z+.006,.29,.026,.408,0xd0c5ac).rotation.y=rotation
  }
  function cupboard(x:number,z:number,w:number,h:number){
    box(x,h/2,z,w,h,.62,theme.metal)
    for(let i=0;i<3;i++){const y=.15+(h-.1)*(i+.5)/3;box(x,y,z+.321,w-.04,(h-.12)/3-.025,.039,0x5b6464);box(x,y+.065,z+.35,.26,.035,.04,0xc1cbc8)}
  }
  function plants(x:number,z:number){
    cyl(x,.17,z,.29,.34,0x6d4636)
    cyl(x,.35,z,.266,.014,0x352b1f)
    for(let i=0;i<10;i++){
      const theta=i*2.399
      const length=.38+(i%4)*.095
      const leaf=place(new T.SphereGeometry(1,7,5),i%2?0x536b3b:0x788951,x+Math.cos(theta)*.18,.38+length/2,z+Math.sin(theta)*.18)
      leaf.scale.set(.095,length,.028);leaf.rotation.z=Math.cos(theta)*.6;leaf.rotation.x=Math.sin(theta)*.52
    }
  }
  function shelves(x:number,z:number){
    for(const side of [-1,1])for(const height of [.05,2.3])box(x+side*.71,height/2+.04,z,.07,height,.5,theme.metal)
    for(let i=0;i<4;i++){
      const y=.2+i*.58
      box(x,y,z,1.48,.075,.49,0x777067)
      for(let j=0;j<3;j++){
        const bx=x-.43+j*.41
        box(bx,y+.18,z,.35,.29,.39,[0x705b43,0x9b744c,0x745137][(i+j)%3])
        box(bx+.045,y+.18,z+.202,.15,.063,.015,0xd1bf99)
      }
    }
  }
  function plate(label:string,caption:string,x:number,y:number,z:number,width:number,height:number,yaw=0){
    const holder=new T.Group();holder.position.set(x,y,z);holder.rotation.y=yaw;scene.add(holder)
    box(0,0,0,width,height,.045,0x222d2e,holder)
    const face=paper((ctx,w,h)=>{
      ctx.fillStyle='#253536';ctx.fillRect(0,0,w,h)
      ctx.strokeStyle=design.edge;ctx.lineWidth=3;ctx.strokeRect(5,5,w-10,h-10)
      ctx.fillStyle=design.edge;ctx.fillRect(22,22,6,h-44)
      ctx.font='700 43px sans-serif';ctx.textBaseline='middle';ctx.fillText(label,52,h*.42,w-72)
      ctx.fillStyle='#deded2';ctx.font='500 24px sans-serif';ctx.fillText(caption,52,h*.69,w-72)
    },true)
    box(0,0,.026,width-.017,height-.017,.006,face,holder).castShadow=false
  }
  function frame(x:number,z:number,w:number,d:number,tone:Paint){
    const lines=[box(x,.005,z-d/2,w,.008,.037,tone),box(x,.005,z+d/2,w,.008,.037,tone),box(x-w/2,.005,z,.037,.008,d,tone),box(x+w/2,.005,z,.037,.008,d,tone)]
    for(const line of lines)line.castShadow=false
  }
  function instrument(x:number,z:number,mode:'sensor'|'relay'|'swatch'|'cargo'|'forms'|'kit'){
    const group=new T.Group();group.position.set(x,.97,z);scene.add(group)
    if(mode==='sensor'){
      box(0,.04,0,.85,.08,.46,0x495759,group)
      for(let i=0;i<4;i++){
        const x=(i-1.5)*.17
        cyl(x,.16,-.025,.057,.2,0xb4d9dd,group)
        cyl(x,.275,-.025,.062,.039,0x344f59,group)
        cyl(x,.11,-.025,.06,.035,i===1?theme.light:0x94a258,group)
      }
      box(.62,.08,.035,.26,.14,.34,0xb9a558,group)
      box(.62,.154,.03,.16,.018,.12,0x263c42,group)
    }else if(mode==='relay'){
      box(0,.17,-.085,.98,.34,.45,0x535a5d,group)
      box(0,.195,.149,.89,.25,.036,0x20282b,group)
      for(let i=0;i<5;i++){
        box((i-2)*.155,.192,.172,.107,.185,.028,0x68706d,group)
        const lamp=new T.MeshStandardMaterial({color:i===3?0xf3a459:0x73d6b4,emissive:i===3?0xf3a459:0x73d6b4,emissiveIntensity:.48})
        cyl((i-2)*.155,.225,.192,.019,.018,lamp,group).rotation.x=Math.PI/2
        box((i-2)*.155,.16,.192,.033,.045,.026,0x222627,group)
      }
    }else if(mode==='swatch'){
      for(let i=0;i<6;i++){
        const sample=box((i-2.5)*.145,.012,.04,.127,.023,.34,[0x81576b,0xb36e92,0xc8899a,0xe5bc87,0xc8b6ca,0x523b66][i],group)
        sample.rotation.y=(i-2.5)*.12
      }
      box(.5,.17,-.125,.035,.34,.075,0x284047,group).rotation.z=.34
      box(.57,.31,-.125,.28,.047,.21,0x6d5651,group)
    }else if(mode==='cargo'){
      for(const [x,z,h,w] of [[-.35,-.02,.25,.45],[.22,-.085,.38,.53],[.54,.11,.20,.36]]){
        box(x,h/2,z,w,h,.37,0x9a744f,group)
        box(x+.07,h*.53,z+.186,w*.46,.073,.008,0xd3c6a3,group)
        box(x,h+.002,z,.08,.01,.37,0xbda27e,group)
      }
    }else if(mode==='forms'){
      for(let i=0;i<5;i++){
        box(-.28,.018+i*.009,-.035,.38,.008,.35,0xe2d6b9,group).rotation.y=.2+i*.025
        box(.22,.018+i*.009,-.04,.34,.008,.32,0xa8a98f,group).rotation.y=-.14-i*.034
      }
      box(-.29,.075,-.16,.13,.024,.035,0x526766,group).rotation.y=.29
      cyl(.61,.084,-.10,.084,.166,0x977458,group)
    }else{
      box(-.22,.102,-.044,.57,.205,.43,0x98b4a8,group)
      box(-.22,.18,.173,.545,.044,.027,0x375750,group)
      box(-.22,.085,.188,.18,.039,.019,0xc5d3c6,group)
      for(let i=0;i<4;i++)box(.35,.018+i*.028,-.055,.35,.028,.27,i%2?0xa5bdb7:0xe7e3d3,group)
    }
  }
  function wallPanels(){
    for(const x of [-4.8,-2.55,-.22,2.05,4.37]){
      const panel=box(x,1.61,-4.458,.072,3.12,.026,theme.metal);panel.castShadow=false
      box(x,1.61,-4.437,.011,3.05,.008,0xa0a5a0).castShadow=false
    }
  }
  const floorMap=texture((ctx,w,h)=>{
    ctx.fillStyle=design.finish;ctx.fillRect(0,0,w,h)
    for(let i=0;i<3700;i++){
      const x=noiseAt(i,.1,4)*w,y=noiseAt(i,.6,11)*h,l=noiseAt(i,1.3,21)
      ctx.fillStyle=l>.36?'#a8ac9e':'#11181a';ctx.globalAlpha=.045+noiseAt(i,3)*.15
      ctx.fillRect(x,y,id==='J5'?6+noiseAt(i,5)*18:1+noiseAt(i,5)*2,1+noiseAt(i,8)*1.6)
    }
    ctx.globalAlpha=1
    if(id==='J3'||id==='J5'){
      for(let i=0;i<4;i++){
        const y=i*h/4
        ctx.fillStyle='#2f2926';ctx.fillRect(0,y,w,1.4)
        ctx.fillStyle='#81725b';ctx.fillRect(0,y+2,w,.9)
        ctx.fillStyle='#302b27';ctx.fillRect((i%2)*w*.5,y,1.2,h/4)
      }
    }else{
      ctx.strokeStyle='#273031';ctx.lineWidth=2;ctx.strokeRect(0,0,w,h)
      ctx.strokeStyle='#cbd2bb38';ctx.lineWidth=1;ctx.strokeRect(3,3,w-6,h-6)
    }
  },192,192)
  floorMap.wrapS=floorMap.wrapT=T.RepeatWrapping
  floorMap.repeat.set(12,9)
  box(0,-.057,0,16,.1,12,new T.MeshStandardMaterial({map:floorMap,roughness:.82}))
  const wallMap=texture((ctx,w,h)=>{
    ctx.fillStyle=new T.Color(theme.wall).getStyle();ctx.fillRect(0,0,w,h)
    for(let i=0;i<1850;i++){
      const x=noiseAt(i,.2,31)*w,y=noiseAt(i,1.8,25)*h,size=noiseAt(i,1,4)*2+.2
      ctx.fillStyle=i%2?'#dedfd5':'#141d19';ctx.globalAlpha=.035+noiseAt(i,3)*.12
      ctx.fillRect(x,y,size,size*.8)
    }
    ctx.globalAlpha=1
    if(id==='J2'||id==='J4'){
      ctx.fillStyle='#c1c7be33';ctx.fillRect(0,h*.70,w,2)
      ctx.fillStyle='#13212844';ctx.fillRect(0,h*.72,w,h*.28)
    }
  },256,128)
  wallMap.wrapS=wallMap.wrapT=T.RepeatWrapping
  wallMap.repeat.set(3,2)
  const wallMaterial=new T.MeshStandardMaterial({map:wallMap,roughness:.86})
  box(0,2,-4.56,12.6,4,.14,wallMaterial)
  if(id==='J1'||id==='J4'){
    box(-5.3,2,-2.91,.14,4,3.08,wallMaterial)
    box(-5.3,2,2.48,.14,4,1.85,wallMaterial)
    box(-5.3,3.55,.1,.14,.90,3.5,wallMaterial)
    box(-5.3,.18,.1,.14,.36,3.5,0x374746)
  }else box(-5.3,2,-1.1,.14,4,7,wallMaterial)
  box(5.38,2,-1.1,.14,4,7,wallMaterial)
  box(-2.37,2,3.62,5.88,4,.13,wallMaterial)
  box(3.61,2,3.62,3.54,4,.13,wallMaterial)
  box(1.17,3.38,3.62,1.42,1.23,.13,wallMaterial)
  box(1.16,1.35,3.68,1.27,2.7,.09,theme.metal)
  box(1.65,1.13,3.603,.1,.05,.043,0x9b9a8d)
  plate('Vestíbulo','RumboPe',1.17,2.95,3.55,1.24,.35,Math.PI)
  const ceiling=box(0,3.89,-1.15,10.72,.12,6.88,0x4d5756)
  ceiling.castShadow=false
  box(5.25,.08,-1.1,.1,.15,7,theme.metal)
  for(const side of [-1,1]){
    box(side*5.19,2.52,-2.03,.095,.09,3.95,theme.metal)
    box(side*5.18,1.78,-3.61,.12,.85,.72,0x5d6664)
    for(let i=0;i<5;i++)box(side*5.104,1.55+i*.106,-3.61,.029,.016,.52,0x323c3b)
  }

  box(0,.08,-4.46,12.6,.15,.09,theme.metal)
  box(-5.2,.08,-1.1,.09,.15,7,theme.metal)
  for(const x of [-4.1,-2.07,0,2.07,4.1])box(x,3.62,-2.5,.085,.18,3.95,theme.metal)
  box(0,3.6,-4.43,12.4,.14,.13,theme.metal)
  wallPanels()
  plate(design.room,design.secondary,-2.38,3.11,-4.45,3.33,.48)

  const windowMap=paper((ctx,w,h)=>{
    const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,design.sky[0]);sky.addColorStop(1,design.sky[1]);ctx.fillStyle=sky;ctx.fillRect(0,0,w,h)
    if(id==='J1'){
      for(let j=0;j<3;j++){
        ctx.fillStyle=['#6d857d','#536f68','#3f5e57'][j];ctx.beginPath();ctx.moveTo(0,h)
        for(let x=0;x<=w;x+=3)ctx.lineTo(x,h*(.43+j*.15)+Math.sin(x*.027+j)*9+Math.sin(x*.009+j*2)*16)
        ctx.lineTo(w,h);ctx.fill()
      }
      ctx.fillStyle='#8faaa0';ctx.beginPath();ctx.moveTo(0,h);ctx.lineTo(w*.24,h*.66);ctx.lineTo(w*.48,h*.66);ctx.lineTo(w*.69,h);ctx.fill()
    }else for(let i=0;i<28;i++){
      const x=i*19
      const ht=24+(i*23%130)
      ctx.fillStyle=i%3?'#263943':'#34444b';ctx.fillRect(x,h-ht,15,ht)
      ctx.fillStyle='#e2b477'
      for(let j=0;j<ht-10;j+=10)if((i+j)%3)ctx.fillRect(x+4,h-ht+7+j,3,2)
    }
  },true)
  const glass=box(2.48,2.45,-4.476,3.8,1.55,.043,windowMap)
  glass.castShadow=false
  for(const x of [.55,1.83,3.1,4.4])box(x,2.45,-4.44,.067,1.61,.078,theme.metal)
  for(const y of [1.66,2.30,3.24])box(2.48,y,-4.44,3.88,.065,.09,theme.metal)
  if(id==='J1'||id==='J4'){
    box(-9.4,-.07,.05,8.15,.1,7,id==='J1'?0x526357:0x4b4f4b).castShadow=false
    const exterior=box(-10.4,2,.05,.05,4,8.5,windowMap);exterior.castShadow=false
    for(const z of [-1.54,1.64])box(-5.3,1.59,z,.23,2.7,.11,theme.metal)
    for(const y of [.37,3.13])box(-5.33,y,.04,.23,.12,3.2,theme.metal)
    for(const z of [-1.27,-.17,.94,1.5])box(-6.1,.46,z,.083,.91,.083,0x647873)
    box(-6.1,.93,.1,.077,.077,3.2,0x71847c)
    if(id==='J1'){
      for(let i=0;i<14;i++){
        const x=-6.7-noiseAt(i,1,9)*2.6,z=-2.2+noiseAt(i,2,9)*4.4
        const rock=place(cached('rock',()=>new T.DodecahedronGeometry(1,0)),i%2?0x738379:0x627469,x,.09,z)
        rock.scale.set(.15+noiseAt(i,4)*.5,.17+noiseAt(i,9)*.20,.15+noiseAt(i,3)*.36);rock.rotation.y=i
      }
    }else{
      for(let i=0;i<7;i++)box(-7.2-i*.38,.012,0,.11,.014,2.1,0xb59b65).castShadow=false
      box(-8.16,1.04,1.05,1.12,2.1,.09,0x545f58);box(-8.14,1.6,1.11,.85,.65,.047,0x8e9893)
    }
  }

  const ambient=new T.HemisphereLight(0xf2f5f9,0x687981,2.7)
  scene.add(ambient)
  const key=new T.DirectionalLight(theme.warm,2.4)
  key.position.set(-3.8,8,5)
  key.castShadow=true
  key.shadow.mapSize.set(1024,1024)
  key.shadow.camera.left=-7;key.shadow.camera.right=7;key.shadow.camera.top=7;key.shadow.camera.bottom=-6
  key.shadow.normalBias=.04
  scene.add(key)
  const fill=new T.PointLight(theme.light,42,12,2)
  fill.position.set(2.2,3.1,-3.1);scene.add(fill)
  const deskFill=new T.PointLight(0xffead8,34,11,2)
  deskFill.position.set(-1.8,3.3,1.5);scene.add(deskFill)
  sideLight(-1.34,3.54,-2.4,3.35,theme.warm)
  sideLight(2.73,3.54,-2.4,1.8,theme.light)
  sideLight(-3.69,3.61,.63,1.53,theme.warm)
  sideLight(0,3.72,1.39,2.3,0xe8ddc6)
  const practical=new T.PointLight(id==='J2'?0xffe0b4:theme.warm,31,8,2)
  practical.position.set(-3.7,2.29,.32);scene.add(practical)
  const farFill=new T.PointLight(0xc6dcde,25,8,2)
  farFill.position.set(3.9,2.37,.04);scene.add(farFill)

  const dockTop:Record<GameId,Paint>={J1:0x899a94,J2:0x637772,J3:0x9d8878,J4:0x8c7659,J5:0x8b6e57,J6:0x94aba7}
  const object:Record<GameId,'sensor'|'relay'|'swatch'|'cargo'|'forms'|'kit'>={J1:'sensor',J2:'relay',J3:'swatch',J4:'cargo',J5:'forms',J6:'kit'}
  desk(-3.7,.2,1.94,.78,dockTop[id])
  plate(design.field,'',-3.69,.8,.616,1.19,.19)
  instrument(-3.62,.11,object[id])
  if(id==='J1'||id==='J2'){
    plate('A','',-4.27,1.18,.18,.18,.16)
    plate('B','',-3.05,1.18,.18,.18,.16)
  }else if(id==='J3'){
    const display=box(-3.72,1.43,-.18,1.51,.78,.06,screen('ENTRADA / PRUEBA DE LECTURA','poster','#e4b8d7'))
    display.rotation.y=.04
    box(-4.35,1.08,-.18,.055,.35,.055,theme.metal)
    box(-3.10,1.08,-.18,.055,.35,.055,theme.metal)
  }else if(id==='J4'){
    plate('N-12','',-3.97,1.13,.31,.29,.14)
    plate('C-18','',-3.42,1.17,.23,.29,.14)
  }
  frame(-3.7,.22,2.2,1.02,design.edge)
  if(id==='J2'||id==='J4'){
    for(let i=0;i<5;i++){
      box(-4.95+i*.21,.013,.97,.16,.011,.055,id==='J2'?0xe1b64c:0xd8bb85).castShadow=false
    }
  }
  if(id==='J3'||id==='J5'){
    const textile=box(.03,.007,1.43,1.52,.011,2.61,id==='J3'?0x553d51:0x656750)
    textile.castShadow=false
    frame(.03,1.43,1.40,2.48,id==='J3'?0xaa7899:0xa79273)
  }

  const graph='#8be5cf', blue='#a0d6ff'
  if(id==='J2'){
    monitor(-3.27,2.24,-4.34,1.66,.89,'SECTOR OESTE','map',graph)
    monitor(-1.52,2.24,-4.34,1.66,.89,'DEMANDA / TURNO','graph',graph)
    monitor(-2.35,1.24,-4.33,2.9,.65,'EVENTOS DE ARRANQUE','log',graph)
    desk(-2.34,-3.13,3.6,.8,0x536261)
    desk(1.62,-2.18,3.15,1.07,0x647372)
    monitor(1.28,1.49,-2.5,1.24,.66,'SIMULADOR','graph',graph)
    monitor(2.59,1.43,-2.52,1.07,.59,'LÍNEAS','log','#ffcb95')
    keyboard(1.38,-1.96);seat(1.44,-1.27)
    for(let i=0;i<7;i++)cyl(2.33+(i%4)*.19,.974,-1.93+Math.floor(i/4)*.17,.044,.025,i===1?0xff8757:0x5dbca9)
    cupboard(-4.28,-3.96,1.36,2.65)
    cupboard(4.25,.2,1.13,1.92)
    plate('Taller de línea','Operación simulada',4.25,2.13,.21,1.18,.39,Math.PI/2)
    frame(2.35,-.68,2.85,2.8,0x9b8752)
  }else if(id==='J1'){
    desk(-2.4,-3.07,3.25,1.06,0xa7acaa)
    monitor(-2.75,1.57,-3.32,1.47,.72,'LECTURAS A / B','graph',blue)
    keyboard(-2.72,-2.97);seat(-2.32,-2.22)
    desk(1.86,-2.08,3.39,1.25,0xa5a9a7)
    monitor(2.68,1.57,-2.52,1.06,.58,'ENSAYO 07','log',blue)
    for(let i=0;i<5;i++){
      const x=.82+i*.24
      const glassMat=new T.MeshStandardMaterial({color:i%2?0xb0dfef:0x789fdf,transparent:true,opacity:.74,roughness:.17})
      cyl(x,1.17,-2.03,.075,.38,glassMat)
      cyl(x,1.37,-2.03,.081,.038,0xd4dbe1)
    }
    box(1.27,1.004,-2.03,1.41,.09,.42,0x4e6268)
    box(.82,1.08,-2.55,.47,.23,.28,0x2d4652)
    cupboard(-4.24,-3.95,1.04,1.78)
    plate('Estero','Muestreo y contraste',-5.09,2.79,.08,1.55,.35,Math.PI/2)
    for(let i=0;i<9;i++)cyl(-6.8-i*.16,.19,1.08+Math.sin(i)*.5,.017,.33+(i%3)*.12,0x91966a)
  }else if(id==='J3'){
    desk(-2.85,-3.26,2.68,.95,0x867067)
    monitor(-2.45,1.87,-3.83,1.66,1.02,'ENCARGO / CULTURA','log','#efb4ff')
    for(let i=0;i<5;i++)book(-3.72+i*.33,.98,-3.12,[0xf4979d,0xb289d7,0xf6c290,0xdbd4af,0xa4bdcd][i],i*.15)
    desk(1.58,-2.22,3.67,1.16,0x917c70)
    monitor(1.43,1.65,-2.65,2.12,1.02,'PRUEBA VISUAL','poster','#eeb7ff')
    keyboard(1.25,-1.93);seat(1.38,-1.29,0x554257)
    book(2.91,.99,-2.08,0xa95099,.22);plants(-4.2,-3.72)
    const easel=new T.Group();easel.position.set(4.53,0,.18);easel.rotation.y=-Math.PI/2;scene.add(easel)
    for(const x of [-.47,.47])box(x,.79,-.13,.07,1.58,.07,0x4d3d3b,easel).rotation.z=x*.17
    box(0,1.37,-.17,1.10,.91,.07,0x30292e,easel)
    box(0,1.37,-.126,1.02,.84,.012,screen('VISTA DE CARTEL','poster','#d19fce'),easel)
    box(0,1.02,-.10,1.1,.044,.13,0x997b6e,easel)
  }else if(id==='J4'){
    shelves(-4.3,-4.06)
    desk(-1.99,-2.38,2.49,1.17,0x8d7659)
    for(let i=0;i<4;i++){
      box(-2.83+i*.51,1.08+(i%2)*.07,-2.52,.41,.24+(i%2)*.14,.53,0x9d7851)
      box(-2.88+i*.51,1.087+(i%2)*.07,-2.25,.18,.085,.014,0xf0dab0)
    }
    book(-1.41,1.03,-2.05,0xb9a77f,-.18)
    desk(1.61,-3.15,3.54,1.02,0x8d7659)
    monitor(1.53,1.93,-3.52,2.16,1.04,'DESPACHO / MAPA','map','#ffd192')
    monitor(3.05,1.51,-3.49,.68,.53,'PEDIDOS','log','#ffd192')
    keyboard(1.53,-2.99);seat(1.57,-2.14)
    for(let i=0;i<4;i++){
      box(3.87+i*.25,.072,.50,.15,.14,.83,0x675443)
      if(i>1)box(4.21,.12+i*.18,.55,.86,.16,.72,i%2?0xa2825a:0x866548)
    }
    frame(4.30,.45,1.4,1.24,0xb29a69)
  }else if(id==='J6'){
    desk(-2.4,-3.04,3.49,.94,0xa2bbb9)
    monitor(-2.53,1.65,-3.39,1.84,.83,'REGISTRO / TURNO','log','#9ce4d9')
    keyboard(-2.54,-2.94)
    cupboard(-4.25,-3.98,1.15,2.05)
    desk(1.57,-2.26,3.48,1.14,0xa5b7b1)
    monitor(2.09,1.52,-2.63,1.35,.61,'ESTADO DE RELEVO','log','#99dace')
    book(.72,.98,-2.15,0x4e8b86,-.16)
    seat(1.6,-1.33,0x536c67)
    for(let i=0;i<4;i++)box(3.09,1.01+i*.19,-2.68,.32,.14,.34,i%2?0x88a6a1:0xafc3bf)
    plants(3.95,-3.74)
    cupboard(4.36,.32,.98,1.1)
    plate('Turno B','Información para relevo',5.23,1.83,.28,1.29,.45,-Math.PI/2)
    box(0,.008,-1.17,5.9,.011,.039,0x9ebaaf).castShadow=false
  }else{
    const rug=box(.28,.016,-1.83,5.12,.025,3.62,0x877765);rug.castShadow=false
    const chair=seat
    chair(-1.8,-2.48,0x7d4d3e)
    chair(1.42,-2.08,0x6a6250)
    cyl(-.17,.4,-2.30,.59,.069,0x9a7050)
    cyl(-.17,.203,-2.30,.074,.37,0x44332c)
    book(-.35,.466,-2.38,0x94492e,.34)
    cyl(.14,.51,-2.24,.08,.145,0xb4bcb3)
    plants(3.76,-3.65);plants(-4.24,-3.81)
    cupboard(-3.28,-4.07,1.58,.85)
    box(-2.23,2.3,-4.41,1.61,1.1,.035,screen('ESCUCHA / CONTEXTO','log','#ffcead'))
    box(4.32,.31,.3,1.24,.56,.61,0x6e604e)
    box(4.32,.59,.30,1.26,.14,.64,0x9b785e)
    plate('Recepción','Sala de acuerdos',5.23,1.75,.34,1.32,.46,-Math.PI/2)
  }
  return scene
}
