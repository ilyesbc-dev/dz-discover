'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {Route,ArrowRight,ArrowUpRight,X} from 'lucide-react';
import {useApp} from './provider';
import {catalog,titleFor} from '../lib/catalog';
import {DestinationImage} from './cards';
import {displayPhoto} from './place-tile';
export default function TripPocket(){
 const {t,lang,preferred,drop}=useApp(),[open,O]=useState(false);const ref=useRef<HTMLButtonElement>(null);
 const tr=(en:string,fr:string,ar:string)=>lang==='fr'?fr:lang==='ar'?ar:en;
 const selected=preferred.map(id=>catalog.find(d=>d.id===id)).filter(d=>d!==undefined);
 useEffect(()=>{if(!open)return;const esc=(e:KeyboardEvent)=>{if(e.key==='Escape'){O(false);ref.current?.focus()}};window.addEventListener('keydown',esc);return()=>window.removeEventListener('keydown',esc)},[open]);
 useEffect(()=>{if(selected.length===0)O(false)},[selected.length]);
 if(!selected.length)return null;
 return <aside className="trip-pocket">
  {open&&<section className="trip-pocket-panel" id="trip-pocket-panel" aria-label={tr('Your selected places','Vos destinations','وجهاتك')}>
    <div className="pocket-head"><div><h3>{tr('Your trip','Votre voyage','رحلتك')}</h3><p>{selected.length} {t.destinations.toLowerCase()}</p></div><button onClick={()=>{O(false);ref.current?.focus()}} aria-label={tr('Close trip','Fermer','إغلاق')}><X size={20}/></button></div>
    <div className="pocket-places">{selected.map(d=><div key={d.id}><DestinationImage id={displayPhoto(d)} name={titleFor(d,lang)}/><Link href={'/destination/'+d.id+'/'}><strong>{titleFor(d,lang)}</strong><small>{d.region}</small></Link><button onClick={()=>drop(d.id)} aria-label={tr('Remove from trip ','Retirer du voyage ','إزالة من الرحلة ')+titleFor(d,lang)}><X size={17}/></button></div>)}</div>
    <Link className="travel-action primary" href="/planner/">{t.build}<span><ArrowUpRight size={18}/></span></Link>
  </section>}
  <button ref={ref} className="trip-dock" aria-label={tr('Open trip pocket','Afficher votre voyage','اعرض رحلتك')} aria-expanded={open} aria-controls={open?'trip-pocket-panel':undefined} onClick={()=>O(v=>!v)}><Route size={21}/><span>{t.planner} <strong>{selected.length}</strong></span>{open?<X size={19}/>:<ArrowRight size={19}/>}</button>
 </aside>
}
