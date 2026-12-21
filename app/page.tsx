import Link from "next/link";
import UpdatesSection from "@/components/UpdatesSection";

const services = [
  { number: "01", title: "Aadhaar Services", text: "Application support, updates and essential Aadhaar-related assistance.", href: "/services/aadhaar" },
  { number: "02", title: "PAN Card Services", text: "New PAN applications, corrections and documentation guidance.", href: "/services/pan-card" },
  { number: "03", title: "Online Applications", text: "Admission, recruitment, scholarship and examination applications.", href: "/services/online-form" },
  { number: "04", title: "Government Services", text: "Help with public services, schemes and essential certificates.", href: "/services/government" },
  { number: "05", title: "Education Services", text: "Student forms, admissions, examinations and scholarship support.", href: "/services/education" },
  { number: "06", title: "Job & Vacancy Forms", text: "Application assistance for government and private opportunities.", href: "/services/job-vacancy" },
  { number: "07", title: "Railway Services", text: "Convenient assistance with railway and travel-related services.", href: "/services/railway" },
  { number: "08", title: "Digital & Print", text: "Document preparation, printing, scanning and digital assistance.", href: "/services/digital-print" },
];

export default function Home() {
  return (
    <main className="home-page premium-home">
      <section className="premium-hero">
        <div className="premium-hero-inner">
          <div className="premium-hero-copy">
            <div className="eyebrow"><span /> YOUR LOCAL DIGITAL SERVICE PARTNER</div>
            <h1>Essential services.<br /><em>Made simple.</em></h1>
            <p className="premium-hero-description">Reliable assistance for online applications, government services and everyday digital needs — all in one place.</p>
            <div className="premium-hero-actions">
              <Link href="/services" className="premium-button premium-button-dark">Explore our services <span>↗</span></Link>
              <Link href="/contact" className="premium-text-link">Speak with our team <span>→</span></Link>
            </div>
            <div className="premium-proof">
              <div><strong>50<span>+</span></strong><small>Services supported</small></div>
              <i />
              <div><strong>1,000<span>+</span></strong><small>Applications assisted</small></div>
              <i />
              <div><strong>Local</strong><small>Friendly support</small></div>
            </div>
          </div>
          <aside className="premium-hero-panel">
            <div className="hero-panel-top"><span>ABOUT SHIVAM ONLINE HUB</span><span>SIDHI · MADHYA PRADESH</span></div>
            <div className="hero-panel-copy">
              <h2>Your local partner for essential digital services.</h2>
              <p>We help individuals and families navigate online applications, public services and everyday digital tasks with clarity and care.</p>
              <Link href="/about" className="premium-text-link">Discover our approach <span>↗</span></Link>
            </div>
            <div className="hero-panel-bottom"><span>LOCAL KNOWLEDGE. PERSONAL SUPPORT.</span><span>01 / 01</span></div>
          </aside>
        </div>
        <div className="premium-hero-foot"><span>PERSONAL ASSISTANCE</span><span>TRANSPARENT PROCESS</span><span>COMMUNITY FIRST</span></div>
      </section>

      <UpdatesSection />

      <section className="premium-services-section">
        <div className="premium-section-head">
          <div><div className="eyebrow"><span /> WHAT WE CAN HELP WITH</div><h2>Services built around<br /><em>your everyday needs.</em></h2></div>
          <p>From essential identity services to online applications, get dependable assistance without the confusion.</p>
        </div>
        <div className="premium-service-grid">
          {services.map((service) => (
            <Link href={service.href} className="premium-service-card" key={service.number}>
              <div className="premium-card-top"><span>{service.number}</span><span className="premium-card-arrow">↗</span></div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <span className="premium-card-bottom">EXPLORE SERVICE <b>→</b></span>
            </Link>
          ))}
        </div>
        <div className="premium-centered-action"><Link href="/services" className="premium-button premium-button-outline">View all services <span>↗</span></Link></div>
      </section>

      <section className="premium-trust-section">
        <div className="premium-trust-intro"><div className="eyebrow"><span /> THE SHIVAM STANDARD</div><h2>Good service starts<br />with <em>trust.</em></h2><p>We make digital processes easier to understand and simpler to complete, with helpful local assistance at every step.</p><Link href="/about" className="premium-text-link">Get to know us <span>→</span></Link></div>
        <div className="premium-trust-list">
          <article><span>01</span><div><h3>Clear guidance</h3><p>Understand the process, documents and next steps before you apply.</p></div></article>
          <article><span>02</span><div><h3>Personal assistance</h3><p>Get approachable support for forms and digital service requirements.</p></div></article>
          <article><span>03</span><div><h3>Convenient access</h3><p>Multiple essential services available through one local service point.</p></div></article>
        </div>
      </section>

      <section className="premium-cta-section"><div><div className="eyebrow"><span /> HERE TO MAKE IT EASIER</div><h2>Have a task in mind?<br /><em>Let’s get it done.</em></h2><p>Tell us what you need help with. Our team is ready to guide you.</p></div><Link href="/contact" className="premium-button premium-button-light">Contact Shivam Online Hub <span>↗</span></Link></section>
    </main>
  );
}
