import InfoPage from "../components/InfoPage";
import Link from "next/link";
export default function EarnPage(){return <InfoPage eyebrow="EARN ON CAMPUS" title="Your time and skills have value." intro="Find flexible ways to earn by helping other students and offering useful services within your campus community.">
<section><h2>Take on campus errands</h2><p>Help with suitable requests such as pickups, deliveries and everyday tasks. Review the request carefully and agree on the fee, expenses and timing before accepting.</p></section>
<section><h2>Offer a student service</h2><p>Turn a skill into a service listing. Explain what you offer, what the customer will receive, your expected delivery time and your pricing clearly.</p></section>
<section><h2>Build trust through good work</h2><p>Communicate respectfully, keep your commitments and complete accepted work as agreed. Your reliability helps other students feel confident working with you.</p></section>
<section><h2>Get started</h2><p>Create an account, choose your institution and complete the required student verification steps.</p><p><Link href="/register" className="ec-text-button">Join Everything Campus</Link></p></section>
</InfoPage>}
