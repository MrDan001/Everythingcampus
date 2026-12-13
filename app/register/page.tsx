"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, GraduationCap, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Institution = { id: string; name: string; short_name: string | null; city: string; state: string };

export default function RegisterPage() {
  const router = useRouter();
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [institutionId, setInstitutionId] = useState("");
  const [mode, setMode] = useState("both");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const supabase = createClient();
    supabase.from("institutions").select("id,name,short_name,city,state").eq("is_active", true).order("name")
      .then(({ data, error: loadError }) => {
        if (loadError) setError("We couldn't load the institution list. Please refresh and try again.");
        else setInstitutions((data ?? []) as Institution[]);
      });
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError(""); setMessage("");
    const supabase = createClient();
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
        data: { full_name: fullName.trim(), institution_id: institutionId, preferred_mode: mode },
      },
    });
    setBusy(false);
    if (signUpError) { setError(signUpError.message); return; }
    if (data.session) { router.push("/app"); router.refresh(); return; }
    setMessage("Your account has been created. Check your email for the confirmation link, then come back to log in.");
  }

  return <main className="auth-shell">
    <Link href="/" className="brand"><span className="brand-mark"><GraduationCap/></span><span>everything<span className="brand-accent">campus</span></span></Link>
    <section className="auth-card">
      <Link href="/" className="back-link"><ArrowLeft size={14}/> Back home</Link>
      <div className="eyebrow">YOUR CAMPUS COMMUNITY STARTS HERE</div>
      <h1>Create your account</h1>
      <p className="auth-muted">Join students getting things done and earning from their skills.</p>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>Full name<input required value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Your full name" autoComplete="name"/></label>
        <label>Email address<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email"/></label>
        <label>Create password<input required type="password" minLength={8} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters" autoComplete="new-password"/></label>
        <label>Your institution<select required value={institutionId} onChange={e=>setInstitutionId(e.target.value)}><option value="">Select your institution</option>{institutions.map(i=><option key={i.id} value={i.id}>{i.name} — {i.city}, {i.state}</option>)}</select></label>
        <div className="role-label">How would you like to use Everything Campus?</div>
        <div className="role-options">
          {([{value:"both",title:"Both",desc:"Request help and earn"},{value:"request",title:"Get help",desc:"Post errands and orders"},{value:"earn",title:"Earn",desc:"Offer skills and services"}]).map(item=><button key={item.value} type="button" className={mode===item.value?"role-option selected":"role-option"} onClick={()=>setMode(item.value)}><strong>{item.title}</strong><small>{item.desc}</small></button>)}
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        {message && <p className="form-success" role="status">{message}</p>}
        <button className="button button-primary auth-submit" type="submit" disabled={busy}>{busy?"Creating account…":"Create account"} <ArrowRight size={16}/></button>
        <p className="auth-legal"><ShieldCheck size={14}/> Student verification is required before accessing campus opportunities.</p>
      </form>
      <p className="auth-switch">Already have an account? <Link href="/login">Log in</Link></p>
    </section>
    <small className="auth-footer">© 2026 Everything Campus · Built for student life</small>
  </main>;
}
