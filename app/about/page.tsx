import Link from "next/link";

export const metadata = {
  title: "About Shivam Online Hub | Jan Suvidha Kendra, Pondi",
  description: "Learn about Shivam Online Hub, a local Jan Suvidha Kendra in Pondi, Sidhi, and the online assistance it offers.",
};

export default function AboutPage() {
  return (
    <main className="business-page about-page-v2 soh-about-refined">
      <section className="inner-page-hero">
        <div className="eyebrow"><span /> ABOUT THE CENTRE</div>
        <h1>Here to make online work <em>easier to understand.</em></h1>
        <p>Shivam Online Hub – Jan Suvidha Kendra is a local service centre in Pondi, offering assistance with everyday digital services and online applications.</p>
        <div className="page-breadcrumb"><Link href="/">Home</Link><span>/</span>About</div>
      </section>

      <section className="soh-about-intro section-wrap">
        <div className="soh-about-label"><span>SHIVAM ONLINE HUB</span><strong>Local service.<br />Clear guidance.</strong><small>GRAM POST PONDI · DISTRICT SIDHI</small></div>
        <div className="soh-about-copy">
          <span className="section-kicker">WHO WE ARE</span>
          <h2>One place to ask about a range of online services.</h2>
          <p>Online applications can be confusing, especially when requirements differ from one service to another. Shivam Online Hub brings a range of common digital and application-related assistance together at a local service centre.</p>
          <p>Whether you need help understanding an online form, a registration, a certificate-related request or another listed service, you can contact us to discuss what is available and what may be required.</p>
          <p>We believe the process should be explained in straightforward language, so you can make an informed decision before proceeding.</p>
          <Link href="/services" className="soh-about-link">See the service list <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="soh-about-how">
        <div className="section-wrap">
          <div className="soh-about-section-heading"><span className="section-kicker">HOW WE APPROACH THE WORK</span><h2>Helpful service starts with clear information.</h2></div>
          <div className="soh-about-values">
            <article><span>01</span><h3>Explain the process</h3><p>We aim to make the steps and requirements easier to understand before you begin.</p></article>
            <article><span>02</span><h3>Check before proceeding</h3><p>Service availability, required documents and applicable charges should be confirmed first.</p></article>
            <article><span>03</span><h3>Respect your information</h3><p>Share only what is needed for your request. Never disclose OTPs, passwords, PINs or banking credentials.</p></article>
          </div>
        </div>
      </section>

      <section className="soh-about-visit section-wrap">
        <div><span className="section-kicker">FIND THE CENTRE</span><h2>Visit or contact<br /><em>Shivam Online Hub.</em></h2><p>For a particular service, contact us first to check availability and what you should bring.</p></div>
        <div className="soh-about-contact-card">
          <div><small>ADDRESS</small><strong>Gram Post Pondi, Block Majhauli, District Sidhi</strong></div>
          <div><small>WORKING HOURS</small><strong>9:00 AM – 10:00 PM</strong></div>
          <div><small>PHONE / WHATSAPP</small><strong>+91 90985 69757</strong></div>
          <div className="soh-about-actions"><a href="tel:+919098569757">Call the centre</a><a href="https://wa.me/919098569757" target="_blank" rel="noreferrer">WhatsApp</a></div>
        </div>
      </section>

      <section className="contact-bottom-band"><div><span className="section-kicker">HAVE A QUESTION?</span><h2>Tell us what you<br /><em>need assistance with.</em></h2></div><Link href="/contact" className="button-light">Send an enquiry <span aria-hidden="true">→</span></Link></section>
    </main>
  );
}
