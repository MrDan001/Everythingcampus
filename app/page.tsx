import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Camera, CheckCircle2, ChevronRight, Clock3, GraduationCap, MapPin, Package, Palette, Search, ShieldCheck, ShoppingBag, Sparkles, Star, Wallet, Zap } from "lucide-react";

const categories = [
  { icon: ShoppingBag, name: "Pickup & delivery", detail: "Food, parcels and shopping", tone: "mint" },
  { icon: BookOpen, name: "Academic support", detail: "Tutoring, typing and notes", tone: "blue" },
  { icon: Palette, name: "Creative services", detail: "Design, photo and video", tone: "peach" },
  { icon: Zap, name: "Everyday help", detail: "Laundry, printing and more", tone: "lavender" },
];

const tasks = [
  { category: "PICKUP & DELIVERY", title: "Help me pick up a package at the gate", campus: "University of Port Harcourt", budget: "₦1,500", time: "Posted 12 min ago", initials: "AO", color: "green" },
  { category: "CREATIVE SERVICES", title: "Need a clean flyer for my department event", campus: "Rivers State University", budget: "₦5,000", time: "Posted 35 min ago", initials: "CN", color: "purple" },
  { category: "ACADEMIC SUPPORT", title: "Looking for a 200-level maths tutor", campus: "University of Port Harcourt", budget: "₦3,000", time: "Posted 1 hr ago", initials: "IK", color: "orange" },
];

export default function Home() {
  return (
    <main>
      <div className="announcement"><Sparkles size={14}/> A better way to get things done on campus <span>Discover the marketplace <ArrowUpRight size={13}/></span></div>
      <header className="site-header">
        <Link href="/" className="brand"><span className="brand-mark"><GraduationCap size={22}/></span><span>everything<span className="brand-accent">campus</span></span></Link>
        <nav className="desktop-nav"><a href="#how-it-works">How it works</a><a href="#categories">Explore services</a><a href="#opportunities">Find opportunities</a></nav>
        <div className="header-actions"><Link className="login-link" href="/login">Log in</Link><Link className="button button-dark button-small" href="/register">Join the campus <ArrowRight size={15}/></Link></div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot"/> MADE FOR STUDENT LIFE</div>
          <h1>Your campus.<br/><span>Everything</span> you need.</h1>
          <p className="hero-description">The student-powered marketplace to get things done, offer your skills and earn money — all within your campus community.</p>
          <div className="hero-actions"><Link href="/register" className="button button-primary">Get started for free <ArrowRight size={17}/></Link><a href="#how-it-works" className="watch-link">See how it works <span><ChevronRight size={15}/></span></a></div>
          <div className="social-proof"><div className="avatar-stack"><i>O</i><i>A</i><i>M</i><i>+</i></div><div><div className="stars"><Star/><Star/><Star/><Star/><Star/></div><small>Built around the people who make campus life happen.</small></div></div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
          <div className="hero-card main-task-card">
            <div className="card-top"><span className="status-pill"><span/> OPEN REQUEST</span><span className="more-dots">•••</span></div>
            <div className="task-illustration"><div className="illustration-circle"><Package size={43}/></div><span className="sparkle s1">✳</span><span className="sparkle s2">✦</span></div>
            <p className="mini-label">QUICK ERRAND</p><h3>Pick up my lunch, please!</h3><p className="muted"><MapPin size={13}/> UNIPORT · Choba campus</p>
            <div className="task-card-footer"><div><small>YOUR EARNING</small><strong>₦1,200</strong></div><span className="round-arrow"><ArrowUpRight size={18}/></span></div>
          </div>
          <div className="floating-note note-top"><span className="note-icon green-note"><CheckCircle2 size={17}/></span><div><strong>Task completed!</strong><small>Payment released</small></div></div>
          <div className="floating-note note-bottom"><span className="note-icon purple-note"><Wallet size={17}/></span><div><strong>Earn on your time</strong><small>Your skills have value</small></div></div>
          <div className="hero-sticker">CAMPUS<br/>CONNECTED <span>✳</span></div>
        </div>
      </section>

      <section className="trust-strip"><div><ShieldCheck size={18}/> Student-focused community</div><span/><div><MapPin size={18}/> Campus-based discovery</div><span/><div><Wallet size={18}/> Earn from your skills</div><span/><div><Zap size={18}/> Simple and convenient</div></section>

      <section className="section categories-section" id="categories">
        <div className="section-heading"><div><div className="eyebrow">ONE CAMPUS, MANY POSSIBILITIES</div><h2>Whatever you need,<br/><span>there's a student for that.</span></h2></div><Link href="/explore" className="text-link">Explore everything <ArrowUpRight size={16}/></Link></div>
        <div className="category-grid">{categories.map(({icon:Icon,name,detail,tone})=><Link href="/explore" className="category-card" key={name}><div className={"category-icon "+tone}><Icon size={22}/></div><h3>{name}</h3><p>{detail}</p><span className="category-arrow"><ArrowUpRight size={17}/></span></Link>)}</div>
      </section>

      <section className="opportunities-section" id="opportunities">
        <div className="section-heading"><div><div className="eyebrow">OPPORTUNITIES AROUND YOU</div><h2>Small tasks. Real earnings.</h2><p className="section-subtitle">Find something you can help with, or post what you need done.</p></div><Link href="/explore" className="button button-outline">Browse opportunities <ArrowRight size={16}/></Link></div>
        <div className="task-list">{tasks.map((task)=><article className="task-row" key={task.title}><div className={"task-avatar "+task.color}>{task.initials}</div><div className="task-info"><span className="mini-label">{task.category}</span><h3>{task.title}</h3><p><MapPin size={13}/>{task.campus}<span className="dot-separator">·</span><Clock3 size={13}/>{task.time}</p></div><div className="task-budget"><small>OFFERED BUDGET</small><strong>{task.budget}</strong></div><Link href="/register" className="task-open"><ArrowUpRight size={18}/></Link></article>)}</div>
        <p className="demo-note">Sample opportunities shown for illustration. Live listings appear after launch.</p>
      </section>

      <section className="how-section" id="how-it-works"><div className="how-intro"><div className="eyebrow">CAMPUS LIFE, MADE EASIER</div><h2>One account.<br/><span>Two ways to win.</span></h2><p>Need a hand? Find someone nearby. Have a skill or free time? Turn it into an opportunity. You can do both.</p><Link href="/register" className="button button-primary">Be part of it <ArrowRight size={16}/></Link></div><div className="steps"><div className="step"><span>01</span><div><h3>Join your campus</h3><p>Create an account and verify that you're a student at your institution.</p></div><GraduationCap/></div><div className="step"><span>02</span><div><h3>Ask or offer</h3><p>Post an errand, discover a service, or list a skill you want to earn from.</p></div><Search/></div><div className="step"><span>03</span><div><h3>Get it done. Get paid.</h3><p>Agree on the price, follow progress and complete the task with confidence.</p></div><Wallet/></div></div></section>

      <section className="cta-section"><div className="cta-decoration">✳</div><div className="eyebrow">YOUR CAMPUS IS FULL OF POSSIBILITIES</div><h2>Make campus work<br/>better for everyone.</h2><p>Be among the first students to experience a more connected campus community.</p><Link href="/register" className="button button-white">Join Everything Campus <ArrowRight size={17}/></Link><small>Free to join · Made for tertiary students</small></section>
      <footer className="footer"><Link href="/" className="brand"><span className="brand-mark"><GraduationCap size={20}/></span><span>everything<span className="brand-accent">campus</span></span></Link><p>Your campus. Everything you need.</p><div className="footer-links"><a href="#how-it-works">How it works</a><a href="#categories">Explore</a><Link href="/safety">Safety</Link><Link href="/help">Help</Link><Link href="/contact">Contact</Link></div><small>© {new Date().getFullYear()} Everything Campus. Built for student life.</small></footer>
    </main>
  );
}