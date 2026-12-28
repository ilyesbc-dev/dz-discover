import {catalog} from '../lib/catalog';
import type {MetadataRoute} from 'next';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap {const base=process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/,'');if(!base)return [];return ['', '/explore','/planner','/culture','/directory','/credits',...catalog.map(d=>'/destination/'+d.id)].map(p=>({url:base+p+'/',changeFrequency:'monthly',priority:p===''?1:.7}));}
