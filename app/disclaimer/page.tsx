import Link from "next/link";

export const metadata = {
  title: "Disclaimer | Shivam Online Hub",
  description: "Important information about the services and content listed by Shivam Online Hub.",
};

export default function DisclaimerPage() {
  return (
    <main className="legal-page">
      <section className="legal-hero">
        <span>WEBSITE INFORMATION</span>
        <h1>Disclaimer</h1>
        <p>Important information about the service listings and assistance described on this website.</p>
      </section>
      <section className="legal-content">
        <div className="legal-card"><h2>Independent service centre</h2><p>Shivam Online Hub – Jan Suvidha Kendra is presented as a local digital service and assistance centre. This website does not represent itself as a government department or government website.</p></div>
        <div className="legal-card"><h2>Government applications</h2><p>Assistance with an application does not mean that it will be approved. Eligibility checks, verification, processing and final decisions remain with the relevant department or authority.</p></div>
        <div className="legal-card"><h2>Fees and requirements</h2><p>Documents, official fees, service charges, eligibility conditions and deadlines can vary and may change. Please confirm current details with the service centre and the relevant official portal before proceeding.</p></div>
        <div className="legal-card"><h2>Availability and delays</h2><p>Some services depend on external portals, payment systems, banks or network availability. Delays or temporary unavailability may occur.</p></div>
        <div className="legal-card"><h2>Accuracy of information</h2><p>Website content is provided as general guidance and may not reflect the latest rule or notification. For a final or time-sensitive requirement, refer to the relevant official source.</p></div>
        <div className="legal-card"><h2>External links</h2><p>Links to third-party websites are provided for convenience. Shivam Online Hub does not control their content, availability or privacy practices.</p></div>
        <div className="legal-card"><h2>Questions</h2><p>If you need clarification about a listed service, please <Link href="/contact">contact the service centre</Link> before proceeding.</p></div>
      </section>
      <div className="legal-back"><Link href="/">← Back to Home</Link></div>
    </main>
  );
}