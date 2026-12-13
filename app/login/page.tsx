"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, GraduationCap } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  useEffect(()=>{ if (new URLSearchParams(window.location.search).get("error")==="confirmation") setError("That confirmation link could not be completed. Please try registering again or contact support."); },[]);

  async function handleSubmit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const supabase=createClient();
    const {error:loginError}=await supabase.auth.signInWithPassword({email:email.trim(),password});
    setBusy(false);
    if(loginError){setError(loginError.message);return;}
    router.push("/app"); router.refresh();
  }

  return <main className="auth-shell">
    <Link href="/" className="brand"><span className="brand-mark"><GraduationCap/></span><span>everything<span className="brand-accent">campus</span></span></Link>
    <section className="auth-card">
      <Link href="/" className="back-link"><ArrowLeft size={14}/> Back home</Link>
      <div className="eyebrow">WELCOME BACK</div>
      <h1>Good to see you.</h1>
      <p className="auth-muted">Log in to pick up where campus life left off.</p>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>Email address<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email"/></label>
        <label>Password<input required type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password" autoComplete="current-password"/></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button-primary auth-submit" type="submit" disabled={busy}>{busy?"Logging in…":"Log in"} <ArrowRight size={16}/></button>
      </form>
      <p className="auth-switch">New to Everything Campus? <Link href="/register">Create an account</Link></p>
    </section>
    <small className="auth-footer">© 2026 Everything Campus · Built for student life</small>
  </main>;
}
