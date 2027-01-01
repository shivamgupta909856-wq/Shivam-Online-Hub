import Link from "next/link";

const services = [
  ["01","Aadhaar Services","Aadhaar-related online requests and update assistance."],
  ["02","PAN Card Services","New PAN applications, corrections and related assistance."],
  ["03","Online Forms","Admission, recruitment, scholarship and other application forms."],
  ["04","Government Services","Online government services, schemes and application assistance."],
  ["05","Education Services","Student registrations, examination forms and scholarship assistance."],
  ["06","Job & Vacancy Forms","Online applications for government and private vacancies."],
  ["07","Railway Services","Railway ticket booking assistance and related travel services."],
  ["08","Bill Payment","Electricity, mobile and other supported online bill payments."],
  ["09","Digital & Print Services","Printing, scanning and document preparation."],
  ["10","E-Shram Card","E-Shram registration and related online assistance."],
  ["11","Ayushman Card","Ayushman card process and eligibility assistance."],
  ["12","PM Kisan","PM Kisan registration and related online assistance."],
  ["13","Udyam Registration","Udyam registration assistance for eligible businesses."],
  ["14","Income Certificate","Online income certificate application assistance."],
  ["15","Caste Certificate","Online caste certificate application assistance."],
  ["16","Samagra ID","Samagra ID registration, correction and related requests."],
  ["17","Banking Assistance","Guidance on available digital banking services."],
];

export default function ServicesPage() {
  return <main className="portal-inner-page">
    <section className="portal-inner-heading"><div className="portal-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Service Directory</span></div><p className="portal-kicker">SERVICE DIRECTORY</p><h1>Services and assistance</h1><p>Browse the service categories below and contact the centre to confirm current availability.</p></section>
    <section className="portal-services-page"><div className="portal-services-note"><strong>Please note:</strong> Required documents, service availability and applicable charges may vary. Application decisions and approvals are made by the relevant department or authority.</div>
      <div className="portal-service-table">{services.map(([number,title,description])=><div className="portal-service-row" key={number}><span className="portal-service-number">{number}</span><div className="portal-service-main"><strong>{title}</strong><small>{description}</small></div><Link href={`/contact?service=${encodeURIComponent(title)}`}>Enquire <span aria-hidden="true">›</span></Link></div>)}</div>
    </section>
  </main>;
}
