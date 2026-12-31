"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import UpdatesSection from "@/components/UpdatesSection";

const services = [
  { icon: "ID", title: "Aadhaar Services", text: "Aadhaar-related online services and application assistance.", category: "Identity" },
  { icon: "PAN", title: "PAN Card Services", text: "New PAN applications, corrections and related assistance.", category: "Identity" },
  { icon: "FORM", title: "Online Forms", text: "Admission, vacancy, scholarship and other online forms.", category: "Applications" },
  { icon: "GOV", title: "Government Services", text: "Help with government schemes, certificates and applications.", category: "Government" },
  { icon: "EDU", title: "Education Services", text: "Admission, examination and scholarship assistance.", category: "Education" },
  { icon: "JOB", title: "Job & Vacancy Forms", text: "Government and private recruitment application assistance.", category: "Applications" },
  { icon: "TRVL", title: "Railway Services", text: "Railway ticket booking assistance and travel services.", category: "Travel" },
  { icon: "BILL", title: "Bill Payment", text: "Electricity, mobile and other online bill payment assistance.", category: "Payments" },
  { icon: "PRINT", title: "Digital & Print Services", text: "Printing, scanning and document preparation.", category: "Digital" },
  { icon: "ES", title: "E-Shram Card", text: "E-Shram registration and related online assistance.", category: "Government" },
  { icon: "AYU", title: "Ayushman Card", text: "Ayushman Card application and eligibility assistance.", category: "Government" },
  { icon: "PM", title: "PM Kisan", text: "PM Kisan registration and related online services.", category: "Government" },
  { icon: "UDY", title: "Udyam Registration", text: "Udyam Registration and MSME-related assistance.", category: "Business" },
  { icon: "INC", title: "Income Certificate", text: "Income certificate application and document assistance.", category: "Certificates" },
  { icon: "CAST", title: "Caste Certificate", text: "Caste certificate application and document assistance.", category: "Certificates" },
  { icon: "SAM", title: "Samagra ID", text: "Samagra ID registration, correction and assistance.", category: "Government" },
  { icon: "BANK", title: "Bank Account Services", text: "Digital banking and account-related assistance.", category: "Payments" },
];

const highlights = [
  { icon: "APP", title: "Online Applications", text: "Find help with forms, registrations and application processes." },
  { icon: "EDU", title: "Education & Jobs", text: "Explore admission, scholarship, examination and vacancy services." },
  { icon: "GOV", title: "Citizen Services", text: "Get assistance with certificates and selected government services." },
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
          <div className="v2-eyebrow"><span className="v2-live-dot" /> JAN SUVIDHA KENDRA · DIGITAL SERVICE CENTRE</div>
          <h1>Digital services.<br /><span>Handled professionally.</span></h1>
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

        <aside className="v2-business-panel" aria-label="Shivam Online Hub service information">
          <div className="v2-business-panel-head">
            <div className="v2-business-mark">SOH</div>
            <div><strong>Shivam Online Hub</strong><small>Jan Suvidha Kendra</small></div>
          </div>
          <div className="v2-business-panel-rule" />
          <span className="v2-business-label">YOUR LOCAL DIGITAL SERVICE DESK</span>
          <h2>A service centre for your digital work.</h2>
          <p>Assistance for applications, registrations, certificates, payments and other online services.</p>
          <div className="v2-business-points">
            <div><span>01</span><strong>Application support</strong><small>Forms and registrations</small></div>
            <div><span>02</span><strong>Citizen services</strong><small>Documents and certificates</small></div>
            <div><span>03</span><strong>Digital assistance</strong><small>Online tasks and payments</small></div>
          </div>
          <Link href="/contact" className="v2-business-contact">Discuss your requirement <span>→</span></Link>
        </aside>
      </section>

      <section className="v2-quick-strip" aria-label="Service information">
        <div><span>01</span><strong>Browse services</strong><small>Find the right category</small></div>
        <div><span>02</span><strong>Check details</strong><small>Know what you may need</small></div>
        <div><span>03</span><strong>Get assistance</strong><small>Contact our service desk</small></div>
      </section>

      <section className="v2-section v2-services-section">
        <div className="v2-section-heading">
          <div><span className="v2-section-kicker">SERVICES DIRECTORY</span><h2>What do you need <span>help with?</span></h2><p>Browse the service categories available at Shivam Online Hub. Select a category to view service information.</p></div>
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
          <div><span className="v2-section-kicker">HERE TO MAKE IT EASIER</span><h2>Support for your <span>digital needs.</span></h2><p>Application support and digital assistance for individuals, students and families.</p></div>
        </div>
        <div className="v2-highlight-grid">
          {highlights.map((item, index) => <article className="v2-highlight-card" key={item.title}><span className="v2-highlight-number">0{index + 1}</span><div className="v2-highlight-icon">{item.icon}</div><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </div>
      </section>

      <section className="v2-cta">
        <div><span className="v2-section-kicker">NEED A HAND?</span><h2>Let's get your online work <span>moving.</span></h2><p>Contact our service centre to enquire about a service, documents and the application process.</p></div>
        <Link href="/contact" className="v2-button v2-button-light">Contact Shivam Online Hub <span>↗</span></Link>
      </section>
    </main>
  );
}
