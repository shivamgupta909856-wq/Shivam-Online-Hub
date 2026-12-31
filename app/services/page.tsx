import Link from "next/link";

type ServiceItem = {
  number: string;
  title: string;
  description: string;
  tags: string[];
};

const services: ServiceItem[] = [
  { number: "01", title: "Aadhaar Services", description: "Aadhaar-related online services, update guidance and document assistance.", tags: ["Aadhaar", "Documents"] },
  { number: "02", title: "PAN Card Services", description: "New PAN applications, corrections and related online assistance.", tags: ["New PAN", "Correction"] },
  { number: "03", title: "Online Forms", description: "Admission, recruitment, scholarship and other online application forms.", tags: ["Admission", "Recruitment"] },
  { number: "04", title: "Government Services", description: "Assistance with eligible government schemes, services and applications.", tags: ["Schemes", "Applications"] },
  { number: "05", title: "Education Services", description: "Student registrations, examination forms and education-related assistance.", tags: ["Students", "Examinations"] },
  { number: "06", title: "Job & Vacancy Forms", description: "Online application support for government and private vacancies.", tags: ["Jobs", "Vacancies"] },
  { number: "07", title: "Railway Services", description: "Railway ticket booking assistance and related travel services.", tags: ["Railway", "Travel"] },
  { number: "08", title: "Bill Payment", description: "Convenient assistance with electricity, mobile and other bill payments.", tags: ["Electricity", "Mobile"] },
  { number: "09", title: "Digital & Print Services", description: "Document printing, scanning and digital document preparation.", tags: ["Print", "Scan"] },
  { number: "10", title: "E-Shram Card", description: "E-Shram registration, update guidance and related assistance.", tags: ["Registration", "Update"] },
  { number: "11", title: "Ayushman Card", description: "Ayushman card application and eligibility-related assistance.", tags: ["Ayushman", "Eligibility"] },
  { number: "12", title: "PM Kisan", description: "PM Kisan registration, e-KYC guidance and related online services.", tags: ["Farmers", "e-KYC"] },
  { number: "13", title: "Udyam Registration", description: "Udyam and MSME registration assistance for eligible applicants.", tags: ["Udyam", "MSME"] },
  { number: "14", title: "Income Certificate", description: "Online income certificate application and document guidance.", tags: ["Certificate", "Documents"] },
  { number: "15", title: "Caste Certificate", description: "Caste certificate application assistance and document guidance.", tags: ["Certificate", "Documents"] },
  { number: "16", title: "Samagra ID", description: "Samagra ID registration, correction and related online assistance.", tags: ["Samagra", "Correction"] },
  { number: "17", title: "Banking Assistance", description: "Guidance for available digital banking and account-related services.", tags: ["Banking", "Digital"] },
];

export default function ServicesPage() {
  return (
    <main className="business-page services-page-v2">
      <section className="inner-page-hero">
        <div className="eyebrow"><span /> PRACTICAL HELP FOR EVERYDAY NEEDS</div>
        <h1>Services designed around <em>your needs.</em></h1>
        <p>Explore our range of online, government, education and digital assistance services. Contact us if you need help choosing the right one.</p><p className="services-important-note">Service availability and requirements may change. Please confirm documents and applicable charges before proceeding. Final government approvals are made by the relevant authority.</p>
        <div className="page-breadcrumb"><Link href="/">Home</Link><span>/</span>Services</div>
      </section>
      <section className="section-wrap services-list-section">
        <div className="section-topline reveal-on-scroll"><span>OUR SERVICE DIRECTORY</span><span>{String(services.length).padStart(2, "0")} SERVICE CATEGORIES</span></div>
        <div className="services-v2-grid">
          {services.map((service, index) => (
            <article className="service-v2-card reveal-on-scroll" key={service.number} style={{ transitionDelay: `${(index % 4) * 55}ms` }}>
              <div className="service-v2-top"><span>{service.number}</span><span>↗</span></div>
              <h2>{service.title}</h2><p>{service.description}</p>
              <div className="service-v2-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <Link href={`/contact?service=${encodeURIComponent(service.title)}`}>Ask about this service <b>↗</b></Link>
            </article>
          ))}
        </div>
      </section>
      <section className="contact-bottom-band"><div><span className="section-kicker">NOT SURE WHERE TO START?</span><h2>Tell us what you<br /><em>are trying to do.</em></h2><p>We’ll help you identify the appropriate service and next step.</p></div><Link href="/contact" className="button-light">Ask a question <span>↗</span></Link></section>
    </main>
  );
}
