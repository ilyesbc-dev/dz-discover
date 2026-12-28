'use client';
import {useState} from 'react';
import Link from 'next/link';
import {Search,ArrowUpRight} from 'lucide-react';
import {wilayas,catalog} from '../../lib/catalog';
import {useApp} from '../../components/provider';
export default function Directory(){const [q,Q]=useState(''),{t}=useApp();return <main className="section page"><div className="page-heading"><span className="eyebrow">ALGERIA / ADMINISTRATIVE REGIONS</span><h1>{t.directory}<em>.</em></h1><p>69 wilayas in the 2026 territorial framework. The curated destination catalogue is still growing.</p></div><label className="search-input directory-search"><Search size={20}/><input placeholder="Search name or wilaya code" value={q} onChange={e=>Q(e.target.value)}/></label><div className="directory-grid">{wilayas.map((w,i)=>({w,i})).filter(({w,i})=>w.toLowerCase().includes(q.toLowerCase())||String(i+1).padStart(2,'0').includes(q)).map(({w,i})=>{const n=catalog.filter(d=>d.wilaya===i+1).length;return <Link href={'/explore/?wilaya='+(i+1)} key={i} className="directory-item"><span>{String(i+1).padStart(2,'0')}</span><div><h3>{w}</h3><small>{n?n+' destinations':'No curated guide yet'}</small></div><ArrowUpRight size={18}/></Link>})}</div><p className="source-note">The 2026 administrative framework includes additional wilayas; maps use generalized country-level boundaries, not administrative polygons.</p></main>}
