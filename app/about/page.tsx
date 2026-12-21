import Link from "next/link";

const values = [
  { number: "01", title: "Clear Guidance", text: "Understand the process, required documents and next steps before you apply." },
  { number: "02", title: "Personal Assistance", text: "Get approachable support for online forms and everyday digital service needs." },
  { number: "03", title: "Convenient Access", text: "Find assistance for multiple essential services at one local service point." },
];

export default function AboutPage() {
  return (
    <main className="about-page soh-about-page">
      <section className="soh-about-hero">
        <div className="eyebrow"><span /> ABOUT SHIVAM ONLINE HUB</div>
        <h1>Making digital services<br /><em>easier to access.</em></h1>
        <p>Local knowledge, clear information and helpful assistance for everyday digital needs.</p>
      </section>

      <section className="soh-founder-section">
        <div className="soh-founder-image">
          <img src="/shivam-gupta.jpg" alt="Shivam Gupta, founder of Shivam Online Hub" />
        </div>
        <div className="soh-founder-copy">
          <div className="eyebrow"><span /> MEET THE FOUNDER</div>
          <h2>Shivam Gupta</h2>
          <h3>Founder · Digital Service Provider</h3>
          <p>Shivam Online Hub was started in July 2026 with a simple goal: make online applications, public services and everyday digital tasks easier for people to navigate.</p>
          <p>We focus on practical assistance, clear guidance and a welcoming local service experience.</p>
          <div className="soh-about-actions">
            <Link href="/services" className="premium-button premium-button-dark">Explore services <span>↗</span></Link>
            <Link href="/contact" className="premium-text-link">Get in touch <span>→</span></Link>
          </div>
        </div>
      </section>

      <section className="soh-about-story">
        <div className="eyebrow"><span /> OUR PURPOSE</div>
        <h2>One place for<br /><em>everyday digital needs.</em></h2>
        <p>Shivam Online Hub is a local digital service centre offering assistance with online applications, identity-related services, government schemes, education forms and other digital tasks.</p>
        <div className="soh-about-values">
          {values.map((item) => <article key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </div>
      </section>

      <section className="soh-education-section">
        <div className="eyebrow"><span /> EDUCATION & BACKGROUND</div>
        <h2>A foundation in<br /><em>learning and technology.</em></h2>
        <div className="soh-education-grid">
          <article><span>DIPLOMA</span><h3>Electrical Engineering</h3><p>Shriram Institute of Technology, Jabalpur</p></article>
          <article><span>HIGHER SECONDARY</span><h3>Class 12 · Biology</h3><p>Higher Secondary Education</p></article>
          <article><span>SECONDARY</span><h3>Class 10</h3><p>Secondary School Education</p></article>
        </div>
      </section>

      <section className="soh-about-cta">
        <div className="eyebrow"><span /> LET'S GET STARTED</div>
        <h2>Need a hand with<br /><em>your next online task?</em></h2>
        <p>Explore the services available or speak with us about what you need.</p>
        <div className="soh-about-actions">
          <Link href="/services" className="premium-button premium-button-dark">View services <span>↗</span></Link>
          <Link href="/contact" className="premium-text-link">Contact us <span>→</span></Link>
        </div>
      </section>
    </main>
  );
}