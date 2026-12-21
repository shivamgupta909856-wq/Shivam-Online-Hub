"use client";

import Link from "next/link";
import { FormEvent } from "react";

export default function ContactPage() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const phone = (form.elements.namedItem("phone") as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim();
    const whatsappMessage = `Hello Shivam Online Hub,

Name: ${name}
Mobile: ${phone}

Service / Message:
${message}`;
    window.open(`https://wa.me/919098569757?text=${encodeURIComponent(whatsappMessage)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="contact-page premium-contact-page">
      <section className="premium-contact-hero">
        <div className="eyebrow"><span /> LET'S TALK</div>
        <h1>We're here to<br /><em>make it easier.</em></h1>
        <p>Have a question or need help with an online service? Tell us what you need and our team will guide you through the next step.</p>
        <div className="premium-contact-hero-meta"><span>PERSONAL ASSISTANCE</span><span>SIDHI · MADHYA PRADESH</span></div>
      </section>

      <section className="premium-contact-layout">
        <div className="premium-contact-details">
          <div className="eyebrow"><span /> CONTACT INFORMATION</div>
          <h2>Get in touch<br /><em>with our team.</em></h2>
          <p className="premium-contact-intro">Choose the easiest way to reach us. We’ll be happy to help with your digital service requirements.</p>

          <a className="premium-contact-card" href="tel:+919098569757">
            <span className="premium-contact-icon">01</span>
            <span className="premium-contact-card-copy"><small>CALL US</small><strong>+91 90985 69757</strong><em>Speak with us directly ↗</em></span>
            <b>↗</b>
          </a>
          <a className="premium-contact-card" href="https://wa.me/919098569757" target="_blank" rel="noopener noreferrer">
            <span className="premium-contact-icon">02</span>
            <span className="premium-contact-card-copy"><small>WHATSAPP</small><strong>Chat with our team</strong><em>Quick service enquiries ↗</em></span>
            <b>↗</b>
          </a>
          <a className="premium-contact-card" href="mailto:shivamonlinehubofficial@gmail.com">
            <span className="premium-contact-icon">03</span>
            <span className="premium-contact-card-copy"><small>EMAIL</small><strong>shivamonlinehubofficial@gmail.com</strong><em>Send us an email ↗</em></span>
            <b>↗</b>
          </a>
          <div className="premium-contact-address">
            <small>VISIT OUR SERVICE CENTRE</small>
            <strong>Shivam Online Hub</strong>
            <p>Gram Post Pondi, Block Majhauli,<br />District Sidhi, Madhya Pradesh, India</p>
          </div>
        </div>

        <div className="premium-contact-form-wrap">
          <div className="premium-contact-form-head">
            <span>01 / SEND AN ENQUIRY</span>
            <h2>How can we<br /><em>help you today?</em></h2>
            <p>Fill in the details below. Your message will open in WhatsApp so you can send it to us.</p>
          </div>
          <form className="premium-contact-form" onSubmit={handleSubmit}>
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" type="text" placeholder="Enter your full name" autoComplete="name" required />
            <label htmlFor="phone">Mobile number</label>
            <input id="phone" name="phone" type="tel" inputMode="tel" placeholder="Enter your mobile number" autoComplete="tel" required />
            <label htmlFor="message">How can we help?</label>
            <textarea id="message" name="message" rows={5} placeholder="Tell us which service or assistance you need..." required />
            <button type="submit">Send enquiry on WhatsApp <span>↗</span></button>
            <small className="premium-form-note">Your details are used only to respond to your enquiry.</small>
          </form>
        </div>
      </section>

      <section className="premium-contact-bottom">
        <div><span>SHIVAM ONLINE HUB · DIGITAL SERVICE CENTRE</span><h2>One conversation can<br /><em>make things simpler.</em></h2></div>
        <Link href="/services" className="premium-button premium-button-light">Explore our services <span>↗</span></Link>
      </section>
    </main>
  );
}
