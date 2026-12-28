'use client';
import Link from 'next/link';
import {useRef,type PointerEvent,type ReactNode} from 'react';
import {ArrowUpRight} from 'lucide-react';
export default function TravelAction({href,children}:{href:string;children:ReactNode}){
 const ref=useRef<HTMLAnchorElement>(null);
 function move(e:PointerEvent<HTMLAnchorElement>){
  if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const r=e.currentTarget.getBoundingClientRect();
  ref.current?.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*9+'px');
  ref.current?.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*7+'px')
 }
 return <Link ref={ref} className="travel-action primary kinetic-action" href={href} onPointerMove={move} onPointerLeave={()=>{ref.current?.style.setProperty('--mx','0px');ref.current?.style.setProperty('--my','0px')}}>{children}<span><ArrowUpRight size={20}/></span></Link>
}
