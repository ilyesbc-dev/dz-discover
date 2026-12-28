'use client';
import {useEffect,useRef,useState,lazy,Suspense} from 'react';
import Link from 'next/link';
import {RotateCcw,RotateCw,Map,Box,Compass,ArrowUpRight,MapPin} from 'lucide-react';
import {useApp} from './provider';
import type {Destination} from '../lib/catalog';
import {titleFor,descFor} from '../lib/catalog';
import {DestinationImage} from './cards';
import TravelMap from './travel-map';
const AtlasScene=lazy(()=>import('./atlas-scene'));
export default function Atlas({destinations,selected,onSelect,compact=false}:{destinations:Destination[];selected?:string;onSelect:(id:string)=>void;compact?:boolean}){
 const {lang,t}=useApp();const [mode,M]=useState<'2d'|'3d'>('2d'),[allowed,A]=useState(false),[visible,V]=useState(false),[angle,G]=useState(0),[progress,P]=useState(0),[focus,F]=useState<'all'|'north'|'south'>('all');const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{const el=root.current;if(!el)return;const observer=new IntersectionObserver(([e])=>{if(e.isIntersecting){V(true);observer.disconnect()}},{rootMargin:'200px'});observer.observe(el);const query=matchMedia('(min-width: 800px) and (prefers-reduced-motion: no-preference)');const webgl=(()=>{try{const c=document.createElement('canvas');const gl=c.getContext('webgl2');if(!gl)return false;gl.getExtension('WEBGL_lose_context')?.loseContext();return true}catch{return false}})();const update=()=>{A(query.matches&&webgl);M(query.matches&&webgl?'3d':'2d')};update();query.addEventListener('change',update);return()=>{observer.disconnect();query.removeEventListener('change',update)}},[]);
 useEffect(()=>{if(!visible||mode!=='3d'||!root.current)return;let alive=true,kill=()=>{};Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([{gsap},{ScrollTrigger}])=>{if(!alive||!root.current)return;gsap.registerPlugin(ScrollTrigger);const st=ScrollTrigger.create({trigger:root.current,start:'top bottom',end:'bottom top',onUpdate:self=>P(self.progress)});kill=()=>st.kill()}).catch(()=>{});return()=>{alive=false;kill()}},[visible,mode]);
 const chosen=destinations.find(d=>d.id===selected)||destinations[0];
 const tr=(en:string,fr:string,ar:string)=>lang==='fr'?fr:lang==='ar'?ar:en;
 return <div ref={root} className={'atlas '+(compact?'atlas-compact':'')}>
  <div className={'atlas-stage atlas-mode-'+mode}>
   <div className="atlas-controls"><div className="atlas-modes"><button className={mode==='3d'?'active':''} disabled={!allowed} onClick={()=>M('3d')} aria-pressed={mode==='3d'}><Box size={16}/>3D</button><button className={mode==='2d'?'active':''} onClick={()=>M('2d')} aria-pressed={mode==='2d'}><Map size={16}/>2D</button></div><div className="atlas-compass"><Compass size={24} strokeWidth={1}/><span>N</span></div></div>
   {mode==='3d'&&visible?<Suspense fallback={<div className="atlas-loading">{tr('Preparing the atlas…','Chargement de l’atlas…','جارٍ تحميل الأطلس…')}</div>}><AtlasScene destinations={destinations} selected={chosen?.id} onSelect={onSelect} onFailure={()=>{M('2d');A(false)}} lang={lang} angle={angle} progress={progress} focus={focus}/></Suspense>:visible?<TravelMap destinations={destinations} selected={chosen?.id} onSelect={onSelect} fitOverview/>:<div className="atlas-loading">{tr('Preparing the atlas…','Chargement de l’atlas…','جارٍ تحميل الأطلس…')}</div>}
   <div className="atlas-footer"><div className="atlas-regions">{(['all','north','south'] as const).map((f,i)=><button key={f} disabled={mode!=='3d'} aria-pressed={focus===f} onClick={()=>{F(f);if(f==='all')G(0);else{const d=destinations.find(d=>f==='north'?d.id==='algiers':d.id==='djanet')||destinations.find(d=>f==='north'?d.lat>33:d.lat<30);if(d)onSelect(d.id)}}}>{[tr('Overview','Vue générale','نظرة عامة'),tr('North','Nord','الشمال'),tr('Sahara','Sahara','الصحراء')][i]}</button>)}</div>{mode==='3d'&&<div className="atlas-rotate"><button aria-label="Rotate atlas left" onClick={()=>G(a=>a-.28)}><RotateCcw size={17}/></button><button aria-label="Rotate atlas right" onClick={()=>G(a=>a+.28)}><RotateCw size={17}/></button></div>}</div>
   <p className="atlas-attribution">Natural Earth · generalized boundaries {mode==='3d'&&'· stylized depth, not measured elevation'}</p>
  </div>
  {chosen&&<aside className="atlas-inspector" key={chosen.id}><div className="atlas-photo"><DestinationImage id={chosen.id} name={titleFor(chosen,lang)}/><span><MapPin size={13}/> {chosen.region}</span></div><div className="atlas-info"><select aria-label={t.destinations} value={chosen.id} onChange={e=>onSelect(e.target.value)}>{destinations.map(d=><option key={d.id} value={d.id}>{titleFor(d,lang)}</option>)}</select><h3>{titleFor(chosen,lang)}</h3><p>{descFor(chosen,lang)}</p><Link className="atlas-detail" href={'/destination/'+chosen.id+'/'}>{t.details}<span><ArrowUpRight size={21}/></span></Link></div></aside>}
 </div>
}
