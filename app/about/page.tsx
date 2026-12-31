import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="business-page about-page-v2">
      <section className="inner-page-hero">
        <div className="eyebrow"><span /> THE PEOPLE BEHIND THE SERVICE</div>
        <h1>Digital help, with a <em>human touch.</em></h1>
        <p>We believe essential online services should feel clear, accessible and easier to navigate.</p>
        <div className="page-breadcrumb"><Link href="/">Home</Link><span>/</span>About</div>
      </section>

      <section className="about-story-layout section-wrap">
        <div className="about-logo-panel reveal-on-scroll"><div className="about-logo-paper"><img src="/shivam-online-hub-logo.svg" alt="Shivam Online Hub official logo" /></div><span>YOUR LOCAL DIGITAL SERVICE CENTRE</span></div>
        <div className="about-story-copy reveal-on-scroll"><span className="section-kicker">OUR STORY</span><h2>Built around making online work <em>more approachable.</em></h2><p>Shivam Online Hub is a local Jan Suvidha Kendra created to bring a range of digital and online assistance together in one convenient place.</p><p>From application forms and certificates to education-related work and everyday digital services, our focus is to offer clear information, practical guidance and personal assistance.</p><p>We want every visitor to understand the process and feel more confident about the next step.</p><Link href="/contact" className="text-link">Connect with us <span>↗</span></Link></div>
      </section>

      <section className="about-principles"><div className="section-wrap"><div className="section-topline"><span>WHAT MATTERS TO US</span><span>02 — OUR APPROACH</span></div><div className="principle-grid"><article className="reveal-on-scroll"><span>01</span><h3>Clarity first</h3><p>We aim to explain requirements and steps in a straightforward way.</p></article><article className="reveal-on-scroll"><span>02</span><h3>Personal assistance</h3><p>Every enquiry deserves attention, patience and helpful guidance.</p></article><article className="reveal-on-scroll"><span>03</span><h3>Convenient access</h3><p>Bring multiple everyday digital needs together in one place.</p></article></div></div></section>

      <section className="about-founder section-wrap reveal-on-scroll"><div className="founder-copy"><span className="section-kicker">A PERSONAL COMMITMENT</span><h2>Local service.<br /><em>Practical support.</em></h2><p>Shivam Online Hub is led by Shivam Gupta, with an interest in digital services and making online processes easier to understand. Our goal is to keep improving the experience through dependable assistance and clear communication.</p><Link href="/services" className="button-outline">Explore what we do <span>↗</span></Link></div><div className="founder-note"><span>OUR PROMISE</span><p>“Helping you take the next digital step with greater clarity and confidence.”</p><b>SHIVAM ONLINE HUB</b></div></section>

      <section className="contact-bottom-band"><div><span className="section-kicker">NEED A HAND?</span><h2>Let’s find the right<br /><em>service for you.</em></h2></div><Link href="/contact" className="button-light">Get in touch <span>↗</span></Link></section>
    </main>
  );
}
