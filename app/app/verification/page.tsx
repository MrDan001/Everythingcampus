"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, FileCheck2, GraduationCap, ShieldCheck, UploadCloud } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Institution = { id:string; name:string };

export default function VerificationPage() {
  const router=useRouter();
  const [userId,setUserId]=useState("");
  const [institutionId,setInstitutionId]=useState("");
  const [institutions,setInstitutions]=useState<Institution[]>([]);
  const [studentEmail,setStudentEmail]=useState("");
  const [file,setFile]=useState<File|null>(null);
  const [status,setStatus]=useState("loading");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [message,setMessage]=useState("");

  useEffect(()=>{
    const supabase=createClient();
    async function load(){
      const {data:{user}}=await supabase.auth.getUser();
      if(!user){router.replace("/login");return;}
      setUserId(user.id);
      const [{data:profile},{data:schools},{data:verification}] = await Promise.all([
        supabase.from("profiles").select("institution_id,verification_status").eq("id",user.id).maybeSingle(),
        supabase.from("institutions").select("id,name").eq("is_active",true).order("name"),
        supabase.from("student_verifications").select("status,submitted_at").eq("user_id",user.id).order("submitted_at",{ascending:false}).limit(1).maybeSingle()
      ]);
      setInstitutionId(profile?.institution_id??"");
      setInstitutions((schools??[]) as Institution[]);
      setStatus(verification?.status??profile?.verification_status??"unverified");
    }
    load();
  },[router]);

  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();setError("");setMessage("");
    if(!institutionId){setError("Select your institution.");return;}
    if(!file){setError("Choose a student ID or other accepted proof document.");return;}
    if(file.size>5*1024*1024){setError("Your document must be 5 MB or smaller.");return;}
    const allowed=["application/pdf","image/jpeg","image/png"];
    if(!allowed.includes(file.type)){setError("Upload a PDF, JPG or PNG file.");return;}
    setBusy(true);
    const supabase=createClient();
    const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,"_");
    const path=`${userId}/${crypto.randomUUID()}-${safeName}`;
    const {error:uploadError}=await supabase.storage.from("student-verification-private").upload(path,file,{contentType:file.type,upsert:false});
    if(uploadError){setBusy(false);setError(uploadError.message);return;}
    const {error:insertError}=await supabase.from("student_verifications").insert({
      user_id:userId,institution_id:institutionId,method:"document",
      student_email:studentEmail.trim()||null,document_path:path
    });
    setBusy(false);
    if(insertError){
      await supabase.storage.from("student-verification-private").remove([path]);
      setError(insertError.message);return;
    }
    setStatus("pending");setMessage("Your verification document has been submitted securely. We'll review it and update your account.");
    setFile(null);
  }

  return <main className="auth-shell">
    <Link href="/" className="brand"><span className="brand-mark"><GraduationCap/></span><span>everything<span className="brand-accent">campus</span></span></Link>
    <section className="auth-card verification-card">
      <Link href="/app" className="back-link"><ArrowLeft size={14}/> Dashboard</Link>
      <div className="eyebrow"><ShieldCheck size={14}/> STUDENT VERIFICATION</div>
      <h1>Confirm your campus.</h1>
      <p className="auth-muted">Submit proof that you're currently a student. Your document is stored privately and only used for verification.</p>
      {status==="verified" ? <div className="verification-status success"><FileCheck2/> <div><strong>You're verified.</strong><small>Your student access is active.</small></div></div> :
      status==="pending" ? <div className="verification-status pending"><FileCheck2/> <div><strong>Review in progress</strong><small>Your submission is awaiting review. You don't need to submit it again.</small></div></div> :
      <form className="auth-form" onSubmit={submit}>
        <label>Institution<select required value={institutionId} onChange={e=>setInstitutionId(e.target.value)}><option value="">Select your institution</option>{institutions.map(i=><option key={i.id} value={i.id}>{i.name}</option>)}</select></label>
        <label>Institutional email (optional)<input type="email" value={studentEmail} onChange={e=>setStudentEmail(e.target.value)} placeholder="name@institution.edu.ng"/></label>
        <label className="upload-label">Student ID or proof document
          <span className="upload-box"><UploadCloud size={24}/><strong>{file?file.name:"Choose a document"}</strong><small>PDF, JPG or PNG · Maximum 5 MB</small><input type="file" accept=".pdf,image/jpeg,image/png" onChange={e=>setFile(e.target.files?.[0]??null)}/></span>
        </label>
        {error&&<p className="form-error" role="alert">{error}</p>}
        {message&&<p className="form-success" role="status">{message}</p>}
        <button className="button button-primary auth-submit" type="submit" disabled={busy}>{busy?"Submitting securely…":"Submit for verification"}</button>
      </form>}
      <p className="auth-legal"><ShieldCheck size={14}/> Never upload passwords, bank details or unrelated personal documents.</p>
    </section>
    <small className="auth-footer">© 2026 Everything Campus · Built for student life</small>
  </main>;
}
