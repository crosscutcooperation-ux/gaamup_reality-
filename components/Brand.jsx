import Link from 'next/link';

export default function Brand(){
  return <Link className="brand gaamup-brand" href="/" aria-label="GaamUP home"><img className="gaamup-logo" src="/assets/brand/gaamup-logo.webp" alt="GaamUP" width="1330" height="1182"/></Link>;
}
