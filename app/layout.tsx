import type { Metadata } from 'next';
import './globals.css';
import './experience.css';
import './platform.css';
import { AppProvider } from '../components/provider';
import { Header, Footer } from '../components/chrome';
export const metadata:Metadata={...(process.env.NEXT_PUBLIC_SITE_URL?{metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL)}:{}),title:{default:'DZ Discover — Algeria, beyond the expected',template:'%s | DZ Discover'},description:'An independent guide to Algeria. Explore real destinations, discover the Mediterranean and Sahara, and build your own itinerary.',openGraph:{title:'DZ Discover',description:'Algeria, beyond the expected',...(process.env.NEXT_PUBLIC_SITE_URL?{images:['/photos/hero.webp']}:{})},icons:{icon:'/favicon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body><AppProvider><Header/>{children}<Footer/></AppProvider></body></html>}
