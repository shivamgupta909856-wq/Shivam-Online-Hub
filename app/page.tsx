"use client";

import Link from "next/link";
import { useEffect } from "react";
import UpdatesSection from "@/components/UpdatesSection";

const services = [
  ["01", "Aadhaar services", "Application guidance, updates and document assistance.", "↗"],
  ["02", "PAN card services", "New PAN applications and correction assistance.", "↗"],
  ["03", "Online applications", "Admission, recruitment, scholarship and other forms.", "↗"],
  ["04", "Government services", "Support with eligible public services and schemes.", "↗"],
  ["05", "Certificates", "Income, caste, residence and other certificate assistance.", "↗"],
  ["06", "Education services", "Student registrations, examinations and education forms.", "↗"],
  ["07", "Railway services", "Online railway and travel-related assistance.", "↗"],
  ["08", "Digital & print", "Document printing, scanning and digital preparation.", "↗"],
];

export default function Home() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".reveal-on-scroll");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="business-page home-page-v2">
      <section className="home-hero">
        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span /> YOUR LOCAL DIGITAL SERVICE CENTRE</div>
            <h1>Making digital services <em>simple.</em></h1>
            <p className="hero-lede">Reliable assistance for online applications, government services and everyday digital needs — all in one place.</p>
            <div className="hero-actions">
              <Link href="/services" className="button-primary">Explore our services <span>↗</span></Link>
              <Link href="/contact" className="button-quiet">Speak with us <span>→</span></Link>
            </div>
            <div className="hero-proof">
              <span className="proof-mark">✳</span>
              <span><strong>Personal assistance</strong><small>Clear guidance at every step</small></span>
            </div>
          </div>
          <div className="hero-brand-stage">
            <div className="brand-stage-glow" />
            <div className="hero-logo-card">
              <img src="/logo2.png" alt="Shivam Online Hub official logo" />
            </div>
            <div className="hero-stage-caption"><span>SHIVAM ONLINE HUB</span><small>Digital services, closer to you.</small></div>
            <div className="stage-index">01 / DIGITAL SUPPORT</div>
          </div>
        </div>
        <div className="hero-bottom-line"><span>SIDHI · MADHYA PRADESH</span><span>SCROLL TO DISCOVER ↓</span></div>
      </section>

      <section className="intro-strip reveal-on-scroll">
        <p>One dependable place for the digital work that matters.</p>
        <span>LOCAL KNOWLEDGE · PERSONAL SUPPORT · DIGITAL CONVENIENCE</span>
      </section>

      <section className="home-services-section section-wrap">
        <div className="section-topline reveal-on-scroll"><span>WHAT WE DO</span><span>01 — OUR SERVICES</span></div>
        <div className="section-heading-row reveal-on-scroll">
          <h2>Everyday services.<br /><em>Handled with care.</em></h2>
          <p>From essential identity services to online forms and document support, get practical help without the confusion.</p>
        </div>
        <div className="editorial-service-grid">
          {services.map(([number, title, description, arrow], index) => (
            <Link href="/services" className="editorial-service-card reveal-on-scroll" key={number} style={{ transitionDelay: `${index * 55}ms` }}>
              <span className="service-card-number">{number}</span>
              <span className="service-card-arrow">{arrow}</span>
              <h3>{title}</h3><p>{description}</p>
              <span className="service-card-link">Discover service <b>↗</b></span>
            </Link>
          ))}
        </div>
        <div className="center-action reveal-on-scroll"><Link href="/services" className="button-outline">View all services <span>↗</span></Link></div>
      </section>

      <section className="home-about-band">
        <div className="about-band-inner reveal-on-scroll">
          <div><span className="section-kicker">WHY SHIVAM ONLINE HUB</span><h2>Technology should make life easier — <em>not harder.</em></h2></div>
          <div className="about-band-copy"><p>We focus on straightforward communication, careful application support and a helpful experience from the first question to the next step.</p><Link href="/about" className="text-link">Get to know us <span>↗</span></Link></div>
        </div>
        <div className="value-row">
          <div className="reveal-on-scroll"><span>01</span><h3>Clear guidance</h3><p>Understand what is needed before you apply.</p></div>
          <div className="reveal-on-scroll"><span>02</span><h3>Personal support</h3><p>Get help from a real local service provider.</p></div>
          <div className="reveal-on-scroll"><span>03</span><h3>One convenient place</h3><p>Access a range of digital services together.</p></div>
        </div>
      </section>

      <section className="home-updates-section section-wrap reveal-on-scroll"><UpdatesSection /></section>

      <section className="home-contact-cta reveal-on-scroll">
        <div><span className="section-kicker">LET'S GET STARTED</span><h2>Have a digital task<br /><em>on your mind?</em></h2><p>Tell us what you need. We’ll help you understand the next step.</p></div>
        <Link href="/contact" className="button-light">Contact our team <span>↗</span></Link>
      </section>
    </main>
  );
}
