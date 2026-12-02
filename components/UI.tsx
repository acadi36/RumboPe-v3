import Image from 'next/image'
import {Aperture,ArrowLeft,ArrowRight,ArrowUpRight,Clapperboard,Gamepad2,LockKeyhole,Play,Sparkles,X} from 'lucide-react'
import type {ReactNode} from 'react'

export function Emoji({name,className=''}:{name:string;className?:string}){
  return <Image className={'emoji '+className} width={256} height={256} src={'/emoji/'+name+'.png'} alt="" draggable={false}/>
}
export function Brand({onClick}:{onClick?:()=>void}){
  const contents=<><span className="brand-icon"><Aperture size={21}/></span><span>Rumbo<b>Pe</b><span className="brand-dot">.</span></span></>
  return onClick?<button className="brand" onClick={onClick} aria-label="Inicio de RumboPe">{contents}</button>:<a className="brand" href="/">{contents}</a>
}
export function Go({children,onClick,className='',disabled=false}:{children:ReactNode;onClick:()=>void;className?:string;disabled?:boolean}){
  return <button className={'button primary '+className} onClick={onClick} disabled={disabled}>{children}<ArrowRight size={19}/></button>
}
export function Back({onClick,label='Volver'}:{onClick:()=>void;label?:string}){
  return <button className="quiet" onClick={onClick}><ArrowLeft size={17}/>{label}</button>
}
export function Header({home,data,onHome}:{home?:boolean;data:()=>void;onHome?:()=>void}){
  return <header className="site-header"><div className="shell header-inner"><Brand onClick={onHome}/>{home&&<a className="header-link" href="#como-se-juega">Cómo se juega <ArrowUpRight size={14}/></a>}<button className="privacy-button" onClick={data}><LockKeyhole size={15}/> Tus datos</button></div></header>
}
export function Home({start,jury,family,rooms}:{start:()=>void;jury:()=>void;family:()=>void;rooms:()=>void}){
  return <>
    <section className="hero shell">
      <div className="hero-copy">
        <div className="eyebrow overline"><span className="ping"/> ORIENTACIÓN VOCACIONAL INTERACTIVA</div>
        <h1>No la adivines.<br/><em>Pruébala.</em></h1>
        <p>Prueba seis retos vocacionales. Descubre tres caminos<br className="desktop-only"/> y qué tienen que ver contigo.</p>
        <div className="hero-actions"><Go onClick={start}>Empezar</Go><button className="button secondary" onClick={jury}><Play size={16} fill="currentColor"/> Modo jurado</button></div>
        <button className="quiet hero-room-link" onClick={rooms}>Ver los retos <ArrowUpRight size={15}/></button><small className="hero-note"><LockKeyhole size={13}/> Gratis y sin cuenta. Tú eliges cuánto explorar.</small>
      </div>
      <div className="hero-art" aria-label="Ilustración de una brújula sobre un disco de ondas">
        <div className="art-top"><span><i/> TU RUMBO</span><span>EDICIÓN / 2026</span></div>
        <span className="art-plus p1">+</span><span className="art-plus p2">+</span>
        <div className="ring-zone" aria-hidden="true"><div className="record"/><div className="ring-center"/><Emoji name="compass" className="compass"/><span className="orbit-star">✦</span><span className="orbit-star small">✦</span></div>
        <div className="art-bottom"><span>12°03′ S<br/>77°02′ O</span><div className="barcode"/><span>HECHO<br/>EN PERÚ</span></div>
      </div>
    </section>
    <section className="steps-section" id="como-se-juega">
      <div className="shell">
        <div className="steps-head"><h2>Tu rumbo, en tres actos.</h2><span className="eyebrow">EL RECORRIDO <ArrowUpRight size={14}/></span></div>
        <div className="step-grid">
          {[{title:'Entra al casting',text:'Cuéntanos qué te gusta y qué te preocupa.',Icon:Clapperboard},{title:'Prueba los retos',text:'Cinco retos 2D y una misión 3D.',Icon:Gamepad2},{title:'Revela tu rumbo',text:'Explora tres caminos y llévate el porqué.',Icon:Sparkles}].map(({title,text,Icon},i)=><article className="step-card" key={title}><div className="step-icon"><Icon size={24} strokeWidth={1.8}/></div><div><span className="eyebrow">ACTO 0{i+1}</span><h3>{title}</h3><p>{text}</p></div></article>)}
        </div>
      </div>
    </section>
    <footer className="site-footer"><div className="shell footer-inner"><span>JHANIC <i/> HACK[CIS] UNI 2026 <i/> IA y Educación</span><button className="quiet" onClick={family}>Soy de la familia <ArrowUpRight size={15}/></button></div></footer>
  </>
}
export function Dialog({title,close,children,className=''}:{title:string;close:()=>void;children:ReactNode;className?:string}){
  return <div className="overlay" onClick={close}><dialog open className={'dialog '+className} aria-label={title} aria-modal="true" onClick={event=>event.stopPropagation()} onKeyDown={event=>{if(event.key==='Escape')close()}}><div className="dialog-head"><h2>{title}</h2><button className="square" onClick={close} aria-label="Cerrar" autoFocus><X size={21}/></button></div>{children}</dialog></div>
}
export function Meter({step,total,onChange}:{step:number;total:number;onChange?:(step:number)=>void}){
  return <div className="meter" aria-label={`Paso ${step+1} de ${total}`}>{Array.from({length:total},(_,i)=>onChange?<button key={i} className={i<=step?'filled':''} onClick={()=>onChange(i)} aria-label={`Ir a historia ${i+1}`} aria-current={i===step?'step':undefined}/>:<span key={i} className={i<=step?'filled':''}/>)}</div>
}
