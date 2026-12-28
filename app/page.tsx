'use client';
import {useState} from 'react';
import Link from 'next/link';
import {ArrowUpRight,MapPin,Compass,Mountain,Waves,Sun,Landmark,Building2,Map,Route,Heart} from 'lucide-react';
import {useApp} from '../components/provider';
import {catalog,titleFor,type Kind} from '../lib/catalog';
import {labels} from '../lib/i18n';
import PlaceTile from '../components/place-tile';
import JourneyComposer from '../components/journey-composer';
import Atlas from '../components/atlas';
import TripPocket from '../components/trip-pocket';
import TravelAction from '../components/travel-action';
const features=[
 {id:'djanet',photo:'dunes',label:'Desert',position:'50% 53%'},
 {id:'bejaia',photo:'capcarbon',label:'Coast',position:'50% 50%'},
 {id:'constantine',photo:'constantine',label:'City',position:'50% 50%'}
] as const;
const categories=[['',Compass],['Desert',Sun],['Coast',Waves],['Heritage',Landmark],['Mountains',Mountain],['City',Building2]] as const;
const priority=['djanet','bejaia','constantine','ghardaia','timimoun','algiers','oran','skikda','djurdjura'];
const ordered=[...catalog].sort((a,b)=>(priority.includes(a.id)?priority.indexOf(a.id):100)-(priority.includes(b.id)?priority.indexOf(b.id):100));
export default function Home(){
 const {t,lang,favorites,toggle}=useApp(),[feature,F]=useState(0),[kind,K]=useState<Kind|''>(''),[selected,S]=useState('djanet');
 const tr=(en:string,fr:string,ar:string)=>lang==='fr'?fr:lang==='ar'?ar:en;
 const current=features[feature],destination=catalog.find(d=>d.id===current.id)!;
 const places=ordered.filter(d=>!kind||d.kind===kind).slice(0,3);
 function onMap(id:string){S(id);document.getElementById('map')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
 return <main className="platform-home">
  <section className="discover-hero platform-container">
   <div className="discover-intro">

    <h1>{tr('Algeria,','Algérie,','الجزائر،')}<br/>{tr('beyond the','au-delà de','أبعد من')}<br/><em>{tr('expected.','l’attendu.','التوقعات.')}</em></h1>
    <p>{tr('Extraordinary places and journeys, closer than you think. Discover Algeria at your own pace.','Des lieux extraordinaires, plus proches que vous ne le pensez. Découvrez l’Algérie à votre rythme.','أماكن استثنائية أقرب مما تظن. اكتشف الجزائر على طريقتك.')}</p>
    <div className="hero-actions"><TravelAction href="/explore/">{tr('Explore places','Explorer','استكشف الأماكن')}</TravelAction><Link className="quiet-action" href="/planner/"><Route size={20}/>{tr('Plan a trip','Planifier','خطط لرحلة')}</Link></div>
    <div className="hero-regions"><span>{tr('Where would you go?','Où iriez-vous ?','إلى أين تود الذهاب؟')}</span><div className="hero-region-options">{features.map((f,i)=><button key={f.id} aria-pressed={i===feature} onClick={()=>F(i)}><img src={'/photos/'+f.photo+'.webp'} alt="" loading="lazy"/><span>{labels[f.label][lang]}</span></button>)}</div></div>
   </div>
   <div className="hero-view">
    <div className="hero-travel-photo"><img key={current.photo} className="hero-photo-enter" src={'/photos/'+current.photo+'.webp'} alt={titleFor(destination,lang)} style={{objectPosition:current.position}} fetchPriority="high"/><div className="hero-photo-shade"/><button className={'hero-save '+(favorites.includes(current.id)?'is-saved':'')} aria-pressed={favorites.includes(current.id)} aria-label={(favorites.includes(current.id)?'Remove ':'Save ')+titleFor(destination,lang)} onClick={()=>toggle(current.id)}><Heart size={22} fill={favorites.includes(current.id)?'currentColor':'none'}/></button>
     <div className="hero-photo-caption" key={current.id}><div><span><MapPin size={15}/>{current.id==='djanet'?'Tadrart Rouge':current.id==='bejaia'?'Cap Carbon':tr('Sidi M’Cid bridge','Pont Sidi M’Cid','جسر سيدي مسيد')}</span><h2>{titleFor(destination,lang)}</h2></div><Link href={'/destination/'+current.id+'/'} aria-label={t.details+' '+titleFor(destination,lang)}><ArrowUpRight size={28}/></Link></div>
    </div><Link href="/explore/?view=map" className="hero-map-link"><Map size={17}/><span>{tr('Open the interactive atlas','Ouvrir l’atlas interactif','افتح الأطلس التفاعلي')}</span><ArrowUpRight size={18}/></Link>
   </div>
  </section>
  <section className="discover-places platform-container" id="discover">
    <div className="platform-section-head"><div><h2>{tr('Find your next escape.','Votre prochaine escapade.','وجهتك القادمة.')}</h2><p>{tr('Places worth getting to know, from the coast to the desert.','Des lieux à découvrir, du littoral au désert.','أماكن تستحق الاكتشاف، من الساحل إلى الصحراء.')}</p></div><Link className="quiet-action" href={'/explore/'+(kind?'?kind='+kind:'')}>{t.all}<ArrowUpRight size={19}/></Link></div>
    <div className="landscape-filters" aria-label={t.filter}>{categories.map(([key,Icon])=><button key={key} aria-pressed={kind===key} onClick={()=>K(key)}><Icon size={19} strokeWidth={1.65}/>{key?labels[key][lang]:tr('All places','Tous les lieux','كل الأماكن')}</button>)}</div>
    <div className="place-grid home-place-grid" key={kind}>{places.map((d,i)=><PlaceTile key={d.id} d={d} onMap={onMap} large={i===0}/>)}</div>
   </section>
   <section className="platform-map-section" id="map"><div className="platform-container"><div className="platform-section-head"><div><h2>{tr('A different view of Algeria.','Un autre regard sur l’Algérie.','نظرة أخرى إلى الجزائر.')}</h2><p>{tr('Explore the geography. Select a destination and discover what’s around it.','Explorez la géographie et découvrez chaque destination.','استكشف الجغرافيا واختر وجهة لمعرفة ما حولها.')}</p></div><Link href="/explore/?view=map" className="quiet-action">{t.map}<ArrowUpRight size={19}/></Link></div><Atlas destinations={catalog} selected={selected} onSelect={S} compact/></div></section>
   <section className="platform-journeys platform-container" id="journeys"><div className="platform-section-head"><div><h2>{tr('A trip that feels like you.','Un voyage qui vous ressemble.','رحلة تشبهك.')}</h2><p>{tr('A little inspiration, a real starting point.','Un peu d’inspiration et un vrai point de départ.','بعض الإلهام وبداية حقيقية.')}</p></div><Link className="quiet-action" href="/planner/">{t.build}<ArrowUpRight size={19}/></Link></div><JourneyComposer/></section>
   <section className="platform-culture platform-container"><div className="culture-collage"><img src="/photos/ghardaia.webp" alt="The city of Ghardaïa" loading="lazy"/><img src="/photos/casbah.webp" alt="An alley in the historic Kasbah" loading="lazy"/></div><div><h2>{tr('Beyond the landscape.','Au-delà du paysage.','أبعد من المناظر.')}<br/><em>{tr('A living culture.','Une culture vivante.','ثقافة حيّة.')}</em></h2><p>{tr('Explore the architecture, traditions and stories that make each region of Algeria unforgettable.','Explorez l’architecture, les traditions et les histoires qui rendent chaque région unique.','اكتشف العمارة والتقاليد والحكايات التي تميّز كل منطقة.')}</p><TravelAction href="/culture/">{t.culture}</TravelAction></div></section>
  <TripPocket/>
 </main>
}
