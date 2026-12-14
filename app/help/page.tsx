import InfoPage from "../components/InfoPage";
import Link from "next/link";
export default function HelpPage(){return <InfoPage eyebrow="HELP CENTRE" title="A little help goes a long way." intro="Find answers to common questions about joining, discovering opportunities and using Everything Campus.">
<section><h2>Getting started</h2><p>Create an account with your institution details, then complete the student verification steps shown in your account. Some campus opportunities may only be available to verified students.</p><p><Link href="/register">Create your account →</Link></p></section>
<section><h2>Finding help and opportunities</h2><p>Explore campus listings to discover errands, products and student services. Check the details of a listing and communicate clearly before agreeing to an arrangement.</p><p><Link href="/explore">Explore the marketplace →</Link></p></section>
<section><h2>Offering a service or taking an errand</h2><p>Keep your profile accurate, describe what you can deliver and agree on scope, timing and price before starting. Only accept work you can reasonably complete.</p><p><Link href="/earn">Learn how to earn →</Link></p></section>
<section><h2>Payments and account issues</h2><p>Use the payment and status information shown inside the platform. Never share your password, verification code or private account credentials. If you need help with an active activity, use the support area in your signed-in account.</p><p><Link href="/login">Open your account →</Link></p></section>
</InfoPage>}
