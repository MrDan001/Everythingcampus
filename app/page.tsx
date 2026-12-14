import Link from "next/link";
import { ArrowRight, BookOpen, Bell, BriefcaseBusiness, Car, GraduationCap, Heart, Home as HomeIcon, Laptop, MapPin, Menu, MoreHorizontal, Palette, Plus, Search, ShieldCheck, ShoppingCart, Utensils, Wrench, UserRound, Grid2X2, Store } from "lucide-react";

const categories = [
  { icon: ShoppingCart, name: "Products & Supplies", tone: "mint" },
  { icon: Laptop, name: "Tech & Gadgets", tone: "blue" },
  { icon: BookOpen, name: "Academic Services", tone: "yellow" },
  { icon: Wrench, name: "Repairs & Maintenance", tone: "lavender" },
  { icon: HomeIcon, name: "Accommodation & Housing", tone: "peach" },
  { icon: Car, name: "Transport & Travel", tone: "blue" },
  { icon: Palette, name: "Design & Creative", tone: "yellow" },
  { icon: Heart, name: "Health & Wellness", tone: "pink" },
  { icon: Utensils, name: "Food & Delivery", tone: "peach" },
  { icon: MoreHorizontal, name: "Other services", tone: "mint" },
];
const listings = [
  { type: "For sale", title: "Textbooks (100 Level)", price: "₦5,000", campus: "UNIPORT", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=85" },
  { type: "Service", title: "Laptop repairs", price: "From ₦3,000", campus: "RSU", image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=85" },
  { type: "Delivery", title: "Food and grocery runs", price: "From ₦1,000", campus: "UNIPORT", image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85" },
  { type: "Service", title: "Printing & photocopy", price: "₦50 / page", campus: "FUTO", image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=900&q=85" },
];

export default function Home() {
  return <main className="ec-home">
    <header className="ec-header">
      <Link href="/" className="ec-brand"><span className="ec-brand-mark"><GraduationCap size={27}/></span><span>Everything<br/>Campus</span></Link>
      <nav className="ec-nav"><a className="active" href="#">Home</a><Link href="/explore">Marketplace</Link><a href="#categories">Services</a><a href="#earn">Earn</a><a href="#about">About</a><Link href="/help">FAQs</Link></nav>
      <div className="ec-header-actions"><Link href="/login" className="ec-login">Login</Link><Link href="/register" className="ec-signup">Sign Up</Link><button className="ec-menu" aria-label="Open menu"><Menu size={23}/></button></div>
    </header>
    <section className="ec-hero">
      <div className="ec-hero-photo" role="img" aria-label="University students spending time together on campus"/>
      <div className="ec-hero-content">
        <span className="ec-kicker"><GraduationCap size={15}/> Campus life. Made easier.</span>
        <h1>Everything you need on campus, <em>in one place.</em></h1>
        <p>Buy, sell, request and offer services, find errands, and earn within your campus community.</p>
        <form className="ec-search" action="/explore"><Search size={20}/><input name="q" placeholder="Search for errands, services or products..." aria-label="Search marketplace"/><button type="submit">Search</button></form>
        <div className="ec-popular"><strong>Popular:</strong><Link href="/explore">Printing</Link><Link href="/explore">Food delivery</Link><Link href="/explore">Assignment help</Link><Link href="/explore">Phone repair</Link></div>
      </div><div className="ec-hero-note">Study · Connect · Thrive <span/></div>
    </section>
    <section className="ec-benefits" aria-label="Marketplace benefits">
      <div><Store/><span><strong>Campus marketplace</strong><small>Buy & sell easily</small></span></div><i/>
      <div><BriefcaseBusiness/><span><strong>Errands & services</strong><small>Get things done</small></span></div><i/>
      <div><GraduationCap/><span><strong>Earn on campus</strong><small>Offer your skills</small></span></div><i/>
      <div><ShieldCheck/><span><strong>Student community</strong><small>Built around campus life</small></span></div>
    </section>
    <section className="ec-section ec-categories" id="categories">
      <div className="ec-section-intro"><span className="ec-overline">EXPLORE CATEGORIES</span><h2>Discover what<br/>you need.</h2><p>From study essentials to everyday services, find it all on Everything Campus.</p><Link href="/explore" className="ec-dark-button">Browse all categories <ArrowRight size={16}/></Link></div>
      <div className="ec-category-grid">{categories.map(({icon:Icon,name,tone})=><Link href="/explore" className={"ec-category "+tone} key={name}><Icon size={29}/><strong>{name}</strong></Link>)}</div>
    </section>
    <section className="ec-section ec-listings">
      <div className="ec-listing-heading"><div><span className="ec-overline">TRENDING ON CAMPUS</span><h2>Popular listings</h2></div><Link href="/explore">View all listings <ArrowRight size={16}/></Link></div>
      <div className="ec-listing-grid">{listings.map(item=><Link href="/explore" className="ec-listing-card" key={item.title}><div className="ec-listing-image" style={{backgroundImage:`url("${item.image}")`}}><span>{item.type}</span></div><div className="ec-listing-details"><strong>{item.title}</strong><b>{item.price}</b><small><MapPin size={13}/>{item.campus}</small></div></Link>)}</div>
      <p className="ec-demo-note">Preview listings shown for illustration. Live campus listings will appear here.</p>
    </section>
    <section className="ec-community" id="earn"><div className="ec-community-copy"><span className="ec-overline">YOUR CAMPUS. YOUR COMMUNITY.</span><h2>Join a growing<br/>campus community.</h2><p>Post requests, offer services, find opportunities and be part of something bigger.</p><Link href="/register" className="ec-dark-button">Create free account <ArrowRight size={16}/></Link></div><div className="ec-community-points"><span><strong>✦</strong>Student-powered</span><span><strong>↗</strong>Earn on your time</span><span><strong>✓</strong>Campus-focused</span></div><div className="ec-community-photo" role="img" aria-label="Student using a phone on campus"/></section>
    <footer className="ec-footer" id="about"><div className="ec-footer-top"><div><Link href="/" className="ec-brand ec-footer-brand"><span className="ec-brand-mark"><GraduationCap size={27}/></span><span>Everything<br/>Campus</span></Link><p>Campus life. Made easier.</p></div><div><strong>Quick links</strong><Link href="/">Home</Link><Link href="/explore">Marketplace</Link><a href="#categories">Services</a><a href="#earn">Earn</a></div><div><strong>About</strong><a href="#about">About us</a><Link href="/help">FAQs</Link><Link href="/safety">Safety</Link><Link href="/contact">Contact</Link></div><div><strong>Get started</strong><Link href="/register">Create an account</Link><Link href="/login">Log in</Link><Link href="/help">Help centre</Link></div></div><div className="ec-footer-bottom"><span>© {new Date().getFullYear()} Everything Campus. All rights reserved.</span><span>Built for African campuses.</span></div></footer>
    <nav className="ec-bottom-nav" aria-label="Mobile navigation"><Link className="selected" href="/"><HomeIcon/><span>Home</span></Link><Link href="/explore"><Grid2X2/><span>Explore</span></Link><Link className="ec-post" href="/register"><Plus/><span>Post</span></Link><Link href="/login"><Bell/><span>Alerts</span></Link><Link href="/login"><UserRound/><span>Account</span></Link></nav>
  </main>;
}