import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Bell, BriefcaseBusiness, Car, Clock3, GraduationCap, Heart, Home as HomeIcon, Laptop, MapPin, Menu, MoreHorizontal, Palette, Plus, Search, ShieldCheck, ShoppingCart, Utensils, Wrench, UserRound, Grid2X2, Store, Zap } from "lucide-react";

const categories = [
  { icon: ShoppingCart, name: "Buy & sell", tone: "mint" },
  { icon: BriefcaseBusiness, name: "Errands", tone: "blue" },
  { icon: Laptop, name: "Tech services", tone: "yellow" },
  { icon: BookOpen, name: "Academic help", tone: "lavender" },
  { icon: Utensils, name: "Food & delivery", tone: "peach" },
  { icon: HomeIcon, name: "Accommodation", tone: "pink" },
  { icon: Car, name: "Transport", tone: "blue" },
  { icon: Palette, name: "Creative work", tone: "yellow" },
  { icon: Wrench, name: "Repairs", tone: "mint" },
  { icon: MoreHorizontal, name: "Explore all", tone: "peach" },
];
const products = [
  { title: "Recommended textbooks", price: "₦5,000", campus: "UNIPORT", tag: "Marketplace", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=85" },
  { title: "Laptop repair & setup", price: "From ₦3,000", campus: "RSU", tag: "Student service", image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=85" },
  { title: "Fresh meals & groceries", price: "From ₦1,000", campus: "UNIPORT", tag: "Food & delivery", image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=85" },
  { title: "Printing & photocopy", price: "₦50 / page", campus: "FUTO", tag: "Student service", image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=800&q=85" },
];
const errands = [
  { title: "Pick up a package from the gate", detail: "A quick pickup and drop-off", budget: "₦1,500", campus: "UNIPORT", time: "Posted recently" },
  { title: "Help me get lecture notes printed", detail: "Print and deliver to faculty", budget: "₦800", campus: "RSU", time: "Today" },
  { title: "Buy groceries from the market", detail: "A short shopping errand", budget: "₦2,000", campus: "FUTO", time: "Today" },
];
const services = [
  { title: "Graphics & flyer design", by: "Creative student", price: "From ₦2,500", icon: Palette },
  { title: "Assignment typing", by: "Academic support", price: "From ₦500", icon: BookOpen },
  { title: "Phone & laptop support", by: "Tech assistance", price: "Get a quote", icon: Laptop },
];

export default function Home() {
  return <main className="ec-home ec-campus-home">
    <header className="ec-header">
      <Link href="/" className="ec-brand"><span className="ec-brand-mark"><GraduationCap size={27}/></span><span>Everything<br/>Campus</span></Link>
      <nav className="ec-nav"><a className="active" href="#">Home</a><Link href="/explore">Explore</Link><a href="#errands">Errands</a><a href="#services">Services</a><a href="#earn">Earn</a></nav>
      <div className="ec-header-actions"><Link href="/login" className="ec-login">Log in</Link><Link href="/register" className="ec-signup">Join campus <ArrowUpRight size={14}/></Link><button className="ec-menu" aria-label="Open menu"><Menu size={23}/></button></div>
    </header>

    <section className="ec-campus-hero">
      <div className="ec-campus-hero-inner">
        <div className="ec-campus-hero-copy">
          <span className="ec-kicker"><GraduationCap size={15}/> BUILT FOR CAMPUS LIFE</span>
          <h1>Your campus.<br/><em>Everything you need.</em></h1>
          <p>Discover student services, get errands done, buy what you need and find ways to earn — all around your campus.</p>
          <form className="ec-search ec-campus-search" action="/explore"><Search size={20}/><input name="q" placeholder="Search products, errands, services..." aria-label="Search campus"/><button type="submit">Search</button></form>
          <div className="ec-campus-quick"><strong>Quick find</strong><Link href="/explore">Food</Link><Link href="/explore">Printing</Link><Link href="/explore">Errands</Link><Link href="/explore">Repairs</Link></div>
        </div>
        <div className="ec-campus-visual"><div className="ec-campus-photo"/><div className="ec-float-card ec-float-one"><span className="ec-float-icon"><Zap size={17}/></span><span><b>Need a hand?</b><small>Find help around campus</small></span></div><div className="ec-float-card ec-float-two"><span className="ec-float-icon"><GraduationCap size={17}/></span><span><b>Student powered</b><small>Skills, services & opportunities</small></span></div></div>
      </div>
    </section>

    <section className="ec-campus-pills"><div><Store/><span><b>Marketplace</b><small>Shop student listings</small></span></div><div><BriefcaseBusiness/><span><b>Campus errands</b><small>Get things done</small></span></div><div><GraduationCap/><span><b>Student services</b><small>Discover skills</small></span></div><div><ShieldCheck/><span><b>Campus community</b><small>Connect with students</small></span></div></section>

    <section className="ec-campus-section ec-campus-categories" id="categories">
      <div className="ec-campus-section-head"><div><span className="ec-overline">FIND YOUR WAY AROUND</span><h2>What are you looking for?</h2><p>Explore the things students need, offer and do every day.</p></div><Link href="/explore">All categories <ArrowRight size={16}/></Link></div>
      <div className="ec-category-grid">{categories.map(({icon:Icon,name,tone})=><Link href="/explore" className={"ec-category "+tone} key={name}><Icon size={27}/><strong>{name}</strong></Link>)}</div>
    </section>

    <section className="ec-campus-section ec-campus-errands" id="errands">
      <div className="ec-campus-section-head"><div><span className="ec-overline">HELP SOMEONE OUT. EARN ON YOUR TIME.</span><h2>Errands around campus</h2><p>Small tasks, real opportunities. Find a request or post one of your own.</p></div><Link href="/explore">Explore errands <ArrowRight size={16}/></Link></div>
      <div className="ec-errand-grid">{errands.map(item=><article className="ec-errand-card" key={item.title}><div className="ec-errand-card-top"><span><Clock3 size={13}/>{item.time}</span><span className="ec-open-dot">Open</span></div><h3>{item.title}</h3><p>{item.detail}</p><div className="ec-errand-card-bottom"><span><MapPin size={13}/>{item.campus}</span><b>{item.budget}</b></div><Link href="/login">View request <ArrowUpRight size={14}/></Link></article>)}</div>
      <div className="ec-inline-cta"><span>Have something you need done?</span><Link href="/register"><Plus size={16}/> Post an errand</Link></div>
    </section>

    <section className="ec-campus-section ec-campus-market">
      <div className="ec-campus-section-head"><div><span className="ec-overline">WHAT STUDENTS ARE DISCOVERING</span><h2>Marketplace picks</h2><p>Useful products and everyday services from around campus.</p></div><Link href="/explore">Visit marketplace <ArrowRight size={16}/></Link></div>
      <div className="ec-listing-grid">{products.map(item=><Link href="/explore" className="ec-listing-card" key={item.title}><div className="ec-listing-image" style={{backgroundImage:`url("${item.image}")`}}><span>{item.tag}</span></div><div className="ec-listing-details"><strong>{item.title}</strong><b>{item.price}</b><small><MapPin size={13}/>{item.campus}</small></div></Link>)}</div>
      <p className="ec-demo-note">Sample listings for homepage preview. Live listings will be connected as the marketplace launches.</p>
    </section>

    <section className="ec-campus-section ec-campus-services" id="services">
      <div className="ec-campus-section-head"><div><span className="ec-overline">SKILLS THAT MOVE CAMPUS</span><h2>Services by students</h2><p>Find talented students ready to help with their skills.</p></div><Link href="/explore">Explore services <ArrowRight size={16}/></Link></div>
      <div className="ec-service-grid">{services.map(({title,by,price,icon:Icon})=><Link href="/explore" className="ec-service-card" key={title}><span className="ec-service-icon"><Icon size={23}/></span><span className="ec-service-info"><b>{title}</b><small>{by}</small><strong>{price}</strong></span><ArrowUpRight className="ec-service-arrow" size={18}/></Link>)}</div>
    </section>

    <section className="ec-earn-banner" id="earn"><div><span className="ec-overline">TURN YOUR TIME & SKILLS INTO INCOME</span><h2>There's more than one way to earn on campus.</h2><p>Offer a service, take an errand or list something useful. Start with what you already know.</p><Link href="/register" className="ec-dark-button">Start earning <ArrowRight size={16}/></Link></div><div className="ec-earn-art"><div className="ec-earn-circle"><GraduationCap size={58}/></div><span>YOUR SKILLS<br/>HAVE VALUE.</span></div></section>

    <footer className="ec-footer" id="about"><div className="ec-footer-top"><div><Link href="/" className="ec-brand ec-footer-brand"><span className="ec-brand-mark"><GraduationCap size={27}/></span><span>Everything<br/>Campus</span></Link><p>Your campus. Everything you need.</p></div><div><strong>Explore</strong><Link href="/explore">Marketplace</Link><a href="#errands">Errands</a><a href="#services">Services</a><a href="#categories">Categories</a></div><div><strong>Everything Campus</strong><a href="#earn">Earn on campus</a><Link href="/help">How it works</Link><Link href="/safety">Safety</Link><Link href="/contact">Contact</Link></div><div><strong>Your account</strong><Link href="/register">Join campus</Link><Link href="/login">Log in</Link><Link href="/help">Help centre</Link></div></div><div className="ec-footer-bottom"><span>© {new Date().getFullYear()} Everything Campus. All rights reserved.</span><span>Made for campus communities.</span></div></footer>

    <nav className="ec-bottom-nav" aria-label="Mobile navigation"><Link className="selected" href="/"><HomeIcon/><span>Home</span></Link><Link href="/explore"><Grid2X2/><span>Explore</span></Link><Link className="ec-post" href="/register"><Plus/><span>Post</span></Link><Link href="/login"><Bell/><span>Alerts</span></Link><Link href="/login"><UserRound/><span>Account</span></Link></nav>
  </main>;
}
