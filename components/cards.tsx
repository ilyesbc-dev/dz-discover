'use client';
import Link from 'next/link';
import {Heart,ArrowUpRight,MapPin,Compass} from 'lucide-react';
import {useApp} from './provider';
import {titleFor,descFor,photo,type Destination} from '../lib/catalog';
import {labels} from '../lib/i18n';
import credits from '../data/photos.json';
export const hasPhoto=(id:string)=>{const entry=(credits as Record<string,{error?:string;source?:string}>)[id];return !!entry?.source&&!entry.error};
export function DestinationImage({id,name,className=''}:{id:string;name:string;className?:string}){return hasPhoto(id)?<img className={className} src={photo(id)} alt={name} loading="lazy"/>:<div className={'image-placeholder '+className}><Compass size={38} strokeWidth={1}/><span>{name}</span><small>Photography coming soon</small></div>}
export function DestinationCard({d,compact=false}:{d:Destination;compact?:boolean}){const {lang,t,favorites,toggle}=useApp();const name=titleFor(d,lang);return <article className={'destination-card '+(compact?'compact':'')}><div className="destination-photo"><Link href={'/destination/'+d.id+'/'} aria-label={name}><DestinationImage id={d.id} name={name}/></Link><span className="category-tag">{labels[d.kind][lang]}</span><button className={'heart-button '+(favorites.includes(d.id)?'is-saved':'')} aria-label={favorites.includes(d.id)?'Remove '+name:'Save '+name} aria-pressed={favorites.includes(d.id)} onClick={()=>toggle(d.id)}><Heart size={19} fill={favorites.includes(d.id)?'currentColor':'none'}/></button></div><Link href={'/destination/'+d.id+'/'} className="card-caption"><div><div className="card-location"><MapPin size={12}/>{d.region} · {t.country}</div><h3>{name}</h3>{!compact&&<p>{lang==='en'?d.tagline:descFor(d,lang)}</p>}</div><ArrowUpRight size={24} strokeWidth={1.3}/></Link></article>}
