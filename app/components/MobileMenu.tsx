"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function MobileMenu(){
  const [open,setOpen]=useState(false);
  return <>
    <button className="ec-menu" type="button" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>
      {open?<X size={23}/>:<Menu size={23}/>}
    </button>
    {open && <div className="ec-mobile-menu-backdrop" onClick={()=>setOpen(false)}>
      <nav className="ec-mobile-menu-panel" aria-label="Mobile navigation" onClick={e=>e.stopPropagation()}>
        <div className="ec-mobile-menu-head"><strong>Explore Everything Campus</strong><button type="button" aria-label="Close menu" onClick={()=>setOpen(false)}><X size={21}/></button></div>
        <Link href="/" onClick={()=>setOpen(false)}>Home</Link>
        <Link href="/explore" onClick={()=>setOpen(false)}>Explore campus</Link>
        <Link href="/explore#errands" onClick={()=>setOpen(false)}>Campus errands</Link>
        <Link href="/explore#services" onClick={()=>setOpen(false)}>Student services</Link>
        <Link href="/safety" onClick={()=>setOpen(false)}>Safety</Link>
        <Link href="/help" onClick={()=>setOpen(false)}>Help centre</Link>
        <div className="ec-mobile-menu-actions"><Link href="/login" onClick={()=>setOpen(false)}>Log in</Link><Link className="ec-mobile-menu-join" href="/register" onClick={()=>setOpen(false)}>Join campus <ArrowUpRight size={15}/></Link></div>
      </nav>
    </div>}
  </>;
}
