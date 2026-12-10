import Link from 'next/link';

export default function Brand(){
  return <Link className="brand gaamup-brand" href="/" aria-label="GaamUP home"><img className="gaamup-logo" src="/assets/brand/gaamup-logo-transparent.webp" alt="GaamUP" width="1000" height="697"/></Link>;
}
