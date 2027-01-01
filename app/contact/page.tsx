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
    const body = `Hello Shivam Online Hub,

Name: ${String(data.get("name") || "").trim()}
Mobile: ${String(data.get("phone") || "").trim()}
Service: ${selectedService}

Message:
${String(data.get("message") || "").trim()}`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
  };

  return <main className="portal-inner-page">
    <section className="portal-inner-heading"><div className="portal-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact</span></div><p className="portal-kicker">CONTACT THE SERVICE CENTRE</p><h1>Contact and enquiries</h1><p>Call, WhatsApp or send an enquiry about the service you need.</p></section>
    <section className="portal-contact-layout">
      <aside className="portal-about-aside"><h2>Contact information</h2><dl><div><dt>Phone</dt><dd><a href="tel:+919098569757">+91 90985 69757</a></dd></div><div><dt>WhatsApp</dt><dd><a href="https://wa.me/919098569757" target="_blank" rel="noreferrer">+91 90985 69757</a></dd></div><div><dt>Email</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></div><div><dt>Address</dt><dd>Gram Post Pondi, Block Majhauli, District Sidhi, Madhya Pradesh</dd></div><div><dt>Working hours</dt><dd>9:00 AM – 10:00 PM</dd></div></dl><a className="portal-btn-secondary" href="https://www.google.com/maps/search/?api=1&query=Gram+Post+Pondi+Block+Majhauli+District+Sidhi+Madhya+Pradesh" target="_blank" rel="noreferrer">View location on map</a></aside>
      <section className="portal-enquiry-panel"><h2>Send an enquiry</h2><p>Complete the form. Your message will open in WhatsApp for you to review and send.</p><form onSubmit={handleSubmit} className="portal-enquiry-form">
        <label>Your name<input name="name" type="text" placeholder="Enter your name" autoComplete="name" maxLength={80} required /></label>
        <label>Mobile number<input name="phone" type="tel" inputMode="numeric" placeholder="10-digit mobile number" autoComplete="tel-national" pattern="[6-9][0-9]{9}" maxLength={10} title="Enter a valid 10-digit Indian mobile number" required /></label>
        <label>Service<select name="service" value={selectedService} onChange={(event)=>setSelectedService(event.target.value)}>{serviceOptions.map((option)=><option key={option} value={option}>{option}</option>)}</select></label>
        <label>Message<textarea name="message" rows={5} maxLength={1200} placeholder="Tell us what you need help with" required /></label>
        <button className="portal-btn-primary" type="submit">Continue to WhatsApp →</button>
        <small>This website does not store your enquiry. Review the prepared message in WhatsApp and press Send if you wish.</small>
      </form></section>
    </section>
  </main>;
}
