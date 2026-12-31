import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" className="footer-brand-lockup">
            <span className="footer-logo-frame">
              <img src="/shivam-online-hub-logo.svg" alt="Shivam Online Hub official logo" />
            </span>
            <span><strong>Shivam Online Hub</strong><small>Jan Suvidha Kendra</small></span>
          </Link>
          <p>Online applications, government services and everyday digital assistance from one local service centre.</p>
        </div>
        <div className="footer-link-group">
          <h3>Explore</h3>
          <Link href="/">Home</Link>
          <Link href="/services">Our services</Link>
          <Link href="/about">About us</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-link-group">
          <h3>Popular services</h3>
          <Link href="/services">Aadhaar & PAN</Link>
          <Link href="/services">Online applications</Link>
          <Link href="/services">Certificates</Link>
          <Link href="/services">Education & vacancies</Link>
        </div>
        <div className="footer-link-group footer-contact-group">
          <h3>Contact</h3>
          <a href="tel:+919098569757">+91 90985 69757</a>
          <a href="mailto:shivamonlinehubofficial@gmail.com">shivamonlinehubofficial@gmail.com</a>
          <p>Gram Post Pondi, Block Majhauli, District Sidhi, Madhya Pradesh, India</p>
          <p>Working hours: 9:00 AM – 10:00 PM</p>
          <Link className="footer-contact-cta" href="/contact">Talk to our team ↗</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Shivam Online Hub. All rights reserved.</span>
        <div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/disclaimer">Disclaimer</Link></div>
      </div>
    </footer>
  );
}
