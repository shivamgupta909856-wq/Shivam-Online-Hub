import Link from "next/link";

export default function Footer() {
  return (
    <footer className="portal-footer">
      <div className="portal-footer-main">
        <div><strong>Shivam Online Hub – Jan Suvidha Kendra</strong><p>Local assistance for online applications and digital services.</p><p>Gram Post Pondi, Block Majhauli, District Sidhi, Madhya Pradesh</p></div>
        <div><strong>Quick links</strong><Link href="/">Home</Link><Link href="/services">Service Directory</Link><Link href="/about">About the Centre</Link><Link href="/contact">Contact</Link></div>
        <div><strong>Contact</strong><a href="tel:+919098569757">9098569757</a><a href="https://wa.me/919098569757" target="_blank" rel="noreferrer">WhatsApp</a><a href="mailto:shivamonlinehubofficial@gmail.com">shivamonlinehubofficial@gmail.com</a><span>Working hours: 9:00 AM – 10:00 PM</span></div>
      </div>
      <div className="portal-footer-bottom"><span>© {new Date().getFullYear()} Shivam Online Hub. All rights reserved.</span><span>Independent local service centre · Not a government website</span><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/disclaimer">Disclaimer</Link></div></div>
    </footer>
  );
}
