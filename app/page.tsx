"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import UpdatesSection from "@/components/UpdatesSection";

const services = [
  { icon: "🪪", title: "Aadhaar Services", text: "Aadhaar-related online services and application assistance.", category: "Identity" },
  { icon: "💳", title: "PAN Card Services", text: "New PAN applications, corrections and related assistance.", category: "Identity" },
  { icon: "📄", title: "Online Forms", text: "Admission, vacancy, scholarship and other online forms.", category: "Applications" },
  { icon: "🏛️", title: "Government Services", text: "Help with government schemes, certificates and applications.", category: "Government" },
  { icon: "🎓", title: "Education Services", text: "Admission, examination and scholarship assistance.", category: "Education" },
  { icon: "💼", title: "Job & Vacancy Forms", text: "Government and private recruitment application assistance.", category: "Applications" },
  { icon: "🚆", title: "Railway Services", text: "Railway ticket booking assistance and travel services.", category: "Travel" },
  { icon: "💡", title: "Bill Payment", text: "Electricity, mobile and other online bill payment assistance.", category: "Payments" },
  { icon: "🖨️", title: "Digital & Print Services", text: "Printing, scanning and document preparation.", category: "Digital" },
  { icon: "👷", title: "E-Shram Card", text: "E-Shram registration and related online assistance.", category: "Government" },
  { icon: "💚", title: "Ayushman Card", text: "Ayushman Card application and eligibility assistance.", category: "Government" },
  { icon: "🌾", title: "PM Kisan", text: "PM Kisan registration and related online services.", category: "Government" },
  { icon: "🏢", title: "Udyam Registration", text: "Udyam Registration and MSME-related assistance.", category: "Business" },
  { icon: "📑", title: "Income Certificate", text: "Income certificate application and document assistance.", category: "Certificates" },
  { icon: "📜", title: "Caste Certificate", text: "Caste certificate application and document assistance.", category: "Certificates" },
  { icon: "👨‍👩‍👧‍👦", title: "Samagra ID", text: "Samagra ID registration, correction and assistance.", category: "Government" },
  { icon: "🏦", title: "Bank Account Services", text: "Digital banking and account-related assistance.", category: "Payments" },
];

const highlights = [
  { icon: "🧾", title: "Online Applications", text: "Find help with forms, registrations and application processes." },
  { icon: "📚", title: "Education & Jobs", text: "Explore admission, scholarship, examination and vacancy services." },
  { icon: "🏛️", title: "Citizen Services", text: "Get assistance with certificates and selected government services." },
];

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return services.slice(0, 8);
    return services.filter((service) =>
      [service.title, service.text, service.category].some((value) =>
        value.toLowerCase().includes(query)
      )
    );
  }, [search]);

  return (
    <main className="v2-home">
      <section className="v2-hero">
        <div className="v2-hero-copy">
          <div className="v2-eyebrow"><span className="v2-live-dot" /> YOUR DIGITAL SERVICE PARTNER</div>
          <h1>Everyday services.<br /><span>Made simpler.</span></h1>
          <p className="v2-hero-description">
            Welcome to <strong>Shivam Online Hub</strong> — your Jan Suvidha Kendra for online applications,
            citizen services, education forms and digital assistance.
          </p>
          <div className="v2-hero-actions">
            <Link href="/services" className="v2-button v2-button-primary">Explore all services <span>↗</span></Link>
            <Link href="/contact" className="v2-button v2-button-secondary">Talk to us</Link>
          </div>
          <div className="v2-trust-row">
            <div><strong>17+</strong><span>Service categories</span></div>
            <i />
            <div><strong>One place</strong><span>Convenient assistance</span></div>
            <i />
            <div><strong>Personal</strong><span>Support when needed</span></div>
          </div>
        </div>

        <div className="v2-hero-art" aria-label="Online service portal illustration">
          <div className="v2-art-orbit v2-orbit-one" />
          <div className="v2-art-orbit v2-orbit-two" />
          <div className="v2-dashboard-card">
            <div className="v2-dashboard-top"><span>SHIVAM ONLINE HUB</span><span className="v2-dashboard-status">● ONLINE SERVICES</span></div>
            <div className="v2-dashboard-heading">How can we help today?</div>
            <div className="v2-dashboard-search"><span>⌕</span> Search a service <kbd>⌘ K</kbd></div>
            <div className="v2-dashboard-tiles">
              <div><span>🪪</span><b>Identity</b><small>Aadhaar · PAN</small></div>
              <div><span>📄</span><b>Applications</b><small>Forms · Jobs</small></div>
              <div><span>🏛️</span><b>Government</b><small>Cards · Schemes</small></div>
              <div><span>🎓</span><b>Education</b><small>Admission · Exams</small></div>
            </div>
            <div className="v2-dashboard-foot"><span className="v2-foot-check">✓</span><span>Helpful guidance for your online work</span></div>
          </div>
          <div className="v2-float-chip v2-chip-top"><span>✓</span> Simple process</div>
          <div className="v2-float-chip v2-chip-bottom"><span>✦</span> Digital assistance</div>
        </div>
      </section>

      <section className="v2-quick-strip" aria-label="Service information">
        <div><span>01</span><strong>Browse services</strong><small>Find the right category</small></div>
        <div><span>02</span><strong>Check details</strong><small>Know what you may need</small></div>
        <div><span>03</span><strong>Get assistance</strong><small>Contact our service desk</small></div>
      </section>

      <section className="v2-section v2-services-section">
        <div className="v2-section-heading">
          <div><span className="v2-section-kicker">SERVICES DIRECTORY</span><h2>What do you need <span>help with?</span></h2><p>Explore popular services or search by name to find what you are looking for.</p></div>
          <Link href="/services" className="v2-text-link">View all services <span>↗</span></Link>
        </div>

        <label className="v2-service-search">
          <span>⌕</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search Aadhaar, PAN, certificates, forms..." aria-label="Search services" />
          {search && <button type="button" onClick={() => setSearch("")} aria-label="Clear search">×</button>}
        </label>

        <div className="v2-service-grid">
          {filteredServices.map((service) => (
            <Link href="/services" className="v2-service-card" key={service.title}>
              <div className="v2-service-card-top"><span className="v2-service-icon">{service.icon}</span><span className="v2-card-arrow">↗</span></div>
              <span className="v2-service-category">{service.category}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </Link>
          ))}
        </div>
        {filteredServices.length === 0 && <div className="v2-empty-state">No matching service found. Try another keyword or view all services.</div>}
        <div className="v2-centered-action"><Link href="/services" className="v2-button v2-button-outline">Browse complete service directory <span>→</span></Link></div>
      </section>

      <div className="v2-updates-wrap"><UpdatesSection /></div>

      <section className="v2-section v2-help-section">
        <div className="v2-section-heading v2-centered-heading">
          <div><span className="v2-section-kicker">HERE TO MAKE IT EASIER</span><h2>Support for your <span>digital needs.</span></h2><p>Clear information and helpful assistance, all in one place.</p></div>
        </div>
        <div className="v2-highlight-grid">
          {highlights.map((item, index) => <article className="v2-highlight-card" key={item.title}><span className="v2-highlight-number">0{index + 1}</span><div className="v2-highlight-icon">{item.icon}</div><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </div>
      </section>

      <section className="v2-cta">
        <div><span className="v2-section-kicker">NEED A HAND?</span><h2>Let's get your online work <span>moving.</span></h2><p>Tell us what you need help with. We’ll guide you through the next step.</p></div>
        <Link href="/contact" className="v2-button v2-button-light">Contact Shivam Online Hub <span>↗</span></Link>
      </section>
    </main>
  );
}
