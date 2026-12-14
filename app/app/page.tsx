import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ArrowRight, GraduationCap, ShieldCheck, Home, Grid2X2, Plus, Bell, UserRound } from "lucide-react";

export default async function AppHomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, verification_status, preferred_mode")
    .eq("id", user.id)
    .maybeSingle();

  const firstName = profile?.full_name?.trim().split(/\\s+/)[0] || "student";

  return (
    <main className="auth-shell">
      <Link href="/" className="brand"><span className="brand-mark"><GraduationCap/></span><span>everything<span className="brand-accent">campus</span></span></Link>
      <section className="auth-card">
        <div className="eyebrow">YOUR CAMPUS SPACE</div>
        <h1>Welcome, {firstName}.</h1>
        <p className="auth-muted">Your Everything Campus account is ready. Complete student verification to unlock campus opportunities.</p>
        <div className="role-options">
          <div className="role-option selected"><strong>Account status</strong><small>{profile?.verification_status ?? "unverified"}</small></div>
          <div className="role-option"><strong>How you use EC</strong><small>{profile?.preferred_mode ?? "both"}</small></div>
        </div>
        <p className="auth-legal"><ShieldCheck size={14}/> Verification documents remain private and are only used for student review.</p>
        <Link href="/app/verification" className="button button-primary auth-submit">Continue to verification <ArrowRight size={16}/></Link>
        <form action="/auth/signout" method="post"><button className="button button-outline auth-submit" type="submit">Log out</button></form>
      </section>
      <small className="auth-footer">© 2026 Everything Campus · Built for student life</small>
      <nav className="ec-dashboard-bottom-nav" aria-label="Student dashboard navigation">
        <Link className="selected" href="/app"><Home/><span>Home</span></Link>
        <Link href="/explore"><Grid2X2/><span>Explore</span></Link>
        <Link className="ec-dashboard-post" href="/register"><Plus/><span>Post</span></Link>
        <Link href="/app/notifications"><Bell/><span>Alerts</span></Link>
        <Link href="/app/profile"><UserRound/><span>Account</span></Link>
      </nav>
    </main>
  );
}
