'use client';

import {useEffect,useRef,type ReactNode,type PointerEvent} from 'react';
import Link from 'next/link';
import {ArrowUpRight,ArrowDown,ArrowRight} from 'lucide-react';

export function MagneticLink({href,children,variant='light',direction='diagonal',className=''}:{href:string;children:ReactNode;variant?:'light'|'dark';direction?:'diagonal'|'down'|'right';className?:string}){
 const ref=useRef<HTMLAnchorElement>(null);
 function move(e:PointerEvent<HTMLAnchorElement>){if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=e.currentTarget.getBoundingClientRect();ref.current?.style.setProperty('--mx',((e.clientX-r.left-r.width/2)*.13)+'px');ref.current?.style.setProperty('--my',((e.clientY-r.top-r.height/2)*.18)+'px')}
 function reset(){ref.current?.style.setProperty('--mx','0px');ref.current?.style.setProperty('--my','0px')}
 const Icon=direction==='down'?ArrowDown:direction==='right'?ArrowRight:ArrowUpRight;
 return <Link ref={ref} className={'orbit-link '+variant+' '+className} href={href} onPointerMove={move} onPointerLeave={reset}><span className="orbit-copy">{children}</span><span className="orbit-icon"><Icon size={26} strokeWidth={1.6}/></span></Link>
}

export function MotionRoot({children,className=''}:{children:ReactNode;className?:string}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{const root=ref.current;if(!root||matchMedia('(prefers-reduced-motion: reduce)').matches)return;let dispose=()=>{},active=true;
 Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([{gsap},{ScrollTrigger}])=>{
 if(!active)return;gsap.registerPlugin(ScrollTrigger);
 const ctx=gsap.context(()=>{
  for(const el of root.querySelectorAll<HTMLElement>('[data-reveal]')){
   if(el.getBoundingClientRect().top<0)continue;
   gsap.fromTo(el,{opacity:0,y:32},{opacity:1,y:0,duration:.85,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 91%',once:true}});
  }
  for(const el of root.querySelectorAll<HTMLElement>('[data-parallax]')){
   gsap.fromTo(el,{yPercent:-3},{yPercent:3,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:.65}});
  }
 },root);dispose=()=>ctx.revert();
 }).catch(()=>{});return()=>{active=false;dispose()}
 },[]);
 return <div ref={ref} className={className}>{children}</div>
}
