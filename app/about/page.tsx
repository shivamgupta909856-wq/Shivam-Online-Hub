import Link from "next/link";

export const metadata = {
  title: "About the Service Centre",
  description: "Information about Shivam Online Hub – Jan Suvidha Kendra in Pondi, Sidhi.",
};

export default function AboutPage() {
  return (
    <main className="portal-inner-page">
      <section className="portal-inner-heading"><div className="portal-breadcrumb"><Link href="/">Home</Link><span>/</span><span>About the Centre</span></div><p className="portal-kicker">ABOUT THE CENTRE</p><h1>About Shivam Online Hub</h1><p>Local assistance for online applications and everyday digital services.</p></section>
      <section className="portal-about-layout">
        <div className="portal-about-main"><h2>Our service centre</h2><p>Shivam Online Hub – Jan Suvidha Kendra is a local service centre located at Gram Post Pondi, Block Majhauli, District Sidhi, Madhya Pradesh.</p><p>The centre provides assistance across a range of online application and digital service categories. These include identity-related services, online forms, education and vacancy applications, certificates, bill payments and other listed services.</p><p>Requirements and availability can differ depending on the service and the rules of the relevant portal or department. Please contact the centre to confirm the process, documents and applicable charges before proceeding.</p><h2>Our service approach</h2><ul><li>Explain the available process and requirements in clear language.</li><li>Confirm service availability and applicable charges before starting.</li><li>Handle personal information with care and request only relevant details.</li><li>Never ask customers to disclose passwords, OTPs, PINs or banking credentials.</li></ul><p className="portal-about-note">Shivam Online Hub is an independently operated local service centre and is not a government department or official government website.</p></div>
        <aside className="portal-about-aside"><h2>Contact information</h2><dl><div><dt>Address</dt><dd>Gram Post Pondi, Block Majhauli, District Sidhi, Madhya Pradesh</dd></div><div><dt>Working hours</dt><dd>9:00 AM – 10:00 PM</dd></div><div><dt>Phone</dt><dd><a href="tel:+919098569757">+91 90985 69757</a></dd></div><div><dt>WhatsApp</dt><dd><a href="https://wa.me/919098569757" target="_blank" rel="noreferrer">+91 90985 69757</a></dd></div><div><dt>Email</dt><dd><a href="mailto:shivamonlinehubofficial@gmail.com">shivamonlinehubofficial@gmail.com</a></dd></div></dl><Link href="/contact" className="portal-btn-primary">Send an enquiry</Link></aside>
      </section>
    </main>
  );
}
