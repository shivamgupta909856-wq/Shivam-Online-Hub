"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

const email = "shivamonlinehubofficial@gmail.com";
const phone = "919098569757";
const serviceOptions = ["General enquiry", "Aadhaar Services", "PAN Card Services", "Online Forms", "Government Services", "Education Services", "Job & Vacancy Forms", "Railway Services", "Bill Payment", "Digital & Print Services", "E-Shram Card", "Ayushman Card", "PM Kisan", "Udyam Registration", "Income Certificate", "Caste Certificate", "Samagra ID", "Banking Assistance", "Other"];

export default function ContactPage() {
  const [selectedService, setSelectedService] = useState("General enquiry");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("service");
    if (requested && serviceOptions.includes(requested)) setSelectedService(requested);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const mobile = String(data.get("phone") || "").trim();
    const message = String(data.get("message") || "").trim();
    const body = `Hello Shivam Online Hub,

Name: ${name}
Mobile: ${mobile}
Service: ${selectedService}

Message:
${message}`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="business-page contact-page-v2">
      <section className="inner-page-hero">
        <div className="eyebrow"><span /> CONTACT THE SERVICE CENTRE</div>
        <h1>Let’s talk about <em>your work.</em></h1>
        <p>Call, message or send an enquiry. If you selected a service, it will be included in your WhatsApp message.</p>
        <div className="page-breadcrumb"><Link href="/">Home</Link><span>/</span>Contact</div>
      </section>

      <section className="contact-layout section-wrap">
        <div className="contact-details-column reveal-on-scroll">
          <span className="section-kicker">CONTACT DETAILS</span>
          <h2>Get in touch<br /><em>with us.</em></h2>
          <p className="contact-intro">Choose whichever contact method is convenient. Please confirm document requirements and applicable charges before proceeding.</p>
          <a className="contact-detail-card" href="tel:+919098569757"><span className="contact-detail-icon" aria-hidden="true">☎</span><span><small>PHONE</small><strong>+91 90985 69757</strong><em>Call the service centre</em></span></a>
          <a className="contact-detail-card" href="https://wa.me/919098569757" target="_blank" rel="noreferrer"><span className="contact-detail-icon" aria-hidden="true">W</span><span><small>WHATSAPP</small><strong>+91 90985 69757</strong><em>Send a message or enquiry</em></span></a>
          <a className="contact-detail-card" href={`mailto:${email}`}><span className="contact-detail-icon" aria-hidden="true">@</span><span><small>EMAIL</small><strong>{email}</strong><em>Write to the service centre</em></span></a>
          <a className="contact-detail-card" href="https://www.google.com/maps/search/?api=1&query=Gram+Post+Pondi+Block+Majhauli+District+Sidhi+Madhya+Pradesh" target="_blank" rel="noreferrer"><span className="contact-detail-icon" aria-hidden="true">⌖</span><span><small>ADDRESS</small><strong>Gram Post Pondi</strong><em>Block Majhauli, District Sidhi, Madhya Pradesh · Open map ↗</em></span></a>
          <div className="contact-detail-card"><span className="contact-detail-icon" aria-hidden="true">◷</span><span><small>WORKING HOURS</small><strong>9:00 AM – 10:00 PM</strong><em>As shared by the service centre</em></span></div>
        </div>

        <div className="contact-form-panel reveal-on-scroll">
          <div className="form-panel-heading"><span className="section-kicker">ENQUIRY FORM</span><h2>How can we <em>help?</em></h2><p>Fill in the details and continue to WhatsApp. Review the message there before sending it.</p></div>
          <form onSubmit={handleSubmit} className="business-contact-form">
            <label>Your name<input name="name" type="text" placeholder="Your full name" autoComplete="name" maxLength={80} required /></label>
            <label>Mobile number<input name="phone" type="tel" inputMode="numeric" placeholder="10-digit mobile number" autoComplete="tel-national" pattern="[6-9][0-9]{9}" maxLength={10} title="Enter a valid 10-digit Indian mobile number" required /></label>
            <label>Service you are enquiring about
              <select name="service" value={selectedService} onChange={(event) => setSelectedService(event.target.value)}>
                {serviceOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </label>
            <label>Your message<textarea name="message" rows={4} maxLength={1200} placeholder="Briefly tell us what you need help with..." required /></label>
            <button type="submit" className="button-primary form-submit">Continue to WhatsApp <span aria-hidden="true">→</span></button>
            <small className="form-privacy-note">This website does not store your enquiry. It prepares a message in WhatsApp; review it and press Send there if you wish.</small>
          </form>
        </div>
      </section>

      <section className="contact-bottom-band"><div><span className="section-kicker">SHIVAM ONLINE HUB</span><h2>Need help choosing<br /><em>the right service?</em></h2></div><Link href="/services" className="button-light">Browse services <span>→</span></Link></section>
    </main>
  );
}
