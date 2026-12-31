import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Shivam Online Hub",
  description: "How Shivam Online Hub handles information shared through its website and contact channels.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="legal-page">
      <section className="legal-hero">
        <span>WEBSITE INFORMATION</span>
        <h1>Privacy Policy</h1>
        <p>A straightforward explanation of the information you may share when contacting Shivam Online Hub.</p>
      </section>
      <section className="legal-content">
        <div className="legal-card"><h2>1. Information you choose to share</h2><p>If you contact us by phone, WhatsApp, email or in person, you may choose to share your name, contact details and information needed to understand your service request. Please share only what is necessary.</p></div>
        <div className="legal-card"><h2>2. Website enquiry form</h2><p>The enquiry form on this website prepares a message and opens WhatsApp. It does not submit the form to a website database. You decide whether to send the prepared message in WhatsApp. WhatsApp then handles that message under its own terms and privacy policy.</p></div>
        <div className="legal-card"><h2>3. How information may be used</h2><p>Information you provide directly to the service centre may be used to respond to your enquiry, understand the service you need and assist with that request.</p></div>
        <div className="legal-card"><h2>4. Sensitive information</h2><p>Do not share passwords, OTPs, PINs or banking credentials. Before sending identity documents or other sensitive records, contact us to confirm whether they are required and the appropriate way to provide them.</p></div>
        <div className="legal-card"><h2>5. External websites</h2><p>Links on this website may take you to government portals, WhatsApp, email services or other third-party websites. Their privacy practices are governed by their own policies, not this notice.</p></div>
        <div className="legal-card"><h2>6. Cookies and website technology</h2><p>This website may use browser storage for its light or dark appearance preference. This notice does not claim that the website uses advertising or analytics tracking cookies.</p></div>
        <div className="legal-card"><h2>7. Questions</h2><p>If you have a question about information you have shared with the service centre, please <Link href="/contact">contact us</Link>.</p></div>
      </section>
      <div className="legal-back"><Link href="/">← Back to Home</Link></div>
    </main>
  );
}