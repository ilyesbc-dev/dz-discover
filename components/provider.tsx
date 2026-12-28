'use client';
import {createContext,useContext,useState,useEffect,type ReactNode} from 'react';
import {createClient,type Session} from '@supabase/supabase-js';
import {strings} from '../lib/i18n';
import type {Lang} from '../lib/catalog';
import type {Plan} from '../lib/planner';
const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const supabase=url&&key?createClient(url,key):null;
type Context={lang:Lang;setLang:(l:Lang)=>void;t:typeof strings.en;favorites:string[];toggle:(id:string)=>void;preferred:string[];add:(id:string)=>void;drop:(id:string)=>void;plans:Plan[];save:(p:Plan)=>void;removePlan:(i:number)=>void;session:Session|null;ready:boolean;notice:string};
const C=createContext<Context|null>(null);export const useApp=()=>{const x=useContext(C);if(!x)throw new Error('Provider missing');return x};
export function AppProvider({children}:{children:ReactNode}){const [lang,setLang]=useState<Lang>('en'),[favorites,F]=useState<string[]>([]),[preferred,P]=useState<string[]>([]),[plans,S]=useState<Plan[]>([]),[ready,R]=useState(false),[session,SS]=useState<Session|null>(null),[notice,N]=useState('');
 useEffect(()=>{try{const d=JSON.parse(localStorage.getItem('dz-discover-v1')||'{}');if(['en','fr','ar'].includes(d.lang))setLang(d.lang);if(!supabase){F(Array.isArray(d.favorites)?d.favorites:[]);P(Array.isArray(d.preferred)?d.preferred:[]);S(Array.isArray(d.plans)?d.plans:[])}}catch{}R(true);if(supabase){supabase.auth.getSession().then(x=>SS(x.data.session));const s=supabase.auth.onAuthStateChange((_,s)=>SS(s));return()=>s.data.subscription.unsubscribe()}},[]);
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';if(ready)try{localStorage.setItem('dz-discover-v1',JSON.stringify(supabase?{lang}:{lang,favorites,preferred,plans}))}catch{}},[lang,ready,favorites,preferred,plans]);
 useEffect(()=>{if(!supabase)return;F([]);S([]);P([]);if(!session)return;let active=true;Promise.all([supabase.from('favorites').select('destination_id').eq('user_id',session.user.id),supabase.from('itineraries').select('plan').eq('user_id',session.user.id).order('created_at',{ascending:false})]).then(([f,p])=>{if(active&&!f.error&&!p.error){F(f.data.map(x=>x.destination_id));S(p.data.map(x=>x.plan))}else if(active)N('Cloud data could not be loaded.')});return()=>{active=false}},[session?.user.id]);
 const toggle=(id:string)=>{const has=favorites.includes(id);F(f=>has?f.filter(x=>x!==id):[...f,id]);if(supabase&&session)void (has?supabase.from('favorites').delete().eq('user_id',session.user.id).eq('destination_id',id):supabase.from('favorites').insert({user_id:session.user.id,destination_id:id})).then(x=>{if(x.error){N(x.error.message);F(f=>has?[...f,id]:f.filter(x=>x!==id))}})};
 const save=(p:Plan)=>{S(v=>[p,...v]);if(supabase&&session)void supabase.from('itineraries').insert({user_id:session.user.id,plan:p}).then(x=>{if(x.error)N(x.error.message)})};
 const removePlan=(i:number)=>{const p=plans[i];S(v=>v.filter((_,j)=>j!==i));if(supabase&&session)void supabase.from('itineraries').delete().eq('user_id',session.user.id).eq('plan',JSON.stringify(p)).then(x=>{if(x.error)N(x.error.message)})};
 return <C.Provider value={{lang,setLang,t:strings[lang],favorites,toggle,preferred,add:id=>P(v=>v.includes(id)?v:[...v,id]),drop:id=>P(v=>v.filter(x=>x!==id)),plans,save,removePlan,session,ready,notice}}>{children}</C.Provider>}
