import Link from "next/link";

const services = [
  ["01", "Aadhaar Services", "Application assistance, updates and document guidance.", "/services/aadhaar"],
  ["02", "PAN Card Services", "New PAN applications, corrections and related assistance.", "/services/pan-card"],
  ["03", "Online Forms", "Admission, recruitment, scholarship and examination forms.", "/services/online-form"],
  ["04", "Government Services", "Support for public services, schemes and certificates.", "/services/government"],
  ["05", "Education Services", "Student admissions, examination and scholarship support.", "/services/education"],
  ["06", "Job & Vacancy Forms", "Application assistance for government and private vacancies.", "/services/job-vacancy"],
  ["07", "Railway Services", "Convenient assistance with railway and travel services.", "/services/railway"],
  ["08", "Bill Payments", "Assistance with electricity, mobile and other bill payments.", "/services/bill-payment"],
  ["09", "Digital & Print Services", "Printing, scanning and document preparation.", "/services/digital-print"],
  ["10", "E-Shram Card", "Registration, updates and E-Shram-related assistance.", "/services/e-shram"],
  ["11", "Ayushman Card", "Application and eligibility-related assistance.", "/services/ayushman-card"],
  ["12", "PM Kisan", "Registration and support for PM Kisan online services.", "/services/pm-kisan"],
  ["13", "Udyam Registration", "Online MSME and Udyam registration assistance.", "/services/udyam"],
  ["14", "Income Certificate", "Application and document assistance.", "/services/income-certificate"],
  ["15", "Caste Certificate", "Application and document assistance.", "/services/caste-certificate"],
  ["16", "Samagra ID", "Registration, correction and related assistance.", "/services/samagra-id"],
  ["17", "Banking Assistance", "Support with available digital banking services.", "/services/bank-account"],
] as const;

export default function ServicesPage() {
  return (
    <main className="services-page premium-services-page">
      <section className="premium-inner-hero">
        <div className="eyebrow"><span /> OUR SERVICES</div>
        <h1>Everything you need.<br /><em>All in one place.</em></h1>
        <p>Explore our range of digital and assisted services, designed to make everyday applications and essential tasks easier.</p>
        <div className="premium-inner-meta"><span>17 SERVICE CATEGORIES</span><span>SHIVAM ONLINE HUB · SIDHI, MP</span></div>
      </section>
      <section className="premium-services-section premium-all-services">
        <div className="premium-service-grid">
          {services.map(([number, title, description, href]) => (
            <Link href={href} className="premium-service-card" key={number}>
              <div className="premium-card-top"><span>{number}</span><span className="premium-card-arrow">↗</span></div>
              <h3>{title}</h3><p>{description}</p>
              <span className="premium-card-bottom">EXPLORE SERVICE <b>→</b></span>
            </Link>
          ))}
        </div>
      </section>
      <section className="premium-cta-section"><div><div className="eyebrow"><span /> NEED ASSISTANCE?</div><h2>Not sure where<br /><em>to start?</em></h2><p>Contact us and we’ll help you find the right service.</p></div><Link href="/contact" className="premium-button premium-button-light">Talk to our team <span>↗</span></Link></section>
    </main>
  );
}
