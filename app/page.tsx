"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import UpdatesSection from "@/components/UpdatesSection";

const services = [
  ["Aadhaar Services","Identity","Aadhaar-related online requests and application assistance."],
  ["PAN Card Services","Identity","New PAN applications, corrections and related assistance."],
  ["Online Forms","Applications","Admission, vacancy, scholarship and other online forms."],
  ["Government Services","Citizen services","Online government services, schemes and application assistance."],
  ["Education Services","Education","Student registration, examination and scholarship assistance."],
  ["Job & Vacancy Forms","Applications","Online applications for government and private vacancies."],
  ["Railway Services","Travel","Railway ticket booking assistance and related services."],
  ["Bill Payment","Payments","Electricity, mobile and other supported bill payments."],
  ["Digital & Print Services","Digital","Printing, scanning and document preparation."],
  ["E-Shram Card","Citizen services","E-Shram registration and related online assistance."],
  ["Ayushman Card","Citizen services","Ayushman card process and eligibility assistance."],
  ["PM Kisan","Citizen services","PM Kisan registration and related online assistance."],
  ["Udyam Registration","Business","Udyam registration assistance for eligible businesses."],
  ["Income Certificate","Certificates","Online income certificate application assistance."],
  ["Caste Certificate","Certificates","Online caste certificate application assistance."],
  ["Samagra ID","Citizen services","Samagra ID registration, correction and related requests."],
  ["Banking Assistance","Payments","Guidance on available digital banking services."],
];

const popular = ["Aadhaar Services","PAN Card Services","Income Certificate","Online Forms","Samagra ID","Ayushman Card"];
const steps = [
  ["01","Choose a service","Browse the service directory and select the work you need."],
  ["02","Check requirements","Contact the centre to confirm availability, documents and charges."],
  ["03","Visit or enquire","Call, WhatsApp or visit the service centre for assistance."],
  ["04","Track your request","Keep your application or reference number for future follow-up."],
];
const faqs = [
  ["What services can I enquire about?","You can browse the service directory for identity, certificate, education, application, payment and digital services."],
  ["Which documents should I bring?","Requirements differ by service. Please contact the centre before visiting so the required documents can be confirmed."],
  ["Are services and applications guaranteed?","No. Availability depends on the relevant portal or department. Application approval is decided only by the concerned authority."],
  ["How can I know the charges?","Please ask the service centre to confirm applicable service and portal charges before work begins."],
];

export default function Home() {
  const [search,setSearch]=useState("");
  const [openFaq,setOpenFaq]=useState<number|null>(0);
  const filtered=useMemo(()=>{const q=search.trim().toLowerCase();return services.filter(([name,category,description])=>!q||`${name} ${category} ${description}`.toLowerCase().includes(q));},[search]);

  return <main className="dl-home">
    <section className="dl-hero">
      <div className="dl-hero-copy">
        <p className="dl-eyebrow"><span/> LOCAL DIGITAL SERVICE CENTRE · PONDI, SIDHI</p>
        <h1>Online services.<br/><span>Made easier.</span></h1>
        <p className="dl-hero-intro">Find assistance for online applications, certificates and everyday digital services — all from one local service centre.</p>
        <form className="dl-main-search" onSubmit={(e)=>{e.preventDefault();document.getElementById("dl-services")?.scrollIntoView({behavior:"smooth"});}}>
          <span aria-hidden="true">⌕</span><input aria-label="Search services" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search for a service, certificate or form"/><button type="submit">Search</button>
        </form>
        <div className="dl-popular"><span>Popular:</span>{popular.map(item=><button key={item} type="button" onClick={()=>{setSearch(item);document.getElementById("dl-services")?.scrollIntoView({behavior:"smooth"});}}>{item}</button>)}</div>
        <div className="dl-hero-links"><Link href="/services">Explore all services <span>→</span></Link><Link href="/contact">Get assistance</Link></div>
      </div>
      <div className="dl-hero-visual" aria-label="Illustration of digital service documents">
        <div className="dl-visual-orbit dl-visual-orbit-one"/><div className="dl-visual-orbit dl-visual-orbit-two"/>
        <div className="dl-document-board">
          <div className="dl-board-top"><span>SHIVAM ONLINE HUB</span><span className="dl-board-dot">● SERVICE DESK</span></div>
          <div className="dl-board-title">How can we help you today?</div>
          <div className="dl-board-search"><span>⌕</span> Find a service <small>SEARCH</small></div>
          <div className="dl-board-grid"><div><b className="dl-doc-icon">ID</b><strong>Identity</strong><small>Aadhaar · PAN</small></div><div><b className="dl-doc-icon">ED</b><strong>Education</strong><small>Forms · Results</small></div><div><b className="dl-doc-icon">CT</b><strong>Certificates</strong><small>Income · Caste</small></div><div><b className="dl-doc-icon">DS</b><strong>Digital services</strong><small>Print · Payments</small></div></div>
          <div className="dl-board-bottom"><span className="dl-check">✓</span><span>Local service assistance</span><span className="dl-board-open">OPEN · 9 AM–10 PM</span></div>
        </div>
        <div className="dl-float-note dl-note-top"><span>01</span> Simple service discovery</div><div className="dl-float-note dl-note-bottom"><span>02</span> Local help when you need it</div>
      </div>
    </section>

    <section className="dl-facts" aria-label="Service centre details"><div><span className="dl-fact-icon">⌖</span><span><small>VISIT US</small><strong>Gram Post Pondi, Block Majhauli, Sidhi</strong></span></div><div><span className="dl-fact-icon">◷</span><span><small>WORKING HOURS</small><strong>9:00 AM – 10:00 PM</strong></span></div><div><span className="dl-fact-icon">☎</span><span><small>CALL OUR CENTRE</small><strong><a href="tel:+919098569757">+91 90985 69757</a></strong></span></div></section>

    <section className="dl-section" id="dl-services">
      <div className="dl-section-head"><div><p className="dl-eyebrow">SERVICE DIRECTORY</p><h2>Explore services</h2><p>Search by service name or browse the categories below.</p></div><Link href="/services">View all services <span>→</span></Link></div>
      <div className="dl-category-grid">{filtered.map(([name,category,description],i)=><Link className="dl-category-card" key={name} href={`/contact?service=${encodeURIComponent(name)}`}><div className="dl-category-top"><span className="dl-category-code">{String(i+1).padStart(2,"0")}</span><span className="dl-category-arrow">↗</span></div><small>{category}</small><h3>{name}</h3><p>{description}</p><span className="dl-card-link">Enquire about service <b>→</b></span></Link>)}</div>
      {filtered.length===0&&<p className="dl-no-results">No matching service found. Try another search or <Link href="/contact">contact us</Link>.</p>}
    </section>

    <section className="dl-how-section"><div className="dl-section-head"><div><p className="dl-eyebrow">HOW IT WORKS</p><h2>Getting started is simple</h2><p>A clear process, from choosing a service to getting local assistance.</p></div></div><div className="dl-steps">{steps.map(([number,title,description])=><article key={number}><span className="dl-step-number">{number}</span><div className="dl-step-line"/><h3>{title}</h3><p>{description}</p></article>)}</div></section>

    <section className="dl-updates-section"><UpdatesSection/></section>

    <section className="dl-faq-section"><div className="dl-section-head"><div><p className="dl-eyebrow">HELP & SUPPORT</p><h2>Frequently asked questions</h2><p>Some useful information before you make an enquiry.</p></div><Link href="/contact">Need more help? <span>→</span></Link></div><div className="dl-faq-list">{faqs.map(([question,answer],i)=><article className={openFaq===i?"is-open":""} key={question}><button type="button" onClick={()=>setOpenFaq(openFaq===i?null:i)} aria-expanded={openFaq===i}><span>{question}</span><b>{openFaq===i?"−":"+"}</b></button>{openFaq===i&&<p>{answer}</p>}</article>)}</div></section>

    <section className="dl-help-banner"><div><p className="dl-eyebrow">WE ARE HERE TO HELP</p><h2>Looking for help with an online service?</h2><p>Talk to Shivam Online Hub for service information and local assistance.</p></div><div><a href="tel:+919098569757" className="dl-help-call">Call 9098569757</a><Link href="/contact" className="dl-help-contact">Contact us <span>→</span></Link></div></section>

    <p className="dl-disclaimer"><strong>Service information:</strong> Shivam Online Hub is an independently operated local service centre and is not a government website or department. We provide assistance with listed online services; availability, eligibility, fees and approvals are determined by the relevant portal or authority. Never share your OTP, password, PIN or banking credentials.</p>
  </main>;
}
