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
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const mobile = String(data.get("phone") || "");
    const service = selectedService;
    const message = String(data.get("message") || "");
    const body = `Hello Shivam Online Hub,

Name: ${name}
Mobile: ${mobile}
Service: ${service}

Message:
${message}`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="business-page contact-page-v2">
      <section className="inner-page-hero">
        <div className="eyebrow"><span /> WE’RE HERE TO HELP</div>
        <h1>Let’s make it <em>happen.</em></h1>
        <p>Have a question about a service or application? Reach out and get clear, friendly assistance.</p>
        <div className="page-breadcrumb"><Link href="/">Home</Link><span>/</span>Contact</div>
      </section>

      <section className="contact-layout section-wrap">
        <div className="contact-details-column reveal-on-scroll">
          <span className="section-kicker">GET IN TOUCH</span>
          <h2>Talk to a real<br /><em>person.</em></h2>
          <p className="contact-intro">Choose the easiest way to reach Shivam Online Hub. We’ll guide you towards the right service.</p>
          <a className="contact-detail-card" href="tel:+919098569757"><span className="contact-detail-icon">↗</span><span><small>CALL US</small><strong>+91 90985 69757</strong><em>Speak with us directly</em></span></a>
          <a className="contact-detail-card" href="https://wa.me/919098569757" target="_blank" rel="noreferrer"><span className="contact-detail-icon">◉</span><span><small>WHATSAPP</small><strong>+91 90985 69757</strong><em>Send your service enquiry</em></span></a>
          <a className="contact-detail-card" href={`mailto:${email}`}><span className="contact-detail-icon">@</span><span><small>EMAIL</small><strong>{email}</strong><em>Write to our team</em></span></a>
          <a className="contact-detail-card" href="https://www.google.com/maps/search/?api=1&query=Gram+Post+Pondi+Block+Majhauli+District+Sidhi+Madhya+Pradesh" target="_blank" rel="noreferrer"><span className="contact-detail-icon">⌖</span><span><small>VISIT / FIND US</small><strong>Gram Post Pondi</strong><em>Block Majhauli, District Sidhi, Madhya Pradesh · Open map ↗</em></span></a>
          <div className="contact-detail-card"><span className="contact-detail-icon">◷</span><span><small>WORKING HOURS</small><strong>9:00 AM – 10:00 PM</strong><em>Daily business hours</em></span></div>
        </div>

        <div className="contact-form-panel reveal-on-scroll">
          <div className="form-panel-heading"><span className="section-kicker">SEND AN ENQUIRY</span><h2>How can we <em>help?</em></h2><p>Complete the details below. Your message will open in WhatsApp for you to send.</p></div>
          <form onSubmit={handleSubmit} className="business-contact-form">
            <label>Your name<input name="name" type="text" placeholder="Enter your full name" autoComplete="name" required /></label>
            <label>Mobile number<input name="phone" type="tel" inputMode="tel" placeholder="10-digit mobile number" autoComplete="tel-national" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} title="Enter a valid 10-digit Indian mobile number" required /></label>
            <label>What do you need help with?
              <select name="service" defaultValue="General enquiry">
                <option>General enquiry</option><option>Online application / form</option><option>Government service</option><option>Aadhaar / PAN</option><option>Certificate</option><option>Education / vacancy</option><option>Digital / print service</option><option>Other</option>
              </select>
            </label>
            <label>Your message<textarea name="message" rows={4} placeholder="Briefly describe what you need..." required /></label>
            <button type="submit" className="button-primary form-submit">Continue to WhatsApp <span>↗</span></button>
            <small className="form-privacy-note">This website does not store your enquiry. Your message opens in WhatsApp; review it and press Send there if you wish.</small>
          </form>
        </div>
      </section>

      <section className="contact-bottom-band"><div><span className="section-kicker">SHIVAM ONLINE HUB</span><h2>One message can make<br /><em>the next step easier.</em></h2></div><Link href="/services" className="button-light">Explore services <span>↗</span></Link></section>
    </main>
  );
}
