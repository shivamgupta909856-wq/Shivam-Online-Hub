"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import UpdatesSection from "@/components/UpdatesSection";

const services = [
  ["01", "Aadhaar Services", "Identity", "Aadhaar-related online requests and application assistance."],
  ["02", "PAN Card Services", "Identity", "New PAN applications, corrections and related assistance."],
  ["03", "Online Forms", "Applications", "Admission, vacancy, scholarship and other online forms."],
  ["04", "Government Services", "Citizen services", "Online government services, schemes and applications."],
  ["05", "Education Services", "Education", "Student registration, examination and scholarship assistance."],
  ["06", "Job & Vacancy Forms", "Applications", "Online applications for government and private vacancies."],
  ["07", "Railway Services", "Travel", "Railway ticket booking assistance and related services."],
  ["08", "Bill Payment", "Payments", "Electricity, mobile and other supported bill payments."],
  ["09", "Digital & Print Services", "Digital", "Printing, scanning and document preparation."],
  ["10", "E-Shram Card", "Citizen services", "E-Shram registration and related online assistance."],
  ["11", "Ayushman Card", "Citizen services", "Ayushman card process and eligibility assistance."],
  ["12", "PM Kisan", "Citizen services", "PM Kisan registration and related online assistance."],
  ["13", "Udyam Registration", "Business", "Udyam registration assistance for eligible businesses."],
  ["14", "Income Certificate", "Certificates", "Online income certificate application assistance."],
  ["15", "Caste Certificate", "Certificates", "Online caste certificate application assistance."],
  ["16", "Samagra ID", "Citizen services", "Samagra ID registration, correction and related requests."],
  ["17", "Banking Assistance", "Payments", "Guidance on available digital banking services."],
];

export default function Home() {
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return services.filter((s) => !q || s.join(" ").toLowerCase().includes(q));
  }, [search]);

  return (
    <main className="portal-home">
      <div className="portal-alert"><strong>PUBLIC NOTICE</strong><span>Service availability, required documents and applicable charges may vary. Please confirm before proceeding.</span><Link href="/contact">Enquire here</Link></div>

      <section className="portal-welcome">
        <div className="portal-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Citizen Services</span></div>
        <p className="portal-kicker">SHIVAM ONLINE HUB · JAN SUVIDHA KENDRA</p>
        <h1>Citizen Service Information Portal</h1>
        <p className="portal-intro">Find information about online applications, certificates and digital assistance available through our local service centre in Pondi, Sidhi.</p>
        <div className="portal-welcome-actions"><Link href="#service-directory" className="portal-btn-primary">Explore services</Link><Link href="/contact" className="portal-btn-secondary">Contact service centre</Link></div>
      </section>

      <section className="portal-info-strip" aria-label="Service centre information">
        <div><span>LOCATION</span><strong>Gram Post Pondi, Block Majhauli, District Sidhi</strong></div>
        <div><span>WORKING HOURS</span><strong>9:00 AM – 10:00 PM</strong></div>
        <div><span>CONTACT</span><strong><a href="tel:+919098569757">+91 90985 69757</a></strong></div>
      </section>

      <section className="portal-section" id="service-directory">
        <div className="portal-section-heading"><div><p className="portal-kicker">SERVICE DIRECTORY</p><h2>Services available for enquiry</h2><p>Select a service to view the enquiry option. Availability is confirmed individually.</p></div><span className="portal-count">17 SERVICE CATEGORIES</span></div>
        <label className="portal-search"><span>Search services</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Enter service name or keyword" /><span className="portal-search-hint">Search</span></label>
        <div className="portal-service-table">
          {filtered.map(([number, title, category, description]) => <div className="portal-service-row" key={number}>
            <span className="portal-service-number">{number}</span><div className="portal-service-main"><strong>{title}</strong><small>{description}</small></div><span className="portal-service-category">{category}</span><Link href={`/contact?service=${encodeURIComponent(title)}`} aria-label={`Enquire about ${title}`}>Enquire <span aria-hidden="true">›</span></Link>
          </div>)}
          {filtered.length === 0 && <p className="portal-empty">No matching service found. Try another keyword or contact the centre.</p>}
        </div>
        <div className="portal-more-link"><Link href="/services">View service details and information <span>→</span></Link></div>
      </section>

      <section className="portal-guidance">
        <div className="portal-section-heading"><div><p className="portal-kicker">BEFORE YOU APPLY</p><h2>Important information</h2></div></div>
        <div className="portal-guidance-grid">
          <article><span>01</span><h3>Check required documents</h3><p>Document requirements differ by service. Contact the centre to confirm what you should bring.</p></article>
          <article><span>02</span><h3>Confirm charges</h3><p>Ask about applicable service or portal charges before requesting work to begin.</p></article>
          <article><span>03</span><h3>Protect personal information</h3><p>Never share your OTP, password, PIN or banking credentials. Enter sensitive details yourself where required.</p></article>
        </div>
      </section>

      <div className="portal-updates"><UpdatesSection /></div>

      <section className="portal-disclaimer"><strong>Important:</strong> Shivam Online Hub is an independently operated local service centre. This website is for service information and enquiries; it is not a government website. Application decisions and approvals are made only by the relevant department or authority.</section>

      <section className="portal-contact-callout"><div><p className="portal-kicker">NEED ASSISTANCE?</p><h2>Contact the service centre</h2><p>For service availability, documents or an enquiry, reach us by phone or WhatsApp.</p></div><div><a href="tel:+919098569757">Call: 9098569757</a><Link href="/contact">Contact details →</Link></div></section>
    </main>
  );
}
