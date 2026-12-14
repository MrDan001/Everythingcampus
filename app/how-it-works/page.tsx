import InfoPage from "../components/InfoPage";
import Link from "next/link";
export default function HowItWorksPage(){return <InfoPage eyebrow="HOW IT WORKS" title="Campus life, made easier." intro="Everything Campus brings campus errands, student services and useful listings into one student-powered place.">
<section><h2>1. Join your campus</h2><p>Create an account and select your institution. Complete the student verification process to access eligible campus features.</p></section>
<section><h2>2. Discover what you need</h2><p>Browse listings for products, errands and services. Review the description, provider details, price and expected timing before you proceed.</p></section>
<section><h2>3. Request help or offer your skills</h2><p>Post an errand when you need a hand, or share a service you can provide. Students can participate as requesters and earners.</p></section>
<section><h2>4. Agree, communicate and complete</h2><p>Confirm the details with the other student, keep communication clear and follow the activity status and completion steps in your account.</p><p><Link href="/safety" className="ec-text-button">Read our safety guidance</Link></p></section>
</InfoPage>}
