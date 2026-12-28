'use client';
import Link from 'next/link';
import {useRef,type PointerEvent} from 'react';
import {ArrowUpRight,Heart,Plus,Check,MapPin,CalendarDays} from 'lucide-react';
import {DestinationImage,hasPhoto} from './cards';
import {useApp} from './provider';
import {titleFor,descFor,type Destination} from '../lib/catalog';
import {labels} from '../lib/i18n';
const alternatePhoto:Record<string,string>={bejaia:'capcarbon'};
export const displayPhoto=(d:Destination)=>hasPhoto(alternatePhoto[d.id]||'')?alternatePhoto[d.id]:d.id;
export default function PlaceTile({d,onMap,large=false}:{d:Destination;onMap?:(id:string)=>void;large?:boolean}){
 const {lang,t,favorites,toggle,preferred,add,drop}=useApp();const ref=useRef<HTMLElement>(null),name=titleFor(d,lang);const saved=favorites.includes(d.id),inTrip=preferred.includes(d.id);
 function move(e:PointerEvent<HTMLElement>){if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=e.currentTarget.getBoundingClientRect();ref.current?.style.setProperty('--tilt-x',((e.clientY-r.top)/r.height-.5)*-4+'deg');ref.current?.style.setProperty('--tilt-y',((e.clientX-r.left)/r.width-.5)*4+'deg')}
 return <article className={'place-tile '+(large?'place-large':'')} ref={ref} onPointerMove={move} onPointerLeave={()=>{ref.current?.style.setProperty('--tilt-x','0deg');ref.current?.style.setProperty('--tilt-y','0deg')}}>
  <div className="place-visual"><Link href={'/destination/'+d.id+'/'} aria-label={name}><DestinationImage id={displayPhoto(d)} name={name}/></Link><span className="place-kind">{labels[d.kind][lang]}</span><button className={'place-heart '+(saved?'is-saved':'')} aria-label={saved?'Remove '+name:'Save '+name} aria-pressed={saved} onClick={()=>toggle(d.id)}><Heart size={19} strokeWidth={1.8} fill={saved?'currentColor':'none'}/></button>
    <button className={'place-add '+(inTrip?'in-trip':'')} aria-pressed={inTrip} aria-label={(inTrip?'Remove from trip ':'Add to trip ')+name} onClick={()=>inTrip?drop(d.id):add(d.id)}>{inTrip?<Check size={19}/>:<Plus size={19}/>}</button>
  </div>
  <div className="place-body"><div className="place-meta"><MapPin size={13}/>{d.region} · {t.country}</div><Link href={'/destination/'+d.id+'/'} className="place-name"><h3>{name}</h3><ArrowUpRight size={22}/></Link><p>{lang==='en'?d.tagline:descFor(d,lang)}</p><div className="place-bottom"><span><CalendarDays size={14}/>{d.days} {t.days.toLowerCase()}</span>{onMap&&<button onClick={()=>onMap(d.id)} aria-label={'Show '+name+' on atlas'}><MapPin size={14}/>{lang==='fr'?'Carte':lang==='ar'?'الخريطة':'On map'}</button>}</div></div>
 </article>
}
