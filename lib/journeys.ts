import {defaults,generate,type PlanConfig} from './planner.ts';
import {catalog,type Lang} from './catalog.ts';
export type Journey={id:string;title:Record<Lang,string>;description:Record<Lang,string>;photo:string;start:string;places:string[];duration:number};
export const journeys:Journey[]=[
 {id:'coast',title:{en:'The Mediterranean escape',fr:'L’escapade méditerranéenne',ar:'رحلة إلى المتوسط'},description:{en:'Algiers, Roman-era Tipaza and the mountains of Béjaïa.',fr:'Alger, la Tipasa romaine et les montagnes de Béjaïa.',ar:'الجزائر العاصمة وتيبازة الرومانية وجبال بجاية.'},photo:'capcarbon',start:'algiers',places:['tipaza','bejaia'],duration:5},
 {id:'east',title:{en:'The ancient east',fr:'L’Est historique',ar:'الشرق التاريخي'},description:{en:'Bridges, Roman ruins and the quieter eastern coast.',fr:'Ponts, vestiges romains et littoral oriental.',ar:'جسور وآثار رومانية وشواطئ الشرق الهادئة.'},photo:'constantine',start:'constantine',places:['skikda','timgad','djemila'],duration:5},
 {id:'desert',title:{en:'Into the red Sahara',fr:'Au cœur du Sahara rouge',ar:'في قلب الصحراء الحمراء'},description:{en:'Djanet and the sandstone landscapes of Tassili, with local guidance.',fr:'Djanet et le Tassili, avec un accompagnement local.',ar:'جانت ومناظر الطاسيلي الصخرية مع مرشد محلي.'},photo:'tadrart',start:'djanet',places:['tassili'],duration:5}
];
export function journeyConfig(j:Journey,days:number,travelers:number):PlanConfig{return {...defaults,start:j.start,preferred:j.places,days,travelers,pace:'relaxed'};}
export function previewJourney(j:Journey,days:number,travelers:number){return generate(journeyConfig(j,days,travelers),catalog)}
