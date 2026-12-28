'use client';
import {useState,useEffect,useMemo} from 'react';
import Link from 'next/link';
import {Search,SlidersHorizontal,Map,LayoutGrid,ArrowUpRight,Compass,Sun,Waves,Landmark,Mountain,Building2,Route} from 'lucide-react';
import {catalog,wilayas} from '../../lib/catalog';
import {labels} from '../../lib/i18n';
import {useApp} from '../../components/provider';
import PlaceTile from '../../components/place-tile';
import {hasPhoto} from '../../components/cards';
import Atlas from '../../components/atlas';
import TripPocket from '../../components/trip-pocket';
const categories=[['',Compass],['Desert',Sun],['Coast',Waves],['Heritage',Landmark],['Mountains',Mountain],['City',Building2]] as const;
const normalize=(v:string)=>v.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
export default function Explore(){
 const {t,lang,preferred}=useApp(),[query,Q]=useState(''),[kind,K]=useState(''),[wilaya,W]=useState(''),[region,R]=useState(''),[view,V]=useState<'atlas'|'list'>('list'),[selected,S]=useState('djanet');
 const tr=(en:string,fr:string,ar:string)=>lang==='fr'?fr:lang==='ar'?ar:en;
 useEffect(()=>{const p=new URLSearchParams(location.search);Q(p.get('q')||'');K(p.get('kind')||'');W(p.get('wilaya')||'');if(p.get('view')==='map')V('atlas');if(p.get('selected'))S(p.get('selected')!)},[]);
 const results=useMemo(()=>catalog.filter(d=>(!query||normalize([d.name,d.ar,d.region,wilayas[d.wilaya-1],d.description,d.fr,d.arabic].join(' ')).includes(normalize(query)))&&(!kind||d.kind===kind)&&(!wilaya||d.wilaya===+wilaya)&&(!region||d.region===region)).sort((a,b)=>Number(hasPhoto(b.id))-Number(hasPhoto(a.id))),[query,kind,wilaya,region]);
 const chosen=results.find(d=>d.id===selected)||results[0];
 function reset(){Q('');K('');W('');R('')}
 function onMap(id:string){S(id);V('atlas');setTimeout(()=>document.getElementById('explore-map')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'}),80)}
 return <main className="platform-explore platform-container">
  <div className="explore-title"><div><h1>{tr('Explore Algeria.','Explorer l’Algérie.','اكتشف الجزائر.')}</h1><p>{tr('Discover somewhere new. Save your favorites and start a journey.','Découvrez de nouveaux lieux, enregistrez vos favoris et préparez votre voyage.','اكتشف أماكن جديدة واحفظ مفضلاتك وابدأ رحلتك.')}</p></div><Link href="/directory/" className="quiet-action">{t.directory}<ArrowUpRight size={18}/></Link></div>
  <div className="explore-toolbar"><div className="atlas-search"><label className="search-input"><Search size={21}/><input placeholder={t.search} value={query} onChange={e=>Q(e.target.value)} aria-label={t.search}/></label><select aria-label="Region" value={region} onChange={e=>R(e.target.value)}><option value="">{tr('All regions','Toutes les régions','كل المناطق')}</option>{['Central','East','West','Sahara'].map(x=><option key={x}>{x}</option>)}</select><select aria-label="Wilaya" value={wilaya} onChange={e=>W(e.target.value)}><option value="">{tr('All wilayas','Toutes les wilayas','كل الولايات')}</option>{wilayas.map((w,i)=><option key={i} value={i+1}>{w}</option>)}</select><button className="reset-filter" onClick={reset}><SlidersHorizontal size={17}/>{t.reset}</button></div>
  <div className="explore-filter-line"><div className="landscape-filters">{categories.map(([k,Icon])=><button key={k} aria-pressed={kind===k} onClick={()=>K(k)}><Icon size={18}/>{k?labels[k][lang]:tr('All places','Tous les lieux','كل الأماكن')}</button>)}</div><div className="view-switch"><button aria-label="List view" aria-pressed={view==='list'} onClick={()=>V('list')}><LayoutGrid size={18}/>{tr('Places','Lieux','أماكن')}</button><button aria-label="Map view" aria-pressed={view==='atlas'} onClick={()=>V('atlas')}><Map size={18}/>{tr('Map','Carte','خريطة')}</button></div></div></div>
  <div className="explore-count" aria-live="polite"><strong>{results.length} {t.destinations.toLowerCase()}</strong>{preferred.length>0&&<Link href="/planner/"><Route size={17}/>{preferred.length} {tr('in your trip','dans votre voyage','في رحلتك')}<ArrowUpRight size={15}/></Link>}</div>
  {results.length?<>{view==='atlas'&&<div id="explore-map"><Atlas destinations={results} selected={chosen?.id} onSelect={S} compact/></div>}<div className="place-grid explorer-place-grid" key={query+kind+region+wilaya}>{results.map(d=><PlaceTile key={d.id} d={d} onMap={onMap}/>)}</div></>:<div className="empty-state"><Search size={36}/><h2>{t.noResults}</h2><button className="button dark" onClick={reset}>{t.reset}</button></div>}
  <TripPocket/>
 </main>
}
