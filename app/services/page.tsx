import Link from "next/link";

const services = [
  ["01", "Aadhaar Services", "Aadhaar-related online services, update guidance and document assistance.", ["Aadhaar", "Documents"]],
  ["02", "PAN Card Services", "New PAN applications, corrections and related online assistance.", ["New PAN", "Correction"]],
  ["03", "Online Forms", "Admission, recruitment, scholarship and other online application forms.", ["Admission", "Recruitment"]],
  ["04", "Government Services", "Assistance with eligible government schemes, services and applications.", ["Schemes", "Applications"]],
  ["05", "Education Services", "Student registrations, examination forms and education-related assistance.", ["Students", "Examinations"]],
  ["06", "Job & Vacancy Forms", "Online application support for government and private vacancies.", ["Jobs", "Vacancies"]],
  ["07", "Railway Services", "Railway ticket booking assistance and related travel services.", ["Railway", "Travel"]],
  ["08", "Bill Payment", "Convenient assistance with electricity, mobile and other bill payments.", ["Electricity", "Mobile"]],
  ["09", "Digital & Print Services", "Document printing, scanning and digital document preparation.", ["Print", "Scan"]],
  ["10", "E-Shram Card", "E-Shram registration, update guidance and related assistance.", ["Registration", "Update"]],
  ["11", "Ayushman Card", "Ayushman card application and eligibility-related assistance.", ["Ayushman", "Eligibility"]],
  ["12", "PM Kisan", "PM Kisan registration, e-KYC guidance and related online services.", ["Farmers", "e-KYC"]],
  ["13", "Udyam Registration", "Udyam and MSME registration assistance for eligible applicants.", ["Udyam", "MSME"]],
  ["14", "Income Certificate", "Online income certificate application and document guidance.", ["Certificate", "Documents"]],
  ["15", "Caste Certificate", "Caste certificate application assistance and document guidance.", ["Certificate", "Documents"]],
  ["16", "Samagra ID", "Samagra ID registration, correction and related online assistance.", ["Samagra", "Correction"]],
  ["17", "Banking Assistance", "Guidance for available digital banking and account-related services.", ["Banking", "Digital"]],
];

export default function ServicesPage() {
  return (
    <main className="business-page services-page-v2">
      <section className="inner-page-hero">
        <div className="eyebrow"><span /> PRACTICAL HELP FOR EVERYDAY NEEDS</div>
        <h1>Services designed around <em>your needs.</em></h1>
        <p>Explore our range of online, government, education and digital assistance services. Contact us if you need help choosing the right one.</p>
        <div className="page-breadcrumb"><Link href="/">Home</Link><span>/</span>Services</div>
      </section>

      <section className="section-wrap services-list-section">
        <div className="section-topline reveal-on-scroll"><span>OUR SERVICE DIRECTORY</span><span>{String(services.length).padStart(2, "0")} SERVICE CATEGORIES</span></div>
        <div className="services-v2-grid">
          {services.map(([number, title, description, tags], index) => (
            <article className="service-v2-card reveal-on-scroll" key={number} style={{ transitionDelay: `${(index % 4) * 55}ms` }}>
              <div className="service-v2-top"><span>{number}</span><span>↗</span></div>
              <h2>{title}</h2><p>{description}</p>
              <div className="service-v2-tags">{(tags as string[]).map((tag) => <span key={tag}>{tag}</span>)}</div>
              <Link href="/contact">Enquire about this service <b>↗</b></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-bottom-band"><div><span className="section-kicker">NOT SURE WHERE TO START?</span><h2>Tell us what you<br /><em>are trying to do.</em></h2><p>We’ll help you identify the appropriate service and next step.</p></div><Link href="/contact" className="button-light">Ask a question <span>↗</span></Link></section>
    </main>
  );
}
