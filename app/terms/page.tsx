import Link from "next/link";

export const metadata = {
  title: "Terms & Conditions | Shivam Online Hub",
  description: "Terms for using the Shivam Online Hub website and enquiry services.",
};

export default function TermsPage() {
  return (
    <main className="legal-page">
      <section className="legal-hero">
        <span>WEBSITE INFORMATION</span>
        <h1>Terms & Conditions</h1>
        <p>Please read these basic terms before using this website or requesting assistance.</p>
      </section>
      <section className="legal-content">
        <div className="legal-card"><h2>1. Website purpose</h2><p>This website provides information about the service categories offered by Shivam Online Hub – Jan Suvidha Kendra and ways to contact the service centre. A listing on this website does not guarantee that a particular service is available at the time of your enquiry.</p></div>
        <div className="legal-card"><h2>2. Enquiries and service requests</h2><p>Submitting an enquiry or contacting us does not by itself complete an application or confirm a booking. The service, required documents, availability and applicable charges should be discussed and confirmed before work begins.</p></div>
        <div className="legal-card"><h2>3. Correct information</h2><p>Please check the information and documents you provide before an application is submitted. Incorrect or incomplete details may lead to delays, rejection or other issues with the relevant portal or authority.</p></div>
        <div className="legal-card"><h2>4. Government and third-party decisions</h2><p>Government departments and other relevant authorities control their own eligibility rules, fees, processing times and final decisions. Shivam Online Hub cannot guarantee approval or a particular result.</p></div>
        <div className="legal-card"><h2>5. Service availability</h2><p>Some work depends on government portals, banks, payment providers, internet access and other third-party systems. Service availability may therefore change or be interrupted.</p></div>
        <div className="legal-card"><h2>6. Website content and external links</h2><p>We aim to keep the information on this website useful, but official requirements can change. Check the relevant official source where necessary. External websites are governed by their own terms and policies.</p></div>
        <div className="legal-card"><h2>7. Contact</h2><p>For questions about a service or these terms, please <Link href="/contact">contact Shivam Online Hub</Link>.</p></div>
      </section>
      <div className="legal-back"><Link href="/">← Back to Home</Link></div>
    </main>
  );
}