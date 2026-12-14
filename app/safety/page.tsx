import InfoPage from "../components/InfoPage";
import Link from "next/link";
export default function SafetyPage(){return <InfoPage eyebrow="SAFETY ON CAMPUS" title="Look out for yourself and one another." intro="A safer campus marketplace starts with clear communication, careful decisions and respect between students.">
<section><h2>Verify who you are dealing with</h2><p>Use the platform's student verification process and review the profile information available to you. Verification is a helpful signal, not a guarantee of another person's actions.</p></section>
<section><h2>Agree on the details first</h2><p>Before accepting an errand or service, make sure the task, price, timing, delivery expectations and any reimbursable expenses are clearly understood.</p></section>
<section><h2>Keep personal information private</h2><p>Never share your password, one-time codes, bank PIN, card PIN or sensitive identity documents in chat. Only upload verification documents through the secure verification flow provided in your account.</p></section>
<section><h2>Choose safer meetups</h2><p>Where an in-person handover is needed, choose a public, familiar campus location and let someone you trust know your plans. Do not put yourself in a situation that feels unsafe.</p></section>
<section><h2>Report concerns</h2><p>If something feels suspicious, stop the interaction and use the reporting or support options available in your account. For immediate danger, contact the appropriate local emergency services or campus authorities.</p><p><Link href="/help" className="ec-text-button">Visit the Help Centre</Link></p></section>
</InfoPage>}
