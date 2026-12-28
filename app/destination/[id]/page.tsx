import {catalog} from '../../../lib/catalog';
import {notFound} from 'next/navigation';
import DestinationDetail from '../../../components/destination-detail';
export function generateStaticParams(){return catalog.map(d=>({id:d.id}))}
export async function generateMetadata({params}:{params:Promise<{id:string}>}){const {id}=await params;return {title:catalog.find(d=>d.id===id)?.name||'Destination'}}
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;const d=catalog.find(x=>x.id===id);if(!d)notFound();return <DestinationDetail d={d}/>}
