import Link from "next/link";
import { ArrowLeft, ArrowUpRight, GraduationCap } from "lucide-react";

type InfoPageProps = { eyebrow: string; title: string; intro: string; children: React.ReactNode };

export default function InfoPage({eyebrow,title,intro,children}:InfoPageProps) {
  return <main className="ec-info-page">
    <header className="ec-info-header">
      <Link href="/" className="ec-brand"><span className="ec-brand-mark"><GraduationCap size={27}/></span><span>Everything<br/>Campus</span></Link>
      <nav><Link href="/explore">Explore</Link><Link href="/how-it-works">How it works</Link><Link href="/safety">Safety</Link></nav>
      <div className="ec-info-actions"><Link href="/login">Log in</Link><Link className="ec-info-join" href="/register">Join campus <ArrowUpRight size={14}/></Link></div>
    </header>
    <section className="ec-info-hero"><Link className="ec-info-back" href="/"><ArrowLeft size={14}/> Back home</Link><span>{eyebrow}</span><h1>{title}</h1><p>{intro}</p></section>
    <article className="ec-info-content">{children}</article>
    <footer className="ec-footer ec-info-footer"><div className="ec-footer-top">
      <div><Link href="/" className="ec-brand ec-footer-brand"><span className="ec-brand-mark"><GraduationCap size={25}/></span><span>Everything<br/>Campus</span></Link><p>Your campus. Everything you need.</p></div>
      <div><strong>Explore</strong><Link href="/explore">Marketplace</Link><Link href="/explore#errands">Errands</Link><Link href="/explore#services">Services</Link><Link href="/explore#categories">Categories</Link></div>
      <div><strong>Everything Campus</strong><Link href="/earn">Earn on campus</Link><Link href="/how-it-works">How it works</Link><Link href="/safety">Safety</Link><Link href="/contact">Contact</Link></div>
      <div><strong>Your account</strong><Link href="/register">Join campus</Link><Link href="/login">Log in</Link><Link href="/help">Help centre</Link></div>
    </div><div className="ec-footer-bottom"><span>© {new Date().getFullYear()} Everything Campus. All rights reserved.</span><span>Made for campus communities.</span></div></footer>
  </main>;
}
