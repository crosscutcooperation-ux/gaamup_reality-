import './globals.css';
import SiteProvider from '../components/SiteProvider.jsx';
import SiteEntrance from '../components/SiteEntrance.jsx';
export const metadata={title:{default:'GaamUP reality — Your next address',template:'%s — GaamUP reality'},description:'A journey to your next address. Discover homes through the GaamUP railway.',icons:{icon:'/assets/brand/gaamup-logo-transparent.webp'}};
export default function RootLayout({children}){
  return <html lang="en"><body><SiteEntrance/><SiteProvider>{children}</SiteProvider></body></html>;
}
