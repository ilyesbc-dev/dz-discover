'use client';
import {useState,useMemo} from 'react';
import Link from 'next/link';
import {ArrowUpRight,CalendarDays,Minus,Plus,Route,Users,Check} from 'lucide-react';
import {journeys,previewJourney} from '../lib/journeys';
import {catalog,titleFor} from '../lib/catalog';
import {DestinationImage} from './cards';
import {useApp} from './provider';
export default function JourneyComposer(){
 const {lang,t}=useApp(),[id,S]=useState('coast'),[days,D]=useState(5),[travelers,T]=useState(2);const j=journeys.find(x=>x.id===id)!;
 const plan=useMemo(()=>previewJourney(j,days,travelers),[j,days,travelers]);
 const tr=(en:string,fr:string,ar:string)=>lang==='fr'?fr:lang==='ar'?ar:en;
 const unique=[...new Set(plan.stops.map(s=>s.id))];
 return <div className="journey-composer">
   <div className="composer-controls"><div className="composer-top"><Route size={25} strokeWidth={1.5}/><h3>{tr('Make a journey','Créez votre voyage','أنشئ رحلتك')}</h3></div><p>{tr('Choose a route, time and group size. We’ll suggest a starting itinerary you can edit.','Choisissez un itinéraire, une durée et un groupe.','اختر مساراً ومدة وعدد المسافرين.')}</p>
    <div className="journey-options">{journeys.map(x=><button key={x.id} onClick={()=>{S(x.id);D(x.duration)}} aria-pressed={id===x.id} className={id===x.id?'active':''}><DestinationImage id={x.photo} name={x.title[lang]}/><span>{x.title[lang]}</span><i>{id===x.id?<Check size={15}/>:<ArrowUpRight size={15}/>}</i></button>)}</div>
    <div className="composer-field"><span><CalendarDays size={18}/>{t.days}</span><div className="stepper"><button aria-label="Fewer days" disabled={days<=2} onClick={()=>D(d=>d-1)}><Minus size={16}/></button><strong aria-live="polite">{days}</strong><button aria-label="More days" disabled={days>=14} onClick={()=>D(d=>d+1)}><Plus size={16}/></button></div></div>
    <div className="composer-field"><span><Users size={18}/>{t.travelers}</span><div className="stepper"><button aria-label="Fewer travelers" disabled={travelers<=1} onClick={()=>T(d=>d-1)}><Minus size={16}/></button><strong aria-live="polite">{travelers}</strong><button aria-label="More travelers" disabled={travelers>=12} onClick={()=>T(d=>d+1)}><Plus size={16}/></button></div></div>
   </div>
   <div className="composer-preview" key={id}><div className="composer-image"><DestinationImage id={j.photo} name={j.title[lang]}/><div><span>{days} {t.days.toLowerCase()} · {travelers} {t.travelers.toLowerCase()}</span><h3>{j.title[lang]}</h3></div></div><div className="composer-result"><div className="composer-route"><span><Route size={16}/> {tr('Suggested route','Itinéraire suggéré','المسار المقترح')}</span><div className="route-stations">{unique.map((i,n)=><div key={i}><i/><strong>{titleFor(catalog.find(d=>d.id===i)!,lang)}</strong></div>)}</div></div><p>{j.description[lang]}</p>{plan.unassigned.length>0&&<p className="composer-unassigned">{tr("Some route stops need more days.","Certaines étapes nécessitent plus de jours.","بعض المحطات تحتاج إلى أيام إضافية.")}</p>}<div className="composer-money"><div><small>{tr('Estimated trip budget','Budget estimé','الميزانية التقديرية')}</small><strong>{plan.estimate.total.toLocaleString(lang==='ar'?'ar-DZ':lang==='fr'?'fr-DZ':'en-DZ')} <small>DZD</small></strong><span>{tr('Illustrative costs, not booking prices.','Coûts indicatifs, sans réservation.','تكاليف تقديرية، وليست أسعار حجز.')}</span></div><Link className="travel-action" href={'/planner/?trip='+encodeURIComponent(JSON.stringify(plan.config))}>{tr('Customize','Personnaliser','تخصيص')}<ArrowUpRight size={20}/></Link></div></div></div>
 </div>
}
