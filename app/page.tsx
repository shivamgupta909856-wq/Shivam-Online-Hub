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
  { code: "BANK", title: "Banking Assistance", text: "Digital banking and account-related assistance.", category: "Payments" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();
    return services.filter((service) => !query || [service.title, service.text, service.category].some((value) => value.toLowerCase().includes(query)));
  }, [search]);

  return (
    <main className="v2-home soh-business-home soh-home-refined">
      <section className="soh-business-hero">
        <div className="soh-hero-copy">
          <p className="soh-overline">SHIVAM ONLINE HUB <span>·</span> JAN SUVIDHA KENDRA</p>
          <h1>Online work,<br /><em>made simpler.</em></h1>
          <p className="soh-hero-lead">Need help with an online form, certificate, registration or digital service? Visit or contact our service centre in Pondi.</p>
          <div className="soh-hero-links">
            <Link href="/services" className="soh-primary-link">Browse services <span aria-hidden="true">→</span></Link>
            <Link href="/contact" className="soh-secondary-link">Talk to the centre</Link>
          </div>
          <div className="soh-business-facts">
            <div><strong>17</strong><span>Service categories</span></div>
            <div><strong>Pondi</strong><span>Our location</span></div>
            <div><strong>9 AM–10 PM</strong><span>Working hours</span></div>
          </div>
        </div>
        <aside className="soh-hero-identity">
          <div className="soh-identity-heading"><span className="soh-identity-mark" aria-hidden="true">SOH</span><div><strong>Shivam Online Hub</strong><small>Jan Suvidha Kendra</small></div></div>
          <div className="soh-identity-rule" />
          <p className="soh-overline">VISIT OR GET IN TOUCH</p>
          <h2>Local assistance<br />for everyday online work.</h2>
          <p>Ask us about the service you need, the documents to bring and the next steps.</p>
          <dl className="soh-identity-meta">
            <div><dt>Address</dt><dd>Gram Post Pondi, Block Majhauli, District Sidhi</dd></div>
            <div><dt>Hours</dt><dd>9:00 AM – 10:00 PM</dd></div>
            <div><dt>Phone / WhatsApp</dt><dd>+91 90985 69757</dd></div>
          </dl>
          <Link href="/contact" className="soh-identity-contact">Contact details and enquiry <span aria-hidden="true">→</span></Link>
        </aside>
      </section>

      <section className="soh-process" aria-label="How to get assistance">
        <div><span>01</span><p><strong>Find your service</strong><small>Search or browse the list.</small></p></div>
        <div><span>02</span><p><strong>Check what is needed</strong><small>Ask about documents and charges.</small></p></div>
        <div><span>03</span><p><strong>Get in touch</strong><small>Call, WhatsApp or send an enquiry.</small></p></div>
      </section>

      <section className="soh-directory">
        <div className="soh-directory-heading">
          <div><p className="soh-overline">SERVICE DIRECTORY</p><h2>How can we help?</h2><p>Search the services below. Choose one to send an enquiry about it.</p></div>
          <Link href="/services" className="soh-directory-all">View all services <span aria-hidden="true">→</span></Link>
        </div>
        <label className="soh-search"><span>Find a service</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="For example, PAN, certificate, form..." aria-label="Search services" />{search && <button type="button" onClick={() => setSearch("")}>Clear</button>}</label>
        <div className="soh-service-list">
          {filteredServices.map((service) => <Link href={`/contact?service=${encodeURIComponent(service.title)}`} className="soh-service-row" key={service.title}>
            <span className="soh-service-code">{service.code}</span>
            <span className="soh-service-info"><strong>{service.title}</strong><small>{service.text}</small></span>
            <span className="soh-service-type">{service.category}</span><span className="soh-service-arrow" aria-hidden="true">→</span>
          </Link>)}
        </div>
        {filteredServices.length === 0 && <p className="soh-no-results">No matching service found. Try another word or <Link href="/contact">contact us</Link>.</p>}
      </section>

      <div className="v2-updates-wrap"><UpdatesSection /></div>

      <section className="soh-help-section" aria-labelledby="soh-help-title">
        <div className="soh-help-heading"><p className="soh-overline">BEFORE YOU VISIT</p><h2 id="soh-help-title">A little preparation helps</h2><p>Every service can have different requirements. These quick checks can help avoid an unnecessary trip.</p></div>
        <div className="soh-help-grid">
          <article><span>01</span><h3>Check your documents</h3><p>Ask us which documents or details are needed for the service you want.</p></article>
          <article><span>02</span><h3>Confirm the charges</h3><p>Ask about applicable service and portal charges before work begins.</p></article>
          <article><span>03</span><h3>Keep your details safe</h3><p>Never share your password, OTP, PIN or banking credentials with anyone.</p></article>
        </div>
        <div className="soh-faq">
          <div><p className="soh-overline">COMMON QUESTIONS</p><h2>Before you get started</h2></div>
          <details><summary>How do I ask about a service?</summary><p>Choose a service from the list or open the Contact page. You can also call or WhatsApp the service centre.</p></details>
          <details><summary>What are the working hours?</summary><p>The service centre's working hours are 9:00 AM to 10:00 PM.</p></details>
          <details><summary>Can you guarantee approval of an application?</summary><p>No. Applications are reviewed and decided by the relevant department or authority. We can assist with the application process.</p></details>
        </div>
      </section>

      <section className="soh-contact-band"><div><p className="soh-overline">NEED A HAND?</p><h2>Tell us what you need help with.</h2><p>We’ll help you understand the available service and what to check next.</p></div><Link href="/contact">Contact the service centre <span aria-hidden="true">→</span></Link></section>
    </main>
  );
}
