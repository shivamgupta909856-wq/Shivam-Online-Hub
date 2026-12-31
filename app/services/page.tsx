import Link from "next/link";

const services = [
  { number: "01", title: "Aadhaar Services", description: "Assistance with Aadhaar-related online requests and update processes. Available options depend on the service and official requirements.", tags: ["Aadhaar", "Documents"] },
  { number: "02", title: "PAN Card Services", description: "Help with new PAN applications, corrections and related online requests.", tags: ["New PAN", "Correction"] },
  { number: "03", title: "Online Forms", description: "Support with admission, recruitment, scholarship and other application forms.", tags: ["Admission", "Recruitment"] },
  { number: "04", title: "Government Services", description: "Guidance with online government services, eligible schemes and application processes.", tags: ["Schemes", "Applications"] },
  { number: "05", title: "Education Services", description: "Assistance with student registrations, examination forms and education-related online work.", tags: ["Students", "Examinations"] },
  { number: "06", title: "Job & Vacancy Forms", description: "Help completing online applications for government and private vacancies.", tags: ["Jobs", "Vacancies"] },
  { number: "07", title: "Railway Services", description: "Assistance with railway ticket booking and related travel services, subject to availability.", tags: ["Railway", "Travel"] },
  { number: "08", title: "Bill Payment", description: "Help with electricity, mobile and other supported online bill payments.", tags: ["Electricity", "Mobile"] },
  { number: "09", title: "Digital & Print Services", description: "Document printing, scanning and basic digital document preparation.", tags: ["Print", "Scan"] },
  { number: "10", title: "E-Shram Card", description: "Assistance with E-Shram registration and related online requests.", tags: ["Registration", "Update"] },
  { number: "11", title: "Ayushman Card", description: "Help checking the application process and available Ayushman card services.", tags: ["Ayushman", "Eligibility"] },
  { number: "12", title: "PM Kisan", description: "Assistance with PM Kisan registration and related online processes, including e-KYC guidance.", tags: ["Farmers", "e-KYC"] },
  { number: "13", title: "Udyam Registration", description: "Help with Udyam registration for eligible small businesses and entrepreneurs.", tags: ["Udyam", "MSME"] },
  { number: "14", title: "Income Certificate", description: "Assistance with the online income certificate application and document requirements.", tags: ["Certificate", "Documents"] },
  { number: "15", title: "Caste Certificate", description: "Help with the online caste certificate application and document requirements.", tags: ["Certificate", "Documents"] },
  { number: "16", title: "Samagra ID", description: "Assistance with Samagra ID-related registration, correction and online requests.", tags: ["Samagra", "Correction"] },
  { number: "17", title: "Banking Assistance", description: "Guidance on available digital banking and account-related services. Availability may vary.", tags: ["Banking", "Digital"] },
];

export default function ServicesPage() {
  return (
    <main className="business-page services-page-v2">
      <section className="inner-page-hero">
        <div className="eyebrow"><span /> OUR SERVICES</div>
        <h1>What can we help you <em>with?</em></h1>
        <p>Browse the service directory below. If you are unsure which service applies to your work, send us an enquiry before visiting.</p>
        <p className="services-important-note">Please confirm the required documents, current availability and applicable charges with us before proceeding. Government applications are reviewed and approved by the relevant authority.</p>
        <div className="page-breadcrumb"><Link href="/">Home</Link><span>/</span>Services</div>
      </section>
      <section className="section-wrap services-list-section">
        <div className="section-topline"><span>SERVICE DIRECTORY</span><span>{String(services.length).padStart(2, "0")} CATEGORIES</span></div>
        <div className="services-v2-grid">
          {services.map((service) => (
            <article className="service-v2-card" key={service.number}>
              <div className="service-v2-top"><span>{service.number}</span></div>
              <h2>{service.title}</h2><p>{service.description}</p>
              <div className="service-v2-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <Link href={`/contact?service=${encodeURIComponent(service.title)}`}>Ask about this service <b aria-hidden="true">→</b></Link>
            </article>
          ))}
        </div>
      </section>
      <section className="contact-bottom-band"><div><span className="section-kicker">NOT SURE WHERE TO START?</span><h2>Tell us what you<br /><em>need help with.</em></h2><p>We can help you understand the available service and the next step.</p></div><Link href="/contact" className="button-light">Send an enquiry <span>→</span></Link></section>
    </main>
  );
}
