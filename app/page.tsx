"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import UpdatesSection from "@/components/UpdatesSection";

const services = [
  { code: "ID", title: "Aadhaar Services", text: "Aadhaar-related online services and application assistance.", category: "Identity" },
  { code: "PAN", title: "PAN Card Services", text: "New PAN applications, corrections and related assistance.", category: "Identity" },
  { code: "FORM", title: "Online Forms", text: "Admission, vacancy, scholarship and other online forms.", category: "Applications" },
  { code: "GOV", title: "Government Services", text: "Help with government schemes, certificates and applications.", category: "Government" },
  { code: "EDU", title: "Education Services", text: "Admission, examination and scholarship assistance.", category: "Education" },
  { code: "JOB", title: "Job & Vacancy Forms", text: "Government and private recruitment application assistance.", category: "Applications" },
  { code: "TRAVEL", title: "Railway Services", text: "Railway ticket booking assistance and travel services.", category: "Travel" },
  { code: "BILL", title: "Bill Payment", text: "Electricity, mobile and other online bill payment assistance.", category: "Payments" },
  { code: "PRINT", title: "Digital & Print Services", text: "Printing, scanning and document preparation.", category: "Digital" },
  { code: "E-SHRAM", title: "E-Shram Card", text: "E-Shram registration and related online assistance.", category: "Government" },
  { code: "AYUSH", title: "Ayushman Card", text: "Ayushman Card application and eligibility assistance.", category: "Government" },
  { code: "PM", title: "PM Kisan", text: "PM Kisan registration and related online services.", category: "Government" },
  { code: "MSME", title: "Udyam Registration", text: "Udyam Registration and MSME-related assistance.", category: "Business" },
  { code: "INC", title: "Income Certificate", text: "Income certificate application and document assistance.", category: "Certificates" },
  { code: "CASTE", title: "Caste Certificate", text: "Caste certificate application and document assistance.", category: "Certificates" },
  { code: "SAMAGRA", title: "Samagra ID", text: "Samagra ID registration, correction and assistance.", category: "Government" },
  { code: "BANK", title: "Bank Account Services", text: "Digital banking and account-related assistance.", category: "Payments" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();
    return services.filter((service) =>
      !query || [service.title, service.text, service.category].some((value) => value.toLowerCase().includes(query))
    );
  }, [search]);

  return (
    <main className="v2-home soh-business-home">
      <section className="soh-business-hero">
        <div className="soh-hero-copy">
          <p className="soh-overline">SHIVAM ONLINE HUB <span>/</span> JAN SUVIDHA KENDRA</p>
          <h1>Online services.<br /><em>Personal assistance.</em></h1>
          <p className="soh-hero-lead">A local service centre in Pondi for help with online applications, registrations, certificates and everyday digital tasks.</p>
          <div className="soh-hero-links">
            <Link href="/services" className="soh-primary-link">View services <span>→</span></Link>
            <Link href="/contact" className="soh-secondary-link">Contact the centre</Link>
          </div>
          <div className="soh-business-facts">
            <div><strong>17</strong><span>Service categories</span></div>
            <div><strong>Local</strong><span>Service centre</span></div>
            <div><strong>Direct</strong><span>Enquiry & assistance</span></div>
          </div>
        </div>
        <aside className="soh-hero-identity">
          <div className="soh-identity-brand"><img src="/shivam-online-hub-logo.svg" alt="Shivam Online Hub logo" /></div>
          <div className="soh-identity-rule" />
          <p className="soh-overline">DIGITAL SERVICE CENTRE</p>
          <h2>Shivam Online Hub</h2>
          <p>Help with online forms, registrations, certificates and digital services.</p>
          <div className="soh-identity-meta"><span><strong>Location:</strong> Gram Post Pondi, Block Majhauli, Sidhi</span><span><strong>Hours:</strong> 9:00 AM – 10:00 PM</span><span><strong>Call:</strong> +91 90985 69757</span></div>
          <Link href="/contact">Make an enquiry <span>→</span></Link>
        </aside>
      </section>

      <section className="soh-process" aria-label="How to use the service directory">
        <div><span>01</span><p><strong>Select a service</strong><small>Browse the directory below.</small></p></div>
        <div><span>02</span><p><strong>Review requirements</strong><small>Check service information.</small></p></div>
        <div><span>03</span><p><strong>Contact the centre</strong><small>Ask about the next steps.</small></p></div>
      </section>

      <section className="soh-directory">
        <div className="soh-directory-heading">
          <div><p className="soh-overline">SERVICE DIRECTORY</p><h2>Services available</h2><p>Browse by service name or category. Contact us if you need help identifying the right service.</p></div>
          <Link href="/services" className="soh-directory-all">Complete service list →</Link>
        </div>
        <label className="soh-search"><span>Search</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Enter a service name..." aria-label="Search services" />{search && <button type="button" onClick={() => setSearch("")}>Clear</button>}</label>
        <div className="soh-service-list">
          {filteredServices.map((service) => <Link href={`/contact?service=${encodeURIComponent(service.title)}`} className="soh-service-row" key={service.title}>
            <span className="soh-service-code">{service.code}</span>
            <span className="soh-service-info"><strong>{service.title}</strong><small>{service.text}</small></span>
            <span className="soh-service-type">{service.category}</span>
            <span className="soh-service-arrow">→</span>
          </Link>)}
        </div>
        {filteredServices.length === 0 && <p className="soh-no-results">No matching service found. Try a different search.</p>}
      </section>

      <div className="v2-updates-wrap"><UpdatesSection /></div>

      <section className="soh-help-section" aria-labelledby="soh-help-title">
        <div className="soh-help-heading">
          <p className="soh-overline">BEFORE YOU VISIT</p>
          <h2 id="soh-help-title">A few useful things to know</h2>
          <p>Get the basic information before starting an application or visiting the service centre.</p>
        </div>
        <div className="soh-help-grid">
          <article><span>01</span><h3>Keep your documents ready</h3><p>Requirements vary by service. Contact us first to confirm which documents or details are needed for your request.</p></article>
          <article><span>02</span><h3>Ask about charges first</h3><p>Any applicable service or portal charges can vary. Please confirm the amount before proceeding with a service.</p></article>
          <article><span>03</span><h3>Final approval is not in our hands</h3><p>Government applications and certificates are decided by the relevant department or authority.</p></article>
        </div>
        <div className="soh-faq">
          <div><p className="soh-overline">COMMON QUESTIONS</p><h2>Need a little more clarity?</h2></div>
          <details><summary>How do I enquire about a service?</summary><p>Open the Contact page, fill in the enquiry form and continue to WhatsApp. You can also call the service centre directly.</p></details>
          <details><summary>What are the working hours?</summary><p>Shivam Online Hub is open from 9:00 AM to 10:00 PM.</p></details>
          <details><summary>Are all applications guaranteed to be approved?</summary><p>No. Approval, rejection and processing time are decided by the concerned department or portal. We can provide assistance with the application process.</p></details>
        </div>
      </section>

      <section className="soh-contact-band">
        <div><p className="soh-overline">SHIVAM ONLINE HUB</p><h2>Need assistance with an online service?</h2><p>Send an enquiry to discuss the service and the documents or information you may need.</p></div>
        <Link href="/contact">Contact the service centre <span>→</span></Link>
      </section>
    </main>
  );
}
