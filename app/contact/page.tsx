import InfoPage from "../components/InfoPage";
import Link from "next/link";
export default function ContactPage(){return <InfoPage eyebrow="CONTACT" title="We're here to help campus work better." intro="Need help with an account, a listing or an issue on the platform? Start with the support options available to you.">
<section><h2>Account and activity support</h2><p>For a question about your account, verification or an active errand or service, sign in and open the Support area. Include the relevant activity details so the team can understand the issue.</p><p><Link href="/login" className="ec-text-button">Sign in to get support</Link></p></section>
<section><h2>Before you contact support</h2><p>Never include your password, one-time login code, bank PIN or full payment-card details in a support message. Share only the information needed to explain the issue.</p></section>
<section><h2>Still getting started?</h2><p>Read the Help Centre for guidance on joining and using the platform.</p><p><Link href="/help" className="ec-text-button">Visit the Help Centre</Link></p></section>
</InfoPage>}
