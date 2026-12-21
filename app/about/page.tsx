"use client";

import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="about-page">

      {/* ================= PROFILE ================= */}

      <section className="about-profile">

        <div className="about-photo-wrap">
          <div className="about-photo-glow"></div>

          <div className="about-photo">
            <img
              src="/shivam-gupta.jpg"
              alt="Shivam Gupta"
            />
          </div>
        </div>


        <div className="about-intro">

          <span className="about-badge">
            👋 ABOUT THE FOUNDER
          </span>

          <p className="about-small">
            SHIVAM ONLINE HUB
          </p>

          <h1>
            Hi, I'm <span>Shivam Gupta</span>
          </h1>

          <h2>
            Founder & Digital Service Provider
          </h2>

          <p className="about-description">
  I enjoy working with online and digital services.
  With this interest, I started
  <strong> Shivam Online Hub </strong>
  in July 2026 to provide reliable digital assistance
  and useful online services at one place.
</p>

<p className="about-description">
  My goal is to make online work easier for people
  by providing the right information, simple guidance
  and trusted assistance for various digital,
  government and online services.
</p>

          <div className="about-buttons">

            <Link
              href="/services"
              className="about-primary-btn"
            >
              Our Services →
            </Link>

            <Link
              href="/contact"
              className="about-secondary-btn"
            >
              Contact Me
            </Link>

          </div>

        </div>

      </section>


      {/* ================= EDUCATION ================= */}

      <section className="about-education">

        <div className="about-section-title">

          <span>
            MY EDUCATION
          </span>

          <h2>
            Education & <strong>Journey</strong>
          </h2>

          <p>
            My education has strengthened my technical knowledge and confidence in the digital services field.
          </p>

        </div>


        <div className="education-card">

          <div className="education-icon">
            🎓
          </div>

          <div>

            <span className="education-label">
              DIPLOMA
            </span>

            <h3>
              Diploma in Electrical Engineering
            </h3>

            <p>
              SRIT Jabalpur
            </p>

            <small>
              Technical Education • Jabalpur
            </small>

          </div>

        </div>


        <div className="education-card">

          <div className="education-icon">
            📚
          </div>

          <div>

            <span className="education-label">
              12TH STANDARD
            </span>

            <h3>
              Higher Secondary • Biology
            </h3>

            <p>
              Class 12th with Biology
            </p>

            <small>
              Higher Secondary Education
            </small>

          </div>

        </div>

      </section>
      <section>
      
      
      <div className="education-card">

          <div className="education-icon">
            📚
          </div>

          <div>
            <span className="education-label">
              10TH STANDARD
            </span>

            <h3>
              High  School • All
            </h3>

            <p>
              Class 10th with All subjects
            </p>

            <small>
              High School Education
            </small>

          </div>

        </div>

      </section>


      {/* ================= SHIVAM ONLINE HUB ================= */}

      <section className="about-hub">

        <div className="about-section-title">

          <span>
            OUR STORY
          </span>

          <h2>
            What is <strong>Shivam Online Hub?</strong>
          </h2>

          <p>
            Shivam Online Hub is a digital service center where customers can access assistance with online applications, digital tasks, and government services in one place.
          </p>

        </div>


        <div className="about-hub-grid">

          <div className="about-info-card">

            <div>
              💻
            </div>

            <h3>
              Digital Services
            </h3>

            <p>
              We provide practical assistance to make online and digital tasks easier.
            </p>

          </div>


          <div className="about-info-card">

            <div>
              🤝
            </div>

            <h3>
              Trusted Assistance
            </h3>

            <p>
              We aim to provide clear information and helpful guidance for every service.
            </p>

          </div>


          <div className="about-info-card">

            <div>
              💰
            </div>

            <h3>
              Affordable Service
            </h3>

            <p>
              We strive to make our services accessible with reasonable charges.
            </p>

          </div>

        </div>

      </section>

      {/* ================= WHY CHOOSE US ================= */}

      <section className="about-why">

        <div className="about-section-title">

          <span>
            WHY SHIVAM ONLINE HUB?
          </span>

          <h2>
            Why People <strong>Choose Us</strong>
          </h2>

        </div>


        <div className="why-about-grid">

          <div>

            <span>
              01
            </span>

            <h3>
              Multiple Services in One Place
            </h3>

            <p>
              Access assistance for different online tasks in one convenient place.
            </p>

          </div>


          <div>

            <span>
              02
            </span>

            <h3>
              Clear Information
            </h3>

            <p>
              We work to provide useful, clear, and relevant information.
            </p>

          </div>


          <div>

            <span>
              03
            </span>

            <h3>
              Kam Charges
            </h3>

            <p>
              Services ko reasonable aur
              affordable charges mein provide
              karne ka effort hota hai.
            </p>

          </div>


          <div>

            <span>
              04
            </span>

            <h3>
              Easy Process
            </h3>

            <p>
              Online kaam ki process ko simple
              aur easy-to-understand banane
              ki koshish ki jaati hai.
            </p>

          </div>

        </div>

      </section>


      {/* ================= TRUST MESSAGE ================= */}

      <section className="about-trust">

        <div className="trust-icon">
          🤝
        </div>


        <div>

          <span>
            OUR PROMISE
          </span>

          <h2>
            Aapka Kaam,
            <strong> Hamari Responsibility.</strong>
          </h2>

          <p>
            Hamara main purpose hai ki jab koi
            customer Shivam Online Hub par aaye,
            to use apne online kaam ke liye
            proper guidance aur assistance mile.
          </p>

          <blockquote>
            "Yahan bharose ke saath apna online
            kaam karwaya ja sakta hai."
          </blockquote>

          <p>
            Hum chahte hain ki customer ko apne
            kaam ke liye unnecessary jagah-jagah
            na bhatakna pade.
          </p>

        </div>

      </section>


      {/* ================= FINAL CTA ================= */}

      <section className="about-final-cta">

        <span>
          NEED ONLINE SERVICE?
        </span>

        <h2>
          Apne Kaam Ke Liye
          <strong> Humse Contact Karein.</strong>
        </h2>

        <p>
          Kisi service ki information chahiye?
          Pehle hamari service details dekhein
          aur phir humse contact karein.
        </p>


        <div>

          <Link
            href="/services"
            className="about-cta-primary"
          >
            View Services
          </Link>

          <Link
            href="/contact"
            className="about-cta-secondary"
          >
            Contact Us →
          </Link>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="about-footer">

        <div>

          <strong>
            Shivam Online Hub
          </strong>

          <span>
            Digital Service Center
          </span>

        </div>

        <p>
          © {new Date().getFullYear()} Shivam Online Hub
        </p>

      </footer>

    </main>
  );
}