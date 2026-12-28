import type { Destination, Kind } from './catalog';
export type PlanConfig={start:string;days:number;travelers:number;budget:number;room:number;food:number;activity:number;transport:number;pace:'relaxed'|'balanced';interests:Kind[];preferred:string[];date:string};
export type Stop={day:number;id:string;note:'explore'|'transfer'|'return';distance:number};
export type Plan={config:PlanConfig;stops:Stop[];estimate:{hotel:number;food:number;activity:number;transport:number;total:number};unassigned:string[]};
export const defaults:PlanConfig={start:'algiers',days:5,travelers:2,budget:100000,room:6000,food:2200,activity:1000,transport:20000,pace:'balanced',interests:[],preferred:[],date:''};
export const distance=(a:Destination,b:Destination)=>{const r=Math.PI/180,dlat=(b.lat-a.lat)*r,dlon=(b.lng-a.lng)*r;const q=Math.sin(dlat/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dlon/2)**2;return Math.round(6371*2*Math.asin(Math.sqrt(q)))};
export function estimate(c:PlanConfig){const hotel=Math.max(0,c.days-1)*Math.ceil(c.travelers/2)*c.room,food=c.days*c.travelers*c.food,activity=c.days*c.travelers*c.activity,transport=c.transport;return {hotel,food,activity,transport,total:hotel+food+activity+transport}}
export function generate(c:PlanConfig,places:Destination[]):Plan{
 if(!Number.isInteger(c.days)||c.days<1||c.days>21||!Number.isInteger(c.travelers)||c.travelers<1||c.travelers>12||[c.budget,c.room,c.food,c.activity,c.transport].some(x=>!Number.isFinite(x)||x<0))throw new Error('Invalid trip configuration');
 const origin=places.find(p=>p.id===c.start);if(!origin)throw new Error('Unknown starting destination');
 const remaining=places.filter(p=>p.id!==origin.id&&(c.preferred.length?c.preferred.includes(p.id):!c.interests.length||c.interests.includes(p.kind)));
 const stops:Stop[]=[{day:1,id:origin.id,note:'explore',distance:0}];let current=origin;
 for(let day=2;day<=c.days;day++){
  const next=remaining.sort((a,b)=>distance(current,a)-distance(current,b))[0];
  if(next&&stops.filter(s=>s.id===current.id).length>=Math.min(current.days,c.pace==='relaxed'?2:1)){
   const km=distance(current,next);
   // Straight-line distance is not driving time. Add a transfer day for long legs.
   if(km>350&&day===c.days){stops.push({day,id:current.id,note:'explore',distance:0});continue}
   stops.push({day,id:next.id,note:km>350?'transfer':'explore',distance:km});current=next;remaining.splice(remaining.indexOf(next),1);
  }else stops.push({day,id:current.id,note:'explore',distance:0});
 }
 return {config:c,stops,estimate:estimate(c),unassigned:remaining.filter(x=>c.preferred.includes(x.id)).map(x=>x.id)};
}
export function reorder(plan:Plan,from:number,to:number,places:Destination[]):Plan{
 if(from<0||from>=plan.stops.length||to<0||to>=plan.stops.length)return plan;
 const rows=[...plan.stops];rows.splice(to,0,...rows.splice(from,1));return {...plan,stops:rows.map((s,i)=>{const a=places.find(d=>d.id===rows[i-1]?.id),b=places.find(d=>d.id===s.id),km=a&&b?distance(a,b):0;return {...s,day:i+1,distance:km,note:km>350?'transfer':'explore'}})};
}
